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
    state.mischungen = [];
  }

  state.currentRation = state.rationen[0] || null;
}

// ============================================================
//  RENDER ALL
// ============================================================
function renderAll() {
  renderRationSelect();
  renderSollwertSelect();
  renderFeeds();
  renderBilanz();
  renderFeedTable();
  renderMischungen();
  renderSollwertTable();
}

// ============================================================
//  RATION SELECT
// ============================================================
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

// ============================================================
//  SOLLWERT SELECT
// ============================================================
function renderSollwertSelect() {
  const sel = document.getElementById('sollwertSelect');
  if (!sel) return;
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

// ============================================================
//  FUTTERMITTEL-ZEILEN (Ration)
// ============================================================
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
      const tmKg = ((k.fm_kg || 0) * f.tm_g) / 1000;
      return `<div class="feed-row" data-idx="${idx}">
        <div>
          <div>${f.id} – ${f.name}</div>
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

// ============================================================
//  BILANZBERECHNUNG
// ============================================================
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
    const tmKg = ((k.fm_kg || 0) * f.tm_g) / 1000;
    sum.tm_kg += tmKg;
    sum.me += (f.me || 0) * tmKg;
    sum.cp += (f.cp || 0) * tmKg;
    sum.andfom += (f.andfom || f.an || 0) * tmKg;
    if (f.typ === 'GF') sum.andfom_gf += (f.andfom || f.an || 0) * tmKg;
    sum.st_zu += (f.st_zu || f.st || 0) * tmKg;
    sum.bst += (f.bst || 0) * tmKg;
    sum.ca += (f.ca || 0) * tmKg;
    sum.p += (f.p || 0) * tmKg;
    sum.mg += (f.mg || 0) * tmKg;
    sum.na += (f.na || 0) * tmKg;
    sum.k += (f.k || 0) * tmKg;
    sum.cost += ((f.preis_dt_fm || 0) * (k.fm_kg || 0)) / 100;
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

  const andfPct =
    sum.tm_kg > 0 ? ((sum.andfom_gf / (sum.tm_kg * 1000)) * 100).toFixed(1) : '0';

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
    ${row('aNDFom aus GF', andfPct, '%', sw.andf_pct + '%', '', 'status-ok')}
    <div class="section-title">Mineralstoffe</div>
    ${row('Calcium', fmt(sum.ca), 'g', fmt(sw.ca_g), pct(sum.ca, sw.ca_g), cls(sum.ca, sw.ca_g))}
    ${row('Phosphor', fmt(sum.p), 'g', fmt(sw.p_g), pct(sum.p, sw.p_g), cls(sum.p, sw.p_g))}
    ${row('Magnesium', fmt(sum.mg), 'g', fmt(sw.mg_g), pct(sum.mg, sw.mg_g), cls(sum.mg, sw.mg_g))}
    ${row('Natrium', fmt(sum.na), 'g', fmt(sw.na_g), pct(sum.na, sw.na_g), cls(sum.na, sw.na_g))}
    ${row('Kalium', fmt(sum.k), 'g', fmt(sw.k_g), pct(sum.k, sw.k_g), cls(sum.k, sw.k_g))}
  `;
}

// ============================================================
//  SPEICHERN
// ============================================================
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

// ============================================================
//  FUTTERMITTEL-SUCHE (Dialog)
// ============================================================
const searchDialog = document.getElementById('searchDialog');
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');
let searchCallback = null;

document.getElementById('addFeedBtn').onclick = () => {
  if (!state.currentRation) return;
  searchInput.value = '';
  renderSearchResults('');
  searchCallback = feed => {
    state.currentRation.komponenten.push({ feed_id: feed.id, fm_kg: 0 });
    renderFeeds();
    renderBilanz();
  };
  searchDialog.showModal();
  searchInput.focus();
};

searchInput.oninput = () => renderSearchResults(searchInput.value);

function renderSearchResults(q) {
  const query = q.toLowerCase().trim();
  const list = state.futtermittel
    .filter(
      f =>
        !query ||
        f.name.toLowerCase().includes(query) ||
        String(f.id).includes(query)
    )
    .slice(0, 60);
  searchResults.innerHTML =
    list
      .map(
        f => `
    <div class="search-item" data-id="${f.id}">
      <div><b>${f.id}</b> – ${f.name}</div>
      <div class="sub">${f.typ} · TM ${f.tm_g} g/kg · ME ${f.me} MJ/kg TM · CP ${f.cp} g/kg TM</div>
    </div>`
      )
      .join('') || '<div class="search-item">Keine Treffer.</div>';
  searchResults.querySelectorAll('.search-item[data-id]').forEach(el => {
    el.onclick = () => {
      const feed = state.futtermittel.find(f => f.id === parseInt(el.dataset.id));
      if (feed && searchCallback) searchCallback(feed);
      searchDialog.close();
    };
  });
}

document.getElementById('searchCancel').onclick = () => searchDialog.close();

// ============================================================
//  FUTTERMITTEL-TAB
// ============================================================
function renderFeedTable() {
  const wrap = document.getElementById('feedTable');
  if (!wrap) return;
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
        <div>${f.ist_eigen ? `<button class="remove" data-del="${f.id}" title="Löschen">×</button>` : ''}</div>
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

const feedSearchEl = document.getElementById('feedSearch');
if (feedSearchEl) feedSearchEl.oninput = () => renderFeedTable();

// ============================================================
//  EIGENES FUTTERMITTEL (Dialog)
// ============================================================
const feedDialog = document.getElementById('feedDialog');
document.getElementById('newFeedBtn').onclick = () => {
  document.getElementById('feedDialogTitle').textContent = 'Neues Futtermittel';
  [
    'feedName','feedTm','feedAndfom','feedCp','feedNxp','feedMe',
    'feedStzu','feedBst','feedCa','feedP','feedMg','feedNa','feedK','feedPreis'
  ].forEach(id => (document.getElementById(id).value = ''));
  document.getElementById('feedTyp').value = 'KF';
  feedDialog.showModal();
};
document.getElementById('feedCancel').onclick = () => feedDialog.close();
document.getElementById('feedSave').onclick = async () => {
  const name = document.getElementById('feedName').value.trim();
  if (!name) {
    alert('Name fehlt.');
    return;
  }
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
  if (error) {
    alert(error.message);
    return;
  }
  feedDialog.close();
  await loadData();
  renderAll();
};

// ============================================================
//  MISCHUNGEN
// ============================================================
function renderMischungen() {
  const wrap = document.getElementById('mischungList');
  if (!wrap) return;
  if (!state.mischungen.length) {
    wrap.innerHTML = '<p style="color:var(--muted)">Noch keine Mischungen.</p>';
    return;
  }
  wrap.innerHTML = state.mischungen
    .map(
      m => `<div class="card" style="margin-bottom:10px">
      <strong>${m.name}</strong>
      <div class="sub">${(m.komponenten || []).length} Komponenten</div>
    </div>`
    )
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
  if (error) {
    alert(error.message);
    return;
  }
  await loadData();
  renderAll();
};

// ============================================================
//  SOLLWERT-TAB
// ============================================================
function renderSollwertTable() {
  const wrap = document.getElementById('sollwertTable');
  if (!wrap) return;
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

// ============================================================
//  TABS
// ============================================================
document.querySelectorAll('nav button').forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll('nav button').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('main > section').forEach(s => s.classList.add('hidden'));
    document.getElementById('tab-' + btn.dataset.tab).classList.remove('hidden');
  };
});

// ============================================================
//  SERVICE WORKER
// ============================================================
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('service-worker.js').catch(() => {});
}
