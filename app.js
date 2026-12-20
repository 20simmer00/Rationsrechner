// ===== Konfiguration =====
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
};

// ===== Login =====
const loginView = document.getElementById('loginView');
const appView = document.getElementById('appView');
let authMode = 'login';

document.getElementById('tabLogin').onclick = () => setAuthMode('login');
document.getElementById('tabSignup').onclick = () => setAuthMode('signup');
function setAuthMode(m) {
  authMode = m;
  document.getElementById('tabLogin').classList.toggle('active', m === 'login');
  document.getElementById('tabSignup').classList.toggle('active', m === 'signup');
  document.getElementById('authBtn').textContent = m === 'login' ? 'Anmelden' : 'Registrieren';
}

document.getElementById('authBtn').onclick = async () => {
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;
  const errEl = document.getElementById('authError');
  errEl.textContent = '';
  if (!email || !password) { errEl.textContent = 'Bitte E-Mail und Passwort eingeben.'; return; }
  let res;
  if (authMode === 'login') {
    res = await sb.auth.signInWithPassword({ email, password });
  } else {
    res = await sb.auth.signUp({ email, password });
    if (res.data.user && !res.data.session) {
      errEl.textContent = 'Bitte bestätige deine E-Mail-Adresse.';
      return;
    }
  }
  if (res.error) { errEl.textContent = res.error.message; return; }
  state.user = res.data.user;
  await initApp();
};

document.getElementById('logoutBtn').onclick = async () => {
  await sb.auth.signOut();
  location.reload();
};

// ===== Auth-Listener =====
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
  // Sollwerte + Futtermittel aus JSON (statisch)
  state.sollwerte = await (await fetch('data/sollwerte.json')).json();
  const baseFeeds = await (await fetch('data/futtermittel.json')).json();
  // Eigene Futtermittel aus Supabase
  const { data: ownFeeds } = await sb.from('futtermittel').select('*').eq('ist_eigen', true);
  state.futtermittel = [...baseFeeds, ...(ownFeeds || [])];
  // Rationen + Mischungen
  const { data: rationen } = await sb.from('rationen').select('*').order('updated_at', { ascending: false });
  state.rationen = rationen || [];
  const { data: mischungen } = await sb.from('mischungen').select('*');
  state.mischungen = mischungen || [];
  state.currentRation = state.rationen[0] || null;
}

// ===== Rendering =====
function renderAll() {
  renderRationSelect();
  renderSollwertSelect();
  renderFeeds();
  renderBilanz();
}

function renderRationSelect() {
  const sel = document.getElementById('rationSelect');
  sel.innerHTML = state.rationen.map(r => `<option value="${r.id}">${r.name}</option>`).join('') || '<option value="">– keine –</option>';
  if (state.currentRation) sel.value = state.currentRation.id;
  sel.onchange = () => {
    state.currentRation = state.rationen.find(r => r.id === sel.value);
    renderAll();
  };
}

function renderSollwertSelect() {
  const sel = document.getElementById('sollwertSelect');
  sel.innerHTML = state.sollwerte.map(s => `<option value="${s.id}">${s.name}</option>`).join('');
  if (state.currentRation?.sollwert_id) sel.value = state.currentRation.sollwert_id;
  sel.onchange = () => {
    if (state.currentRation) {
      state.currentRation.sollwert_id = parseInt(sel.value);
      renderBilanz();
    }
  };
}

