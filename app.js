// ===== Konfiguration (bitte anpassen) =====
const SUPABASE_URL = 'https://dczqgdimcqyyiooudbga.supabase.co/';
const SUPABASE_KEY = 'sb_publishable_CkUUQ3Rgd4fpEnFCIcYtKA_bH_fXOuT';
const sb = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// ===== State =====
let state = {
  user: null,
  sollwerte: [],
  futtermittel: [],
  mischungen: [],
  rationen: [],
  currentRation: null,
  editingFeed: null
};

// ===== DOM-Referenzen =====
const loginView = document.getElementById('loginView');
const appView = document.getElementById('appView');
let authMode = 'login';

// ===== Login / Registrierung =====
document.getElementById('tabLogin').onclick = () => {
  authMode = 'login';
  document.getElementById('tabLogin').classList.add('active');
  document.getElementById('tabSignup').classList.remove('active');
  document.getElementById('authBtn').textContent = 'Anmelden';
};
document.getElementById('tabSignup').onclick = () => {
  authMode = 'signup';
  document.getElementById('tabSignup').classList.add('active');
  document.getElementById('tabLogin').classList.remove('active');
  document.getElementById('authBtn').textContent = 'Registrieren';
};

document.getElementById('authBtn').onclick = async () => {
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;
  const errEl = document.getElementById('authError');
  errEl.textContent = '';
  if (!email || !password) {
    errEl.textContent = 'Bitte E-Mail und Passwort eingeben.';
    return;
  }
  let res;
  if (authMode === 'login') {
    res = await sb.auth.signInWithPassword({ email, password });
  } else {
    res = await sb.auth.signUp({ email, password });
  }
  if (res.error) {
    errEl.textContent = res.error.message;
    return;
  }
  if (authMode === 'signup' && res.data.user && !res.data.session) {
    errEl.textContent = 'Bitte bestätige deine E-Mail-Adresse.';
    return;
  }
  state.user = res.data.user;
  await initApp();
};

document.getElementById('logoutBtn').onclick = async () => {
  await sb.auth.signOut();
  location.reload();
};

sb.auth.onAuthStateChange(async (event, session) => {
  if (session) {
    state.user = session.user;
    await initApp();
  } else {
    loginView.classList.remove('hidden');
    appView.classList.add('hidden');
  }
});

// ===== Init =====
async function initApp() {
  loginView.classList.add('hidden');
  appView.classList.remove('hidden');
  await loadData();
  renderAll();
}

async function loadData() {
  // Sollwerte aus statischer JSON
  state.sollwerte = await (await fetch('data/sollwerte.json')).json();

  // Alle Futtermittel (Standard + eigene) aus Supabase laden
  const { data: feeds, error: fErr } = await sb
    .from('futtermittel')
    .select('*')
    .order('id');
  if (fErr) console.error('Futtermittel-Fehler:', fErr);
  state.futtermittel = feeds || [];

  // Rationen + Mischungen
  const { data: rationen } = await sb
    .from('rationen')
    .select('*')
    .order('updated_at', { ascending: false });
  state.rationen = rationen || [];

  const { data: mischungen } = await sb.from('mischungen').select('*');
  state.mischungen = mischungen || [];

  state.currentRation = state.rationen[0] || null;
}

// ===== Render All =====
function renderAll() {
  renderRationSelect();
  renderSollwertSelect();
  renderFeeds();
  renderBilanz();
  renderFeedTable();
  renderMischungen();
  renderSollwertTable();
}

// ===== Ration Select =====
function renderRationSelect() {
  const sel = document.getElementById('rationSelect');
  sel.innerHTML =
    state.rationen.map(r => `<option value="${r.id}">${r.name}</option>`).join('') ||
    '<option value="">– keine –</option>';
  if (state.currentRation) sel.value = state.currentRation.id;
  sel.onchange = () => {
    state.currentRation = state.rationen.find(r => r.id === sel.value) || null;
    renderAll();
  };
}

// ===== Sollwert Select =====
function renderSollwertSelect() {
  const sel = document.getElementById('sollwertSelect');
  sel.innerHTML = state.sollwerte
    .map(s => `<option value="${s.id}">${s.name}</option>`)
    .join('');
  if (state.currentRation?.sollwert_id) sel.value = state.currentRation.sollwert_id;
  sel.onchange = () => {
    if (state.currentRation) {
      state.currentRation.sollwert_id = parseInt(sel.value);
      renderBilanz();
    }
  };
}

