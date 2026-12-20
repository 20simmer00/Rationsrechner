// ============================================================
//  RATIONSRECHNER RINDERMAST – app.js
//  Bitte SUPABASE_URL und SUPABASE_KEY unten anpassen!
// ============================================================

const SUPABASE_URL = 'https://dczqgdimcqyyiooudbga.supabase.co/';
const SUPABASE_KEY = 'sb_publishable_CkUUQ3Rgd4fpEnFCIcYtKA_bH_fXOuT';
const sb = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// ============================================================
//  EINGEBAUTE FUTTERMITTELDATENBANK (aus Triesdorfer Tabelle)
// ============================================================
const FUTTERMITTEL_BASE = [
  // ===== Grundfutter =====
  {id:1013,name:"Wiesengras 1. Schnitt, im Blattsadium",tm_g:175,an:433,cp:209,nxp:228,udp:152,rnb:10,nel:7.06,me:12.87,st:100,bst:0,cl:33,ca:6.9,p:3.8,mg:2.4,na:0.9,k:31.5,typ:"GF"},
  {id:1014,name:"Wiesengras 1. Schnitt, in Schossen",tm_g:180,an:439,cp:222,nxp:192,udp:144,rnb:10,nel:6.70,me:12.13,st:100,bst:0,cl:32,ca:6.7,p:3.6,mg:2.4,na:0.8,k:31.1,typ:"GF"},
  {id:1015,name:"Wiesengras 1. Schnitt",tm_g:185,an:457,cp:241,nxp:167,udp:142,rnb:15,nel:6.33,me:11.48,st:100,bst:0,cl:30,ca:6.5,p:3.4,mg:2.2,na:0.7,k:29.6,typ:"GF"},
  {id:1016,name:"Wiesengras 1. Schnitt, Beginn Blüte",tm_g:190,an:486,cp:260,nxp:146,udp:133,rnb:15,nel:5.93,me:10.80,st:70,bst:0,cl:28,ca:6.4,p:3.3,mg:2.1,na:0.5,k:28.8,typ:"GF"},
  {id:1017,name:"Wiesengras 1. Schnitt, Ende Blüte",tm_g:200,an:515,cp:281,nxp:120,udp:127,rnb:15,nel:5.67,me:9.97,st:60,bst:0,cl:25,ca:6.0,p:3.1,mg:2.0,na:0.5,k:27.6,typ:"GF"},
  {id:1023,name:"Wiesengras 2. und Folge-Schnitt, im Blattsd.",tm_g:200,an:465,cp:270,nxp:179,udp:149,rnb:10,nel:6.74,me:11.68,st:100,bst:0,cl:40,ca:7.6,p:3.7,mg:2.8,na:0.9,k:29.0,typ:"GF"},
  {id:1024,name:"Wiesengras 2. und Folge-Schnitt, in Schoss.",tm_g:200,an:491,cp:275,nxp:159,udp:136,rnb:10,nel:6.28,me:11.18,st:100,bst:0,cl:37,ca:7.6,p:3.5,mg:2.8,na:0.8,k:28.0,typ:"GF"},
  {id:1025,name:"Wiesengras 2. u. folg. Schnitte",tm_g:200,an:510,cp:285,nxp:144,udp:137,rnb:15,nel:6.02,me:10.56,st:100,bst:0,cl:35,ca:7.3,p:3.4,mg:2.6,na:0.6,k:27.4,typ:"GF"},
  {id:1026,name:"Wiesengras 2. und Folge-Schn. Beg. Blüte",tm_g:200,an:537,cp:304,nxp:124,udp:130,rnb:15,nel:5.78,me:9.95,st:100,bst:0,cl:31,ca:6.9,p:3.2,mg:2.4,na:0.6,k:25.6,typ:"GF"},
  {id:1614,name:"Rotklee 1. Schnitt, vor der Knospe",tm_g:140,an:355,cp:275,nxp:261,udp:155,rnb:20,nel:6.37,me:10.36,st:70,bst:0,cl:34,ca:10.0,p:3.7,mg:2.5,na:0.5,k:32.0,typ:"GF"},
  {id:1615,name:"Rotklee 1. Schnitt",tm_g:155,an:385,cp:305,nxp:219,udp:142,rnb:20,nel:5.89,me:10.01,st:80,bst:0,cl:28,ca:10.0,p:3.7,mg:2.5,na:0.5,k:32.0,typ:"GF"},
  {id:1616,name:"Rotklee 1. Schnitt, Beginn Blüte",tm_g:160,an:425,cp:345,nxp:166,udp:131,rnb:20,nel:5.47,me:9.56,st:80,bst:0,cl:24,ca:10.0,p:3.7,mg:2.5,na:0.5,k:32.0,typ:"GF"},
  {id:1633,name:"Kleegras 1. Schnitt, vor der Knospe",tm_g:150,an:380,cp:220,nxp:200,udp:156,rnb:15,nel:6.73,me:11.52,st:80,bst:0,cl:29,ca:8.3,p:3.9,mg:2.7,na:0.6,k:35.1,typ:"GF"},
  {id:1634,name:"Kleegras 1. Schnitt, in der Knospe",tm_g:160,an:410,cp:250,nxp:180,udp:149,rnb:15,nel:6.37,me:11.07,st:80,bst:0,cl:28,ca:8.3,p:3.8,mg:2.2,na:0.6,k:33.0,typ:"GF"},
  {id:1636,name:"Kleegras 1. Schnitt, in der Blüte",tm_g:200,an:470,cp:310,nxp:140,udp:136,rnb:20,nel:5.63,me:10.18,st:80,bst:0,cl:23,ca:8.3,p:3.3,mg:1.9,na:0.6,k:29.0,typ:"GF"},
  {id:1714,name:"Luzerne 1. Schnitt, in der Knospe",tm_g:150,an:368,cp:310,nxp:236,udp:139,rnb:15,nel:5.74,me:9.91,st:15,bst:0,cl:26,ca:16.0,p:3.8,mg:3.1,na:0.5,k:32.0,typ:"GF"},
  {id:1715,name:"Luzerne 1. Schnitt",tm_g:180,an:431,cp:330,nxp:203,udp:137,rnb:20,nel:5.45,me:9.87,st:25,bst:0,cl:23,ca:14.5,p:3.5,mg:2.8,na:0.5,k:31.0,typ:"GF"},
  {id:1716,name:"Luzerne 1. Schnitt, Ende Blüte",tm_g:210,an:465,cp:350,nxp:160,udp:132,rnb:25,nel:5.00,me:9.53,st:54,bst:0,cl:22,ca:13.0,p:3.0,mg:2.5,na:0.5,k:30.0,typ:"GF"},
  // ===== Grassilage =====
  {id:2013,name:"Grassilage, angew. 1. Schnitt, im Schossen",tm_g:350,an:488,cp:270,nxp:179,udp:149,rnb:5,nel:6.65,me:11.68,st:40,bst:0,cl:40,ca:6.8,p:3.7,mg:2.4,na:0.9,k:31.1,typ:"GF"},
  {id:2014,name:"Grassilage, angew. 1. Schnitt, Reifen-Schnitt",tm_g:350,an:491,cp:275,nxp:190,udp:143,rnb:15,nel:6.36,me:11.18,st:25,bst:0,cl:37,ca:6.7,p:3.5,mg:2.3,na:0.7,k:29.6,typ:"GF"},
  {id:2015,name:"Grassilage, angew. 1. Schnitt",tm_g:350,an:510,cp:285,nxp:144,udp:136,rnb:15,nel:6.04,me:10.56,st:15,bst:0,cl:35,ca:6.5,p:3.4,mg:2.2,na:0.6,k:28.8,typ:"GF"},
  {id:2016,name:"Grassilage, angew. 1. Schnitt, Milch-Blüte",tm_g:350,an:537,cp:304,nxp:124,udp:128,rnb:15,nel:5.71,me:9.95,st:10,bst:0,cl:31,ca:6.1,p:3.2,mg:2.0,na:0.5,k:27.6,typ:"GF"},
  {id:2024,name:"Grassilage, angew. 2. u. Folge-Schnitt",tm_g:350,an:495,cp:270,nxp:169,udp:141,rnb:15,nel:6.20,me:10.94,st:20,bst:0,cl:40,ca:7.6,p:3.6,mg:2.7,na:0.9,k:28.7,typ:"GF"},
  {id:2025,name:"Grassilage, angew. 2. Schnitt",tm_g:350,an:510,cp:285,nxp:148,udp:135,rnb:15,nel:5.96,me:10.23,st:20,bst:0,cl:37,ca:7.4,p:3.5,mg:2.6,na:0.8,k:27.4,typ:"GF"},
  {id:2634,name:"Kleegrassilage 1. Schnitt, in der Knospe",tm_g:330,an:401,cp:270,nxp:184,udp:144,rnb:15,nel:6.30,me:11.09,st:25,bst:0,cl:41,ca:8.1,p:3.7,mg:2.6,na:0.6,k:33.9,typ:"GF"},
  {id:2635,name:"Kleegrassilage 1. Schnitt",tm_g:330,an:422,cp:283,nxp:161,udp:135,rnb:20,nel:5.91,me:10.79,st:20,bst:0,cl:37,ca:8.1,p:3.6,mg:2.5,na:0.6,k:31.4,typ:"GF"},
  {id:2636,name:"Kleegrassilage 1. Schnitt, in der Blüte",tm_g:330,an:449,cp:295,nxp:143,udp:132,rnb:20,nel:5.59,me:10.55,st:10,bst:0,cl:35,ca:8.1,p:3.0,mg:2.0,na:0.5,k:31.0,typ:"GF"},
  {id:2714,name:"Luzernesilage, in der Knospe 1. Schnitt",tm_g:350,an:374,cp:319,nxp:190,udp:130,rnb:15,nel:5.45,me:9.94,st:20,bst:0,cl:32,ca:16.0,p:3.5,mg:2.9,na:0.5,k:31.0,typ:"GF"},
  {id:2734,name:"Luzerne-Grassilage, 1. Schnitt, in der Knospe",tm_g:350,an:408,cp:302,nxp:186,udp:138,rnb:15,nel:5.95,me:10.30,st:20,bst:0,cl:35,ca:13.0,p:3.4,mg:2.6,na:0.5,k:30.9,typ:"GF"},
  {id:2814,name:"Weidelgras-Silage, im Schossen",tm_g:350,an:384,cp:223,nxp:170,udp:143,rnb:15,nel:6.48,me:12.57,st:40,bst:0,cl:38,ca:5.8,p:3.8,mg:1.8,na:0.5,k:36.7,typ:"GF"},
  {id:2815,name:"Weidelgras-Silage",tm_g:350,an:431,cp:262,nxp:150,udp:136,rnb:15,nel:6.13,me:11.45,st:35,bst:0,cl:36,ca:5.8,p:3.3,mg:1.8,na:0.5,k:33.6,typ:"GF"},
  {id:2816,name:"Weidelgras-Silage, in der Blüte",tm_g:350,an:482,cp:304,nxp:125,udp:125,rnb:15,nel:5.62,me:10.10,st:30,bst:0,cl:34,ca:5.8,p:3.2,mg:1.8,na:0.5,k:32.9,typ:"GF"},
  // ===== Maissilage =====
  {id:2203,name:"Maissilage, in Kolbenbildung, 19 % TM",tm_g:190,an:292,cp:59,nxp:31.5,udp:13.2,rnb:25,nel:6.22,me:10.67,st:62,bst:5,cl:34,ca:2.5,p:3.0,mg:1.7,na:0.2,k:13.5,typ:"GF"},
  {id:2204,name:"Maissilage, in Milchreife, 24 % TM",tm_g:240,an:235,cp:54,nxp:28,udp:13.1,rnb:25,nel:6.34,me:10.90,st:190,bst:18,cl:30,ca:2.3,p:2.2,mg:1.3,na:0.3,k:12.0,typ:"GF"},
  {id:2205,name:"Maissilage, Körner mittel",tm_g:300,an:205,cp:46.5,nxp:26,udp:13.4,rnb:25,nel:6.55,me:11.13,st:280,bst:41,cl:28,ca:2.2,p:2.1,mg:1.3,na:0.3,k:11.0,typ:"GF"},
  {id:2206,name:"Maissilage, in Wachsreife, 35 % TM",tm_g:350,an:198,cp:23.4,nxp:23.4,udp:13.4,rnb:25,nel:6.69,me:11.25,st:305,bst:44,cl:30,ca:2.7,p:2.3,mg:1.5,na:0.2,k:12.0,typ:"GF"},
  {id:9002,name:"Maissilage 2025 – Rosenau (eigen)",tm_g:360,an:205,cp:85,nxp:140,udp:110,rnb:0,nel:6.80,me:11.10,st:350,bst:200,cl:30,ca:4.5,p:2.8,mg:2.0,na:0.5,k:12.0,typ:"GF"},
  // ===== Heu / Stroh =====
  {id:3014,name:"Heu Wiese, 1. Schnitt, Reifen-Schnitt",tm_g:860,an:245,cp:53.7,nxp:30.4,udp:12.7,rnb:20,nel:6.08,me:9.99,st:120,bst:0,cl:25,ca:6.1,p:3.0,mg:2.0,na:0.4,k:26.6,typ:"GF"},
  {id:3015,name:"Heu Wiese, 1. Schnitt",tm_g:860,an:282,cp:59.4,nxp:34.6,udp:12.5,rnb:20,nel:5.65,me:8.55,st:110,bst:0,cl:18,ca:5.8,p:2.7,mg:2.0,na:0.4,k:22.5,typ:"GF"},
  {id:3034,name:"Heu Unter Dach, 1. Schnitt, Reifen-Schnitt",tm_g:870,an:235,cp:49.8,nxp:28.1,udp:14.2,rnb:20,nel:6.17,me:10.72,st:120,bst:0,cl:27,ca:6.6,p:3.2,mg:2.1,na:0.5,k:28.2,typ:"GF"},
  {id:3044,name:"Heu Unter Dach, 2. u. Folge-Schnitt",tm_g:870,an:205,cp:46.1,nxp:26,udp:17.2,rnb:20,nel:6.17,me:11.24,st:120,bst:0,cl:28,ca:8.4,p:3.8,mg:3.0,na:0.6,k:29.5,typ:"GF"},
  {id:3815,name:"Heu WeideGras",tm_g:860,an:290,cp:47.1,nxp:23.8,udp:14.4,rnb:20,nel:5.64,me:10.74,st:100,bst:0,cl:28,ca:5.5,p:3.3,mg:1.8,na:0.4,k:33.0,typ:"GF"},
  {id:3125,name:"Stroh Gerste",tm_g:880,an:435,cp:84.7,nxp:54.2,udp:3.0,rnb:45,nel:3.65,me:7.09,st:7,bst:0,cl:15,ca:4.4,p:1.0,mg:1.1,na:0.4,k:15.2,typ:"GF"},
  {id:3145,name:"Stroh Hafer",tm_g:880,an:440,cp:79.0,nxp:51.6,udp:3.6,rnb:45,nel:3.66,me:7.01,st:14,bst:0,cl:19,ca:4.0,p:1.4,mg:1.0,na:2.0,k:21.0,typ:"GF"},
  {id:3165,name:"Stroh Roggen",tm_g:880,an:470,cp:85.0,nxp:55.0,udp:3.7,rnb:45,nel:3.28,me:7.05,st:8,bst:0,cl:13,ca:3.0,p:1.0,mg:0.4,na:10.0,k:0,typ:"GF"},
  // ===== Getreide / Kraftfutter =====
  {id:4145,name:"Weizen",tm_g:880,an:123,cp:44,nxp:132,udp:166,rnb:50,nel:8.38,me:13.00,st:715,bst:292,cl:16,ca:0.5,p:3.6,mg:1.3,na:0.1,k:5.1,typ:"KF"},
  {id:4025,name:"Gerste, 2-zeilig",tm_g:880,an:162,cp:63,nxp:117,udp:165,rnb:25,nel:8.21,me:13.10,st:627,bst:60,cl:20,ca:0.6,p:3.8,mg:1.3,na:0.1,k:5.5,typ:"KF"},
  {id:4205,name:"Mais",tm_g:880,an:170,cp:100,nxp:102,udp:166,rnb:50,nel:8.38,me:13.28,st:715,bst:292,cl:45,ca:0.4,p:3.5,mg:1.3,na:0.2,k:4.0,typ:"KF"},
  {id:4065,name:"Hafer",tm_g:880,an:300,cp:155,nxp:110,udp:145,rnb:15,nel:7.00,me:11.84,st:462,bst:45,cl:40,ca:1.2,p:3.7,mg:1.3,na:0.2,k:4.8,typ:"KF"},
  {id:4075,name:"Haferflocken",tm_g:910,an:155,cp:95,nxp:128.6,udp:161,rnb:15,nel:8.49,me:11.95,st:708,bst:65,cl:54,ca:1.0,p:4.5,mg:1.5,na:0.3,k:4.2,typ:"KF"},
  {id:4125,name:"Triticale",tm_g:880,an:50,cp:12,nxp:118,udp:170,rnb:20,nel:8.53,me:13.32,st:707,bst:68,cl:13,ca:0.5,p:3.5,mg:1.3,na:0.1,k:5.2,typ:"KF"},
  // ===== Ölschrote =====
  {id:6405,name:"Lein-Extraktionsschrot",tm_g:880,an:103,cp:285,nxp:170,udp:385,rnb:30,nel:7.33,me:10.84,st:45,bst:27,cl:45,ca:9.5,p:5.7,mg:1.1,na:12.0,k:0,typ:"KF"},
  {id:6424,name:"Rapsextraktionsschrot",tm_g:890,an:133,cp:301,nxp:228,udp:386,rnb:65,nel:7.17,me:11.85,st:80,bst:34,cl:85,ca:11.9,p:6.0,mg:0.5,na:14.2,k:0,typ:"KF"},
  {id:6425,name:"Rapsextraktionsschrot (Typ 2)",tm_g:890,an:133,cp:306,nxp:229,udp:385,rnb:60,nel:7.21,me:11.86,st:80,bst:40,cl:98,ca:12.0,p:5.2,mg:0.6,na:14.9,k:0,typ:"KF"},
  {id:6435,name:"Sojaextraktionsschrot 43 % RP",tm_g:880,an:68,cp:143,nxp:93,udp:496,rnb:30,nel:8.64,me:14.02,st:178,bst:14,cl:29,ca:4.2,p:7.3,mg:4.0,na:3.0,k:25.0,typ:"KF"},
  {id:6437,name:"Sojaextraktionsschrot 47 % RP",tm_g:880,an:40,cp:109,nxp:68,udp:532,rnb:30,nel:8.78,me:13.99,st:184,bst:14,cl:29,ca:4.0,p:7.7,mg:4.2,na:4.0,k:26.0,typ:"KF"},
  {id:9005,name:"Rapskuchen Hausrucköl (eigen)",tm_g:904,an:185,cp:320,nxp:210,udp:320,rnb:60,nel:7.30,me:11.90,st:100,bst:30,cl:90,ca:9.0,p:5.5,mg:4.5,na:0.8,k:12.0,typ:"KF"},
  // ===== Mineralfutter / Zusatzstoffe =====
  {id:8189,name:"Mineralfutter 22 % Ca, 2 % P",tm_g:950,an:0,cp:0,nxp:0,udp:0,rnb:0,nel:0,me:0,st:0,bst:0,cl:0,ca:231.6,p:21.1,mg:21.1,na:84.2,k:0,typ:"KF"},
  {id:8183,name:"Mineralfutter Milchkuh trocken",tm_g:950,an:0,cp:0,nxp:0,udp:0.35,rnb:0,nel:0,me:0,st:0,bst:0,cl:0,ca:31.6,p:31.6,mg:52.6,na:0,k:0,typ:"KF"},
  {id:8085,name:"Mineralfutter, Rindermast",tm_g:950,an:0,cp:0,nxp:0,udp:0.35,rnb:0,nel:0,me:0,st:0,bst:0,cl:0,ca:231.6,p:21.1,mg:21.1,na:84.2,k:0,typ:"KF"},
  {id:4925,name:"Kohlensaurer Kalk",tm_g:997,an:0,cp:0,nxp:0,udp:0,rnb:0,nel:0,me:0,st:0,bst:0,cl:0,ca:381.4,p:0.4,mg:1.6,na:0,k:0,typ:"KF"},
  {id:4945,name:"Viehsalz",tm_g:990,an:0,cp:0,nxp:0,udp:0,rnb:0,nel:0,me:0,st:0,bst:0,cl:0,ca:0,p:0,mg:0,na:365.0,k:0,typ:"KF"},
  {id:4965,name:"Natriumhydrogencarbonat",tm_g:990,an:0,cp:0,nxp:0,udp:0,rnb:0,nel:0,me:0,st:0,bst:0,cl:0,ca:0,p:0,mg:0,na:274.0,k:0,typ:"KF"},
  {id:5825,name:"Futterfett",tm_g:999,an:0,cp:0,nxp:18.2,udp:0,rnb:0,nel:28.7,me:0,st:0,bst:0,cl:0,ca:0,p:0,mg:0,na:0,k:0,typ:"KF"},
  {id:6985,name:"Futterharnstoff",tm_g:990,an:0,cp:0,nxp:2915.2,udp:466,rnb:0,nel:0,me:18.64,st:0,bst:0,cl:0,ca:0,p:0,mg:0,na:0,k:0,typ:"KF"},
  {id:9006,name:"Mineralfutter 22 (eigen)",tm_g:950,an:0,cp:0,nxp:0,udp:0,rnb:0,nel:0,me:0,st:0,bst:0,cl:0,ca:231.6,p:21.1,mg:21.1,na:84.2,k:0,typ:"KF"}
];