function renderFeeds() {
  const list = document.getElementById('feedList');
  const ration = state.currentRation;
  if (!ration) { list.innerHTML = '<p style="color:var(--muted)">Keine Ration ausgewählt.</p>'; return; }
  list.innerHTML = (ration.komponenten || []).map((k, idx) => {
    const feed = state.futtermittel.find(f => f.id === k.feed_id);
    if (!feed) return '';
    const tmKg = k.fm_kg * feed.tm_g / 1000 / 100; // FM kg * (TM g/kg / 1000) = TM kg -> korrigiert: FM * TM%/100
    return `
      <div class="feed-row" data-idx="${idx}">
        <div>
          <div>${feed.name}</div>
          <div class="sub">${feed.typ} · TM ${feed.tm_g} g/kg · ME ${feed.me} MJ/kg TM</div>
        </div>
        <input type="number" step="0.01" value="${k.fm_kg}" data-field="fm_kg" />
        <div class="sub">${(k.fm_kg * feed.tm_g / 1000).toFixed(2)} kg TM</div>
        <button class="remove" data-remove="${idx}">×</button>
      </div>
    `;
  }).join('');
  list.querySelectorAll('input[data-field="fm_kg"]').forEach(inp => {
    inp.onchange = e => {
      const idx = e.target.closest('.feed-row').dataset.idx;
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
function berechneBilanz(ration) {
  const sw = state.sollwerte.find(s => s.id === ration.sollwert_id);
  if (!sw) return null;
  let sum = { tm_kg:0, me:0, cp:0, andfom:0, andfom_gf:0, st_zu:0, bst:0, ca:0, p:0, mg:0, na:0, k:0, cost:0 };
  (ration.komponenten || []).forEach(k => {
    const feed = state.futtermittel.find(f => f.id === k.feed_id);
    if (!feed) return;
    const tm_kg = k.fm_kg * feed.tm_g / 1000 / 100; // FM * TM% (TM g/kg / 10 = %)
    // Achtung: TM g/kg → TM% = tm_g/10; TM kg = FM * TM% / 100
    const tmKg = k.fm_kg * (feed.tm_g / 1000);
    sum.tm_kg += tmKg;
    sum.me += feed.me * tmKg;
    sum.cp += feed.cp * tmKg;
    sum.andfom += feed.andfom * tmKg;
    if (feed.typ === 'GF') sum.andfom_gf += feed.andfom * tmKg;
    sum.st_zu += feed.st_zu * tmKg;
    sum.bst += feed.bst * tmKg;
    sum.ca += feed.ca * tmKg;
    sum.p += feed.p * tmKg;
    sum.mg += feed.mg * tmKg;
    sum.na += feed.na * tmKg;
    sum.k += feed.k * tmKg;
    sum.cost += (feed.preis_dt_fm || 0) * k.fm_kg / 100;
  });
  return { sum, sw };
}

function renderBilanz() {
  const r = state.currentRation;
  const el = document.getElementById('bilanzContent');
  if (!r) { el.innerHTML = '<p style="color:var(--muted)">Keine Ration ausgewählt.</p>'; return; }
  const b = berechneBilanz(r);
  if (!b) { el.innerHTML = '<p style="color:var(--muted)">Sollwert fehlt.</p>'; return; }
  const { sum, sw } = b;
  const diff = (ist, soll) => soll > 0 ? ((ist - soll) / soll * 100).toFixed(1) : '–';
  const status = (ist, soll, tol = 10) => {
    if (soll <= 0) return 'status-ok';
    const d = Math.abs((ist - soll) / soll * 100);
    return d <= tol ? 'status-ok' : d <= 20 ? 'status-warn' : 'status-bad';
  };
  const fmt = n => n.toLocaleString('de-DE', { maximumFractionDigits: 2 });
  el.innerHTML = `
    <p style="font-size:12px;color:var(--muted);margin:0 0 8px">
      ${sw.name}<br/>
      Futterkosten: <b>${fmt(sum.cost)} €/Tag</b>
    </p>
    <div class="section-title">Grundnährstoffe</div>
    ${row('Trockenmasse', fmt(sum.tm_kg), 'kg', fmt(sw.tm_g/1000), diff(sum.tm_kg, sw.tm_g/1000), status(sum.tm_kg, sw.tm_g/1000))}
    ${row('Energie ME', fmt(sum.me), 'MJ', fmt(sw.me_mj), diff(sum.me, sw.me_mj), status(sum.me, sw.me_mj))}
    ${row('Rohprotein', fmt(sum.cp), 'g', fmt(sw.cp_g), diff(sum.cp, sw.cp_g), status(sum.cp, sw.cp_g))}
    <div class="section-title">Pansen & Struktur</div>
    ${row('aNDFom gesamt', fmt(sum.andfom), 'g', '', '', '')}
    ${row('aNDFom aus GF', ((sum.andfom_gf / (sum.tm_kg * 1000 || 1)) * 100).toFixed(1), '%', sw.andf_pct + '%', '', 'status-ok')}
    <div class="section-title">Mineralstoffe</div>
    ${row('Calcium', fmt(sum.ca), 'g', fmt(sw.ca_g), diff(sum.ca, sw.ca_g), status(sum.ca, sw.ca_g))}
    ${row('Phosphor', fmt(sum.p), 'g', fmt(sw.p_g), diff(sum.p, sw.p_g), status(sum.p, sw.p_g))}
    ${row('Magnesium', fmt(sum.mg), 'g', fmt(sw.mg_g), diff(sum.mg, sw.mg_g), status(sum.mg, sw.mg_g))}
    ${row('Natrium', fmt(sum.na), 'g', fmt(sw.na_g), diff(sum.na, sw.na_g), status(sum.na, sw.na_g))}
    ${row('Kalium', fmt(sum.k), 'g', fmt(sw.k_g), diff(sum.k, sw.k_g), status(sum.k, sw.k_g))}
  `;
}

function row(label, ist, unit, soll, pct, cls) {
  return `<div class="bilanz-item">
    <span>${label}</span>
    <span class="val ${cls}">${ist} ${unit}</span>
    <span class="soll">${soll ? 'Soll ' + soll : ''} ${pct ? pct + '%' : ''}</span>
  </div>`;
}

// ===== Ration speichern =====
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
    updated_at: new Date().toISOString(),
  });
  if (error) alert('Fehler: ' + error.message);
  else { alert('Gespeichert.'); await loadData(); renderAll(); }
};

document.getElementById('newRationBtn').onclick = async () => {
  const name = prompt('Name der neuen Ration:');
  if (!name) return;
  const { data, error } = await sb.from('rationen').insert({
    user_id: state.user.id,
    name,
    sollwert_id: state.sollwerte[0]?.id || null,
    komponenten: [],
  }).select().single();
  if (error) { alert(error.message); return; }
  state.rationen.unshift(data);
  state.currentRation = data;
  renderAll();
};

document.getElementById('addFeedBtn').onclick = () => {
  if (!state.currentRation) return;
  const feedId = prompt('Futtermittel-Nr eingeben (z. B. 2013):');
  const feed = state.futtermittel.find(f => f.id === parseInt(feedId));
  if (!feed) { alert('Nicht gefunden.'); return; }
  state.currentRation.komponenten.push({ feed_id: feed.id, fm_kg: 0 });
  renderFeeds();
  renderBilanz();
};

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