// ===== Futtermittel-Zeilen =====
function renderFeeds() {
  const list = document.getElementById('feedList');
  const r = state.currentRation;
  if (!r) {
    list.innerHTML = '<p style="color:var(--muted)">Keine Ration ausgewählt.</p>';
    return;
  }
  list.innerHTML = (r.komponenten || [])
    .map((k, idx) => {
      const f = state.futtermittel.find(f => f.id === k.feed_id);
      if (!f) return '';
      const tmKg = (k.fm_kg || 0) * f.tm_g / 1000;
      return `<div class="feed-row" data-idx="${idx}">
        <div>
          <div>${f.name}</div>
          <div class="sub">${f.typ} · TM ${f.tm_g} g/kg · ME ${f.me} MJ/kg TM</div>
        </div>
        <input type="number" step="0.01" value="${k.fm_kg || 0}" data-field="fm_kg" />
        <div class="sub">${tmKg.toFixed(2)} kg TM</div>
        <button class="remove" data-remove="${idx}">×</button>
      </div>`;
    })
    .join('');
  list.querySelectorAll('input[data-field="fm_kg"]').forEach(inp => {
    inp.onchange = e => {
      const idx = parseInt(e.target.closest('.feed-row').dataset.idx);
      state.currentRation.komponenten[idx].fm_kg = parseFloat(e.target.value) || 0;
      renderFeeds();
      renderBilanz();
    };
  });
  list.querySelectorAll('button[data-remove]').forEach(btn => {
    btn.onclick = e => {
      const idx = parseInt(e.target.dataset.remove);
      state.currentRation.komponenten.splice(idx, 1);
      renderFeeds();
      renderBilanz();
    };
  });
}

// ===== Bilanzberechnung =====
function berechneBilanz(r) {
  const sw = state.sollwerte.find(s => s.id === r.sollwert_id);
  if (!sw) return null;
  const sum = {
    tm_kg: 0, me: 0, cp: 0, andfom: 0, andfom_gf: 0,
    st_zu: 0, bst: 0, ca: 0, p: 0, mg: 0, na: 0, k: 0, cost: 0
  };
  (r.komponenten || []).forEach(k => {
    const f = state.futtermittel.find(f => f.id === k.feed_id);
    if (!f) return;
    const tmKg = (k.fm_kg || 0) * f.tm_g / 1000;
    sum.tm_kg += tmKg;
    sum.me += f.me * tmKg;
    sum.cp += f.cp * tmKg;
    sum.andfom += f.andfom * tmKg;
    if (f.typ === 'GF') sum.andfom_gf += f.andfom * tmKg;
    sum.st_zu += f.st_zu * tmKg;
    sum.bst += f.bst * tmKg;
    sum.ca += f.ca * tmKg;
    sum.p += f.p * tmKg;
    sum.mg += f.mg * tmKg;
    sum.na += f.na * tmKg;
    sum.k += f.k * tmKg;
    sum.cost += (f.preis_dt_fm || 0) * k.fm_kg / 100;
  });
  return { sum, sw };
}