// ============================================================
//  STATE
// ============================================================
let state = {
  user: null,
  sollwerte: [],
  futtermittel: [],
  mischungen: [],
  rationen: [],
  currentRation: null
};

// ============================================================
//  DOM-Referenzen
// ============================================================
const loginView = document.getElementById('loginView');
const appView = document.getElementById('appView');
let authMode = 'login';

// ============================================================
//  LOGIN / REGISTRIERUNG
// ============================================================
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

// ============================================================
//  INIT & DATEN LADEN
// ============================================================
async function initApp() {
  loginView.classList.add('hidden');
  appView.classList.remove('hidden');
  await loadData();
  renderAll();
}

async function loadData() {
  // Sollwerte aus statischer JSON
  try {
    state.sollwerte = await (await fetch('data/sollwerte.json')).json();
  } catch (e) {
    console.error('Sollwerte konnten nicht geladen werden:', e);
    state.sollwerte = [];
  }

  // Standard-Futtermittel aus eingebautem Array
  const baseFeeds = FUTTERMITTEL_BASE.map(f => ({
    ...f,
    andfom: f.an,
    st_zu: f.st,
    preis_dt_fm: f.preis_dt_fm || 0,
    ist_eigen: false
  }));

  // Eigene Futtermittel aus Supabase
  let ownFeeds = [];
  try {
    const { data, error } = await sb
      .from('futtermittel')
      .select('*')
      .eq('ist_eigen', true);
    if (error) console.error('Eigene Futtermittel:', error);
    ownFeeds = data || [];
  } catch (e) {
    console.error(e);
  }
  state.futtermittel = [...baseFeeds, ...ownFeeds];

  // Rationen
  try {
    const { data } = await sb
      .from('rationen')
      .select('*')
      .order('updated_at', { ascending: false });
    state.rationen = data || [];
  } catch (e) {
    state.rationen = [];
  }

  // Mischungen
  try {
    const { data } = await sb.from('mischungen').select('*');
    state.mischungen = data || [];
  } catch (e) {
    state.mischungen =