function renderBilanz() {
  const r = state.currentRation;
  const el = document.getElementById('bilanzContent');
  if (!r) {
    el.innerHTML = '<p style="color:var(--muted)">Keine Ration ausgewählt.</p>';
    return;
  }
  const b = berechneBilanz(r);
  if (!b) {
    el.innerHTML = '<p style="color:var(--muted)">Sollwert fehlt.</p>';
    return;
  }
  const { sum, sw } = b;
  const fmt = n => n.toLocaleString('de-DE', { maximumFractionDigits: 2 });
  const pct = (ist, soll) => (soll > 0 ? ((ist - soll) / soll * 100).toFixed(1) : '–');
  const cls = (ist, soll, tol = 10) => {
    if (soll <= 0) return 'status-ok';
    const d = Math.abs(((ist - soll) / soll) * 100);
    return d <= tol ? 'status-ok' : d <= 20 ? 'status-warn' : 'status-bad';
  };
  const row = (label, ist, unit, soll, p, c) =>
    `<div class="bilanz-item">
      <span>${label}</span>
      <span class="val ${c}">${ist} ${unit}</span>
      <span class="soll">${soll ? 'Soll ' + soll : ''} ${p ? p + '%' : ''}</span>
    </div>`;
  el.innerHTML = `
    <p style="font-size:12px;color:var(--muted);margin:0 0 8px">
      ${sw.name}<br/>
      Futterkosten: <b>${fmt(sum.cost)} €/Tag</b>
    </p>
    <div class="section-title">Grundnährstoffe</div>
    ${row('Trockenmasse', fmt(sum.tm_kg), 'kg', fmt(sw.tm_g / 1000), pct(sum.tm_kg, sw.tm_g / 1000), cls(sum.tm_kg, sw.tm_g / 1000))}
    ${row('Energie ME', fmt(sum.me), 'MJ', fmt(sw.me_mj), pct(sum.me, sw.me_mj), cls(sum.me, sw.me_mj))}
    ${row('Rohprotein', fmt(sum.cp), 'g', fmt(sw.cp_g), pct(sum.cp, sw.cp_g), cls(sum.cp, sw.cp_g))}
    <div class="section-title">Pansen & Struktur</div>
    ${row('aNDFom gesamt', fmt(sum.andfom), 'g', '', '', '')}
    ${row('aNDFom aus GF', sum.tm_kg > 0 ? ((sum.andfom_gf / (sum.tm_kg * 1000)) * 100).toFixed(1) : '0', '%', sw.andf_pct + '%', '', 'status-ok')}
    <div class="section-title">Mineralstoffe</div>
    ${row('Calcium', fmt(sum.ca), 'g', fmt(sw.ca_g), pct(sum.ca, sw.ca_g), cls(sum.ca, sw.ca_g))}
    ${row('Phosphor', fmt(sum.p), 'g', fmt(sw.p_g), pct(sum.p, sw.p_g), cls(sum.p, sw.p_g))}
    ${row('Magnesium', fmt(sum.mg), 'g', fmt(sw.mg_g), pct(sum.mg, sw.mg_g), cls(sum.mg, sw.mg_g))}
    ${row('Natrium', fmt(sum.na), 'g', fmt(sw.na_g), pct(sum.na, sw.na_g), cls(sum.na, sw.na_g))}
    ${row('Kalium', fmt(sum.k), 'g', fmt(sw.k_g), pct(sum.k, sw.k_g), cls(sum.k, sw.k_g))}
  `;
}

// ===== Speichern =====
document.getElementById('saveRationBtn').onclick = async () => {
  const r = state.currentRation;
  if (!r) return;
  const { error } = await sb.from('rationen').upsert({
    id: r.id || undefined,
    user_id: state.user.id,
    name: r.name,
    sollwert_id: r.sollwert_id,
    komponenten: r.komponenten,
    wasser_kg: r.wasser_kg || 0,
    ziel_tm_pct: r.ziel_tm_pct || null,
    updated_at: new Date().toISOString()
  });
  if (error) alert('Fehler: ' + error.message);
  else {
    alert('Gespeichert.');
    await loadData();
    renderAll();
  }
};

document.getElementById('newRationBtn').onclick = async () => {
  const name = prompt('Name der neuen Ration:');
  if (!name) return;
  const { data, error } = await sb
    .from('rationen')
    .insert({
      user_id: state.user.id,
      name,
      sollwert_id: state.sollwerte[0]?.id || null,
      komponenten: []
    })
    .select()
    .single();
  if (error) {
    alert(error.message);
    return;
  }
  state.rationen.unshift(data);
  state.currentRation = data;
  renderAll();
};

// ===== Futtermittel hinzufügen (mit Suche) =====
document.getElementById('addFeedBtn').onclick = () => {
  if (!state.currentRation) return;
  const query = prompt('Futtermittel suchen (Name oder Nr.):');
  if (!query) return;
  const q = query.toLowerCase();
  const matches = state.futtermittel.filter(
    f => f.name.toLowerCase().includes(q) || String(f.id).includes(q)
  );
  if (matches.length === 0) {
    alert('Kein Futtermittel gefunden.');
    return;
  }
  const feed = matches[0];
  state.currentRation.komponenten.push({ feed_id: feed.id, fm_kg: 0 });
  renderFeeds();
  renderBilanz();
};

// ===== Futtermittel-Tab =====
function renderFeedTable() {
  const wrap = document.getElementById('feedTable');
  const q = (document.getElementById('feedSearch')?.value || '').toLowerCase();
  const list = state.futtermittel.filter(
    f => !q || f.name.toLowerCase().includes(q) || String(f.id).includes(q)
  );
  wrap.innerHTML = list
    .map(f => {
      const eig = f.ist_eigen ? ' <span style="color:var(--accent)">(eigen)</span>' : '';
      return `<div class="feed-row">
        <div>
          <div>${f.id} – ${f.name}${eig}</div>
          <div class="sub">${f.typ} · TM ${f.tm_g} g/kg · ME ${f.me} MJ/kg TM · CP ${f.cp} g/kg TM</div>
        </div>
        <div class="sub"></div>
        <div class="sub"></div>
        <div>
          ${f.ist_eigen ? `<button class="remove" data-del="${f.id}" title="Löschen">×</button>` : ''}
        </div>
      </div>`;
    })
    .join('');
  wrap.querySelectorAll('button[data-del]').forEach(btn => {
    btn.onclick = async e => {
      const id = parseInt(e.target.dataset.del);
      if (!confirm('Futtermittel wirklich löschen?')) return;
      await sb.from('futtermittel').delete().eq('id', id);
      await loadData();
      renderAll();
    };
  });
}

document.getElementById('feedSearch').oninput = () => renderFeedTable();

// ===== Eigenes Futtermittel Dialog =====
const feedDialog = document.getElementById('feedDialog');
document.getElementById('newFeedBtn').onclick = () => {
  state.editingFeed = null;
  document.getElementById('feedDialogTitle').textContent = 'Neues Futtermittel';
  ['feedName','feedTm','feedAndfom','feedCp','feedNxp','feedMe','feedStzu','feedBst','feedCa','feedP','feedMg','feedNa','feedK','feedPreis']
    .forEach(id => document.getElementById(id).value = '');
  document.getElementById('feedTyp').value = 'KF';
  feedDialog.showModal();
};
document.getElementById('feedCancel').onclick = () => feedDialog.close();
document.getElementById('feedSave').onclick = async () => {
  const name = document.getElementById('feedName').value.trim();
  if (!name) { alert('Name fehlt.'); return; }
  const num = id => parseFloat(document.getElementById(id).value) || 0;
  const newFeed = {
    user_id: state.user.id,
    ist_eigen: true,
    name,
    tm_g: num('feedTm'),
    andfom: num('feedAndfom'),
    cp: num('feedCp'),
    nxp: num('feedNxp'),
    me: num('feedMe'),
    st_zu: num('feedStzu'),
    bst: num('feedBst'),
    ca: num('feedCa'),
    p: num('feedP'),
    mg: num('feedMg'),
    na: num('feedNa'),
    k: num('feedK'),
    preis_dt_fm: num('feedPreis'),
    typ: document.getElementById('feedTyp').value
  };
  const { error } = await sb.from('futtermittel').insert(newFeed);
  if (error) { alert(error.message); return; }
  feedDialog.close();
  await loadData();
  renderAll();
};

// ===== Mischungen =====
function renderMischungen() {
  const wrap = document.getElementById('mischungList');
  if (!state.mischungen.length) {
    wrap.innerHTML = '<p style="color:var(--muted)">Noch keine Mischungen.</p>';
    return;
  }
  wrap.innerHTML = state.mischungen
    .map(m => `<div class="card" style="margin-bottom:10px">
      <strong>${m.name}</strong>
      <div class="sub">${(m.komponenten || []).length} Komponenten</div>
    </div>`)
    .join('');
}
document.getElementById('newMischungBtn').onclick = async () => {
  const name = prompt('Name der Mischung:');
  if (!name) return;
  const { error } = await sb.from('mischungen').insert({
    user_id: state.user.id,
    name,
    komponenten: []
  });
  if (error) { alert(error.message); return; }
  await loadData();
  renderAll();
};

// ===== Sollwert-Tab =====
function renderSollwertTable() {
  const wrap = document.getElementById('sollwertTable');
  wrap.innerHTML = state.sollwerte
    .map(
      s => `<div class="feed-row">
        <div>${s.name}</div>
        <div class="sub">TM ${s.tm_g} g · ME ${s.me_mj} MJ · CP ${s.cp_g} g</div>
        <div class="sub">Ca ${s.ca_g} · P ${s.p_g}</div>
        <div></div>
      </div>`
    )
    .join('');
}

// ===== Tabs =====
document.querySelectorAll('nav button').forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll('nav button').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('main > section').forEach(s => s.classList.add('hidden'));
    document.getElementById('tab-' + btn.dataset.tab).classList.remove('hidden');
  };
});

// ===== Service Worker =====
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('service-worker.js').catch(() => {});
}
