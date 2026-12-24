// ============================================================
//  RATIONSRECHNER RINDERMAST – app.js (Stufe 1)
//  Optionaler Login via Supabase. Ohne Login lokal.
// ============================================================

const SUPABASE_URL = 'https://dczqgdimcqyyiooudbga.supabase.co/';
const SUPABASE_KEY = 'sb_publishable_CkUUQ3Rgd4fpEnFCIcYtKA_bH_fXOuT';
const sb = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// ============================================================
//  ORIGINAL-SOLLWERTE (aus Gruber-Tabelle, 71 Zeilen)
// ============================================================
const SOLLWERTE_ORIGINAL = [
  {id:1,name:"Fresserfütterung LM 100 - mittl. ZN 1000 g",tm_g:1700,andf_pct:25,cp_g:264,cp_kg_tm:152,me_mj:20.4,me_kg_tm:11.77,ca_g:16.6,p_g:7.7,mg_g:3,na_g:2.5,k_g:17.5,lm:100,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:2,name:"Fresserfütterung LM 100 - mittl. ZN 1150 g",tm_g:1800,andf_pct:25,cp_g:296,cp_kg_tm:162,me_mj:22.5,me_kg_tm:12.3,ca_g:18.5,p_g:8.6,mg_g:3.3,na_g:2.8,k_g:18.5,lm:100,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:3,name:"Fresserfütterung LM 100 - mittl. ZN 1300 g",tm_g:1900,andf_pct:25,cp_g:330,cp_kg_tm:171,me_mj:24.7,me_kg_tm:12.78,ca_g:20.4,p_g:9.5,mg_g:3.6,na_g:3,k_g:19.5,lm:100,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:4,name:"Fresserfütterung LM 140 - mittl. ZN 1000 g",tm_g:3300,andf_pct:25,cp_g:478,cp_kg_tm:145,me_mj:37.8,me_kg_tm:11.47,ca_g:31.9,p_g:13.3,mg_g:5.4,na_g:4.5,k_g:31.5,lm:140,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:5,name:"Fresserfütterung LM 140 - mittl. ZN 1150 g",tm_g:3500,andf_pct:25,cp_g:540,cp_kg_tm:154,me_mj:42,me_kg_tm:11.97,ca_g:35.1,p_g:14.6,mg_g:5.8,na_g:4.9,k_g:33.4,lm:140,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:6,name:"Fresserfütterung LM 140 - mittl. ZN 1300 g",tm_g:3700,andf_pct:25,cp_g:606,cp_kg_tm:162,me_mj:46.4,me_kg_tm:12.43,ca_g:38.3,p_g:16,mg_g:6.2,na_g:5.2,k_g:35.3,lm:140,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:7,name:"Fresserfütterung LM 200 - mittl. ZN 1000 g",tm_g:4500,andf_pct:25,cp_g:603,cp_kg_tm:134,me_mj:49.8,me_kg_tm:11.06,ca_g:43.8,p_g:17,mg_g:7.4,na_g:6.3,k_g:46.8,lm:200,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:8,name:"Fresserfütterung LM 200 - mittl. ZN 1150 g",tm_g:4900,andf_pct:25,cp_g:713,cp_kg_tm:146,me_mj:57.6,me_kg_tm:11.76,ca_g:49.4,p_g:19.1,mg_g:8.1,na_g:6.9,k_g:50.6,lm:200,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:9,name:"Fresserfütterung LM 200 - mittl. ZN 1300 g",tm_g:5300,andf_pct:25,cp_g:830,cp_kg_tm:156,me_mj:65.7,me_kg_tm:12.34,ca_g:55,p_g:21.1,mg_g:8.9,na_g:7.5,k_g:54.5,lm:200,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:11,name:"Mastbullen LM 200 - mittlere ZN 1250 g",tm_g:4900,andf_pct:25,cp_g:666,cp_kg_tm:137,me_mj:55.4,me_kg_tm:11.4,ca_g:41,p_g:18.9,mg_g:6.9,na_g:5.9,k_g:43.8,lm:200,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:12,name:"Mastbullen LM 200 - mittlere ZN 1350 g",tm_g:5000,andf_pct:25,cp_g:702,cp_kg_tm:141,me_mj:57.7,me_kg_tm:11.6,ca_g:43.4,p_g:20,mg_g:7.3,na_g:6.1,k_g:45.4,lm:200,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:13,name:"Mastbullen LM 200 - mittlere ZN 1450 g",tm_g:5100,andf_pct:25,cp_g:738,cp_kg_tm:144,me_mj:60,me_kg_tm:11.73,ca_g:45.9,p_g:21.1,mg_g:7.6,na_g:6.4,k_g:47.1,lm:200,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:14,name:"Mastbullen LM 300 - mittlere ZN 1250 g",tm_g:6600,andf_pct:25,cp_g:861,cp_kg_tm:131,me_mj:75.1,me_kg_tm:11.4,ca_g:47.4,p_g:22.6,mg_g:8.9,na_g:7.6,k_g:60,lm:300,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:15,name:"Mastbullen LM 300 - mittlere ZN 1350 g",tm_g:6700,andf_pct:25,cp_g:900,cp_kg_tm:133,me_mj:77.8,me_kg_tm:11.53,ca_g:49.9,p_g:23.7,mg_g:9.3,na_g:7.9,k_g:61.8,lm:300,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:16,name:"Mastbullen LM 300 - mittlere ZN 1450 g",tm_g:6900,andf_pct:25,cp_g:938,cp_kg_tm:136,me_mj:80.5,me_kg_tm:11.65,ca_g:52.4,p_g:24.9,mg_g:9.6,na_g:8.2,k_g:63.7,lm:300,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:17,name:"Mastbullen LM 400 - mittlere ZN 1250 g",tm_g:8000,andf_pct:25,cp_g:1009,cp_kg_tm:126,me_mj:91.1,me_kg_tm:11.36,ca_g:50.4,p_g:24.7,mg_g:10.4,na_g:8.9,k_g:72.9,lm:400,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:18,name:"Mastbullen LM 400 - mittlere ZN 1350 g",tm_g:8200,andf_pct:25,cp_g:1050,cp_kg_tm:128,me_mj:94.2,me_kg_tm:11.48,ca_g:52.9,p_g:25.8,mg_g:10.8,na_g:9.2,k_g:74.8,lm:400,fe:50,cu:10,zn:40,mn:40,co:0.2,j:0.26,se:0.15},
  {id:19,name:"Mastbullen LM 400 - mittlere ZN 1450 g",tm_g:8400,andf_pct:25,cp_g:1091,cp_kg_tm:130,me_mj:97.3,me_kg_tm:11.59,ca_g:55.4,p_g:27,mg_g:11.1,na_g:9.5,k_g:76.8,lm:400,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:20,name:"Mastbullen LM 500 - mittlere ZN 1250 g",tm_g:9100,andf_pct:25,cp_g:1119,cp_kg_tm:122,me_mj:103.5,me_kg_tm:11.31,ca_g:50.9,p_g:25.6,mg_g:11.4,na_g:9.8,k_g:82.8,lm:500,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:21,name:"Mastbullen LM 500 - mittlere ZN 1350 g",tm_g:9400,andf_pct:25,cp_g:1161,cp_kg_tm:124,me_mj:106.9,me_kg_tm:11.42,ca_g:53.4,p_g:26.7,mg_g:11.8,na_g:10.1,k_g:84.8,lm:500,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:22,name:"Mastbullen LM 500 - mittlere ZN 1450 g",tm_g:9600,andf_pct:25,cp_g:1204,cp_kg_tm:126,me_mj:110.4,me_kg_tm:11.53,ca_g:55.9,p_g:27.9,mg_g:12.1,na_g:10.4,k_g:86.8,lm:500,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:23,name:"Mastbullen LM 600 - mittlere ZN 1250 g",tm_g:10000,andf_pct:25,cp_g:1204,cp_kg_tm:120,me_mj:112.7,me_kg_tm:11.23,ca_g:50,p_g:25.8,mg_g:12.1,na_g:10.4,k_g:90.3,lm:600,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:24,name:"Mastbullen LM 600 - mittlere ZN 1350 g",tm_g:10300,andf_pct:25,cp_g:1248,cp_kg_tm:122,me_mj:116.6,me_kg_tm:11.36,ca_g:52.4,p_g:26.9,mg_g:12.4,na_g:10.7,k_g:92.3,lm:600,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:25,name:"Mastbullen LM 600 - mittlere ZN 1450 g",tm_g:10500,andf_pct:25,cp_g:1292,cp_kg_tm:123,me_mj:120.5,me_kg_tm:11.47,ca_g:54.9,p_g:28.1,mg_g:12.8,na_g:11,k_g:94.4,lm:600,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:26,name:"Mastbullen LM 700 - mittlere ZN 1250 g",tm_g:10800,andf_pct:25,cp_g:1281,cp_kg_tm:119,me_mj:120.1,me_kg_tm:11.17,ca_g:48.8,p_g:25.7,mg_g:12.5,na_g:10.8,k_g:96.2,lm:700,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:27,name:"Mastbullen LM 700 - mittlere ZN 1350 g",tm_g:11000,andf_pct:25,cp_g:1326,cp_kg_tm:120,me_mj:124.4,me_kg_tm:11.3,ca_g:51.1,p_g:26.8,mg_g:12.9,na_g:11.1,k_g:98.3,lm:700,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:28,name:"Mastbullen LM 700 - mittlere ZN 1450 g",tm_g:11300,andf_pct:25,cp_g:1372,cp_kg_tm:122,me_mj:128.6,me_kg_tm:11.41,ca_g:53.5,p_g:27.9,mg_g:13.3,na_g:11.4,k_g:100.5,lm:700,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:29,name:"Mastbullen LM 800 - mittlere ZN 1250 g",tm_g:11400,andf_pct:25,cp_g:1368,cp_kg_tm:119,me_mj:127.5,me_kg_tm:11.14,ca_g:48,p_g:25.8,mg_g:13,na_g:11.2,k_g:101.5,lm:800,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:30,name:"Mastbullen LM 800 - mittlere ZN 1350 g",tm_g:11700,andf_pct:25,cp_g:1415,cp_kg_tm:121,me_mj:132.2,me_kg_tm:11.27,ca_g:50.4,p_g:26.9,mg_g:13.4,na_g:11.5,k_g:103.6,lm:800,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:31,name:"Mastbullen LM 800 - mittlere ZN 1450 g",tm_g:12000,andf_pct:25,cp_g:1462,cp_kg_tm:122,me_mj:136.8,me_kg_tm:11.39,ca_g:52.7,p_g:28,mg_g:13.8,na_g:11.9,k_g:105.8,lm:800,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:33,name:"Ochsenmast LM 250 - mittlere ZN 800 g",tm_g:5000,andf_pct:25,cp_g:629,cp_kg_tm:126,me_mj:55.5,me_kg_tm:11.1,ca_g:33.1,p_g:15.8,mg_g:6.5,na_g:4.7,k_g:45.8,lm:250,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:34,name:"Ochsenmast LM 250 - mittlere ZN 1000 g",tm_g:5400,andf_pct:25,cp_g:697,cp_kg_tm:129,me_mj:61.1,me_kg_tm:11.33,ca_g:39.6,p_g:18.5,mg_g:7.3,na_g:5.2,k_g:49.7,lm:250,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:35,name:"Ochsenmast LM 250 - mittlere ZN 1200 g",tm_g:5800,andf_pct:25,cp_g:766,cp_kg_tm:133,me_mj:66.7,me_kg_tm:11.56,ca_g:46.1,p_g:21.2,mg_g:8.1,na_g:5.8,k_g:53.4,lm:250,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:36,name:"Ochsenmast LM 350 - mittlere ZN 800 g",tm_g:6600,andf_pct:25,cp_g:812,cp_kg_tm:124,me_mj:71,me_kg_tm:10.84,ca_g:37.5,p_g:18.5,mg_g:8.2,na_g:5.9,k_g:59.6,lm:350,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:37,name:"Ochsenmast LM 350 - mittlere ZN 1000 g",tm_g:7000,andf_pct:25,cp_g:888,cp_kg_tm:127,me_mj:77.5,me_kg_tm:11.04,ca_g:44.2,p_g:21.3,mg_g:9,na_g:6.5,k_g:64.2,lm:350,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:38,name:"Ochsenmast LM 350 - mittlere ZN 1200 g",tm_g:7500,andf_pct:25,cp_g:964,cp_kg_tm:129,me_mj:84.1,me_kg_tm:11.26,ca_g:50.8,p_g:24.1,mg_g:9.9,na_g:7.1,k_g:68.5,lm:350,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:39,name:"Ochsenmast LM 450 - mittlere ZN 800 g",tm_g:7800,andf_pct:25,cp_g:958,cp_kg_tm:123,me_mj:83.3,me_kg_tm:10.67,ca_g:39.3,p_g:20,mg_g:9.4,na_g:6.8,k_g:70.7,lm:450,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:40,name:"Ochsenmast LM 450 - mittlere ZN 1000 g",tm_g:8400,andf_pct:25,cp_g:1042,cp_kg_tm:125,me_mj:90.8,me_kg_tm:10.87,ca_g:46.2,p_g:23,mg_g:10.3,na_g:7.5,k_g:75.9,lm:450,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:41,name:"Ochsenmast LM 450 - mittlere ZN 1200 g",tm_g:8900,andf_pct:25,cp_g:1127,cp_kg_tm:127,me_mj:98.3,me_kg_tm:11.07,ca_g:52.9,p_g:25.9,mg_g:11.2,na_g:8.1,k_g:81,lm:450,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:42,name:"Ochsenmast LM 550 - mittlere ZN 800 g",tm_g:8700,andf_pct:25,cp_g:1060,cp_kg_tm:122,me_mj:91.5,me_kg_tm:10.55,ca_g:38.2,p_g:20.2,mg_g:10.1,na_g:7.3,k_g:78.2,lm:550,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:43,name:"Ochsenmast LM 550 - mittlere ZN 1000 g",tm_g:9300,andf_pct:25,cp_g:1152,cp_kg_tm:124,me_mj:99.9,me_kg_tm:10.73,ca_g:45.2,p_g:23.3,mg_g:11.1,na_g:8,k_g:84.2,lm:550,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:44,name:"Ochsenmast LM 550 - mittlere ZN 1200 g",tm_g:9900,andf_pct:25,cp_g:1244,cp_kg_tm:125,me_mj:108.4,me_kg_tm:10.92,ca_g:52.2,p_g:26.3,mg_g:12.1,na_g:8.7,k_g:90,lm:550,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:45,name:"Ochsenmast LM 650 - mittlere ZN 800 g",tm_g:9100,andf_pct:25,cp_g:1109,cp_kg_tm:122,me_mj:94.4,me_kg_tm:10.41,ca_g:34.1,p_g:18.9,mg_g:10.1,na_g:7.4,k_g:81.3,lm:650,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:46,name:"Ochsenmast LM 650 - mittlere ZN 1000 g",tm_g:9800,andf_pct:25,cp_g:1209,cp_kg_tm:123,me_mj:103.8,me_kg_tm:10.6,ca_g:41.3,p_g:22.1,mg_g:11.2,na_g:8.2,k_g:88.1,lm:650,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:47,name:"Ochsenmast LM 650 - mittlere ZN 1200 g",tm_g:10500,andf_pct:25,cp_g:1308,cp_kg_tm:125,me_mj:113.2,me_kg_tm:10.78,ca_g:48.4,p_g:25.3,mg_g:12.3,na_g:9,k_g:94.8,lm:650,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:49,name:"Färsenmast LM 200 - mittlere ZN 800 g",tm_g:4400,andf_pct:25,cp_g:559,cp_kg_tm:127,me_mj:49.2,me_kg_tm:11.14,ca_g:31.7,p_g:14.9,mg_g:5.9,na_g:4.3,k_g:40.9,lm:200,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:50,name:"Färsenmast LM 200 - mittlere ZN 950 g",tm_g:4700,andf_pct:25,cp_g:609,cp_kg_tm:129,me_mj:53.4,me_kg_tm:11.3,ca_g:36.6,p_g:16.9,mg_g:6.5,na_g:4.7,k_g:44,lm:200,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:51,name:"Färsenmast LM 200 - mittlere ZN 1100 g",tm_g:5000,andf_pct:25,cp_g:658,cp_kg_tm:131,me_mj:57.6,me_kg_tm:11.47,ca_g:41.5,p_g:19,mg_g:7.1,na_g:5.1,k_g:46.9,lm:200,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:52,name:"Färsenmast LM 300 - mittlere ZN 800 g",tm_g:6200,andf_pct:25,cp_g:767,cp_kg_tm:124,me_mj:67,me_kg_tm:10.83,ca_g:37.1,p_g:18.1,mg_g:7.8,na_g:5.7,k_g:56.8,lm:300,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:53,name:"Färsenmast LM 300 - mittlere ZN 950 g",tm_g:6600,andf_pct:25,cp_g:826,cp_kg_tm:126,me_mj:72,me_kg_tm:10.97,ca_g:42.2,p_g:20.3,mg_g:8.5,na_g:6.1,k_g:60.4,lm:300,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:54,name:"Färsenmast LM 300 - mittlere ZN 1100 g",tm_g:6900,andf_pct:25,cp_g:885,cp_kg_tm:128,me_mj:77,me_kg_tm:11.12,ca_g:47.2,p_g:22.4,mg_g:9.1,na_g:6.6,k_g:63.8,lm:300,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:55,name:"Färsenmast LM 400 - mittlere ZN 800 g",tm_g:7600,andf_pct:25,cp_g:927,cp_kg_tm:122,me_mj:80.6,me_kg_tm:10.57,ca_g:39.3,p_g:19.9,mg_g:9.2,na_g:6.7,k_g:69.4,lm:400,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:56,name:"Färsenmast LM 400 - mittlere ZN 950 g",tm_g:8100,andf_pct:25,cp_g:994,cp_kg_tm:123,me_mj:86.5,me_kg_tm:10.73,ca_g:44.5,p_g:22.1,mg_g:9.9,na_g:7.2,k_g:73.6,lm:400,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:57,name:"Färsenmast LM 400 - mittlere ZN 1100 g",tm_g:8500,andf_pct:25,cp_g:1062,cp_kg_tm:125,me_mj:92.3,me_kg_tm:10.87,ca_g:49.6,p_g:24.4,mg_g:10.7,na_g:7.7,k_g:77.7,lm:400,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:58,name:"Färsenmast LM 500 - mittlere ZN 800 g",tm_g:8600,andf_pct:25,cp_g:1021,cp_kg_tm:119,me_mj:88.7,me_kg_tm:10.33,ca_g:38,p_g:20.1,mg_g:10,na_g:7.2,k_g:77.7,lm:500,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:59,name:"Färsenmast LM 500 - mittlere ZN 950 g",tm_g:9100,andf_pct:25,cp_g:1097,cp_kg_tm:120,me_mj:95.4,me_kg_tm:10.47,ca_g:43.3,p_g:22.4,mg_g:10.8,na_g:7.8,k_g:82.6,lm:500,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:60,name:"Färsenmast LM 500 - mittlere ZN 1100 g",tm_g:9600,andf_pct:25,cp_g:1174,cp_kg_tm:122,me_mj:102,me_kg_tm:10.61,ca_g:48.6,p_g:24.7,mg_g:11.6,na_g:8.4,k_g:87.4,lm:500,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:61,name:"Färsenmast LM 600 - mittlere ZN 800 g",tm_g:9000,andf_pct:25,cp_g:1035,cp_kg_tm:116,me_mj:89.8,me_kg_tm:10.03,ca_g:32.9,p_g:18.4,mg_g:9.9,na_g:7.3,k_g:80.6,lm:600,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:62,name:"Färsenmast LM 600 - mittlere ZN 950 g",tm_g:9600,andf_pct:25,cp_g:1120,cp_kg_tm:117,me_mj:97.3,me_kg_tm:10.18,ca_g:38.4,p_g:20.9,mg_g:10.8,na_g:7.9,k_g:86.2,lm:600,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:63,name:"Färsenmast LM 600 - mittlere ZN 1100 g",tm_g:10200,andf_pct:25,cp_g:1205,cp_kg_tm:119,me_mj:104.8,me_kg_tm:10.32,ca_g:43.9,p_g:23.3,mg_g:11.7,na_g:8.5,k_g:91.7,lm:600,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:66,name:"Aufzuchtrinder LM 200 - mittlere ZN 700 g",tm_g:4600,andf_pct:25,cp_g:561,cp_kg_tm:121,me_mj:46.5,me_kg_tm:10.01,ca_g:33.1,p_g:15.4,mg_g:6.1,na_g:4.4,k_g:41.6,lm:200,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:67,name:"Aufzuchtrinder LM 200 - mittlere ZN 850 g",tm_g:4900,andf_pct:25,cp_g:605,cp_kg_tm:123,me_mj:49.9,me_kg_tm:10.12,ca_g:37.9,p_g:17.4,mg_g:6.7,na_g:4.8,k_g:44.4,lm:200,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:68,name:"Aufzuchtrinder LM 400 - mittlere ZN 700 g",tm_g:7200,andf_pct:25,cp_g:846,cp_kg_tm:117,me_mj:66.5,me_kg_tm:9.23,ca_g:33,p_g:17.2,mg_g:8.4,na_g:6,k_g:64.3,lm:400,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:69,name:"Aufzuchtrinder LM 400 - mittlere ZN 850 g",tm_g:7400,andf_pct:25,cp_g:889,cp_kg_tm:120,me_mj:70.6,me_kg_tm:9.49,ca_g:38,p_g:19.2,mg_g:9,na_g:6.5,k_g:67.6,lm:400,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:70,name:"Aufzuchtrinder LM 600 - mittlere ZN 700 g",tm_g:8700,andf_pct:25,cp_g:1035,cp_kg_tm:119,me_mj:84.2,me_kg_tm:9.72,ca_g:36.2,p_g:19.4,mg_g:10,na_g:7.2,k_g:78.1,lm:600,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2},
  {id:71,name:"Aufzuchtrinder LM 600 - mittlere ZN 850 g",tm_g:8900,andf_pct:25,cp_g:1081,cp_kg_tm:122,me_mj:89,me_kg_tm:10.02,ca_g:41.2,p_g:21.6,mg_g:10.6,na_g:7.7,k_g:81.9,lm:600,fe:50,cu:10,zn:50,mn:50,co:0.2,j:0.5,se:0.2}
];

const EIGENE_FEEDS = [
  {id:9002,name:"Maissilage 2025 – Rosenau (eigen)",tm_g:360,an:205,cp:85,nxp:140,udp:110,rnb:0,nel:6.80,me:11.10,st:350,bst:200,cl:30,ca:4.5,p:2.8,mg:2.0,na:0.5,k:12.0,typ:"GF"},
  {id:9005,name:"Rapskuchen Hausrucköl (eigen)",tm_g:904,an:185,cp:320,nxp:210,udp:320,rnb:60,nel:7.30,me:11.90,st:100,bst:30,cl:90,ca:9.0,p:5.5,mg:4.5,na:0.8,k:12.0,typ:"KF"},
  {id:9006,name:"Mineralfutter 22 (eigen)",tm_g:950,an:0,cp:0,nxp:0,udp:0,rnb:0,nel:0,me:0,st:0,bst:0,cl:0,ca:231.6,p:21.1,mg:21.1,na:84.2,k:0,typ:"KF"}
];

// ============================================================
//  STATE
// ============================================================
let state = {
  user: null,
  loggedIn: false,
  sollwerte: [],
  futtermittel: [],
  mischungen: [],
  rationen: [],
  currentRation: null,
  currentMischung: null,
  bilanzMode: 'simple', // 'simple' | 'extended'
  tiergruppe: null,
  zunahme: null,
  praxiskorrektur: false,
  energiesystem: 'gfE2001'
};

// ============================================================
//  HILFSFUNKTIONEN
// ============================================================
function lsGet(key, fallback) {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
  catch (e) { return fallback; }
}
function lsSet(key, val) {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
}

// ============================================================
//  CSV-PARSER
// ============================================================
async function loadCSVFeeds() {
  const res = await fetch('data/gruber_tabelle.csv');
  let buf = await res.arrayBuffer();
  let text = new TextDecoder('utf-8').decode(buf);
  if (text.includes('\u0000') || text.startsWith('��')) {
    text = new TextDecoder('utf-16le').decode(buf);
  }
  const lines = text.split(/\r?\n/);
  const sep = lines.some(l => l.includes(';')) ? ';' : (lines.some(l => l.includes('\t')) ? '\t' : ',');
  const feeds = [];
  for (const line of lines) {
    if (!line.trim()) continue;
    const cols = line.split(sep);
    const nrRaw = (cols[0] || '').trim();
    if (!/^\d+$/.test(nrRaw)) continue;
    const name = (cols[1] || '').trim();
    if (!name) continue;
    const num = i => {
      const v = (cols[i] || '').replace(',', '.').replace(/[^\d.\-]/g, '').trim();
      const n = parseFloat(v);
      return isNaN(n) ? 0 : n;
    };
    const typRaw = (cols[21] || '').trim().toUpperCase();
    const typ = ['GF','KF','SF'].includes(typRaw) ? typRaw : 'KF';
    feeds.push({
      id: parseInt(nrRaw), name,
      tm_g: num(2), xf: num(3), andfom: num(4), adfom: num(5),
      cp: num(6), nxp: num(7), udp: num(8), rnb: num(9),
      nel: num(10), me: num(11), st_zu: num(12), bst: num(13),
      cl: num(14), ca: num(15), p: num(16), mg: num(17),
      na: num(18), k: num(19), preis_dt_fm: num(20), typ,
      fe: num(22), cu: num(23), zn: num(24), mn: num(25),
      co: num(26), j: num(27), se: num(28),
      ist_eigen: false
    });
  }
  return feeds;
}

// ============================================================
//  SOLLWERTE-ERWEITERUNG (1000–1800 g)
// ============================================================
function extendSollwerte(base) {
  // Gruppieren nach Tiergruppe (Name ohne ZN-Teil) + LM
  const groups = {};
  base.forEach(s => {
    const m = s.name.match(/^(.*?)\s+LM\s+(\d+)\s*-/);
    if (!m) return;
    const key = m[1].trim() + '|' + m[2];
    (groups[key] = groups[key] || []).push({ ...s, _zn: parseInt((s.name.match(/ZN\s+(\d+)\s*g/) || [])[1] || 0) });
  });
  const extended = [...base];
  let newId = 1000;
  Object.values(groups).forEach(arr => {
    arr.sort((a,b) => a._zn - b._zn);
    if (!arr.length) return;
    const first = arr[0], last = arr[arr.length - 1];
    // Nach unten bis 1000 g
    for (let zn = first._zn - 50; zn >= 1000; zn -= 50) {
      const ref1 = arr[0], ref2 = arr[1] || arr[0];
      const t = (zn - ref1._zn) / ((ref2._zn - ref1._zn) || 1);
      const ex = extrapolate(ref1, ref2, t);
      ex.id = newId++;
      ex.name = ex.name.replace(/ZN\s+\d+\s*g/, `ZN ${zn} g`);
      ex._zn = zn;
      extended.push(ex);
    }
    // Nach oben bis 1800 g
    for (let zn = last._zn + 50; zn <= 1800; zn += 50) {
      const ref1 = arr[arr.length - 2] || arr[arr.length - 1], ref2 = last;
      const t = (zn - ref2._zn) / ((ref2._zn - ref1._zn) || 1);
      const ex = extrapolate(ref2, ref1, t, true);
      ex.id = newId++;
      ex.name = ex.name.replace(/ZN\s+\d+\s*g/, `ZN ${zn} g`);
      ex._zn = zn;
      extended.push(ex);
    }
  });
  return extended;
}

function extrapolate(ref, other, t, reverse = false) {
  const val = (a, b) => reverse ? (a + (b - a) * t) : (a + (b - a) * t);
  const keys = ['tm_g','andf_pct','cp_g','cp_kg_tm','me_mj','me_kg_tm','ca_g','p_g','mg_g','na_g','k_g','fe','cu','zn','mn','co','j','se'];
  const out = { ...ref };
  keys.forEach(k => {
    const a = ref[k] || 0, b = other[k] || 0;
    out[k] = reverse ? (a + (b - a) * t) : (a + (b - a) * t);
  });
  return out;
}

// ============================================================
//  LOGIN (optional)
// ============================================================
const loginView = document.getElementById('loginView');
const appView = document.getElementById('appView');

function showLogin() { loginView.classList.remove('hidden'); appView.classList.add('hidden'); }
function showApp() { loginView.classList.add('hidden'); appView.classList.remove('hidden'); }

document.getElementById('authBtn').onclick = async () => {
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;
  const errEl = document.getElementById('authError');
  errEl.textContent = '';
  if (!email || !password) { errEl.textContent = 'Bitte E-Mail und Passwort.'; return; }
  try {
    const res = await sb.auth.signInWithPassword({ email, password });
    if (res.error) { errEl.textContent = res.error.message; return; }
    state.user = res.data.user;
    state.loggedIn = true;
    showApp();
    await initApp();
  } catch (e) { errEl.textContent = e.message; }
};
document.getElementById('skipLogin').onclick = () => { state.loggedIn = false; showApp(); initApp(); };

sb.auth.onAuthStateChange(async (event, session) => {
  if (session) { state.user = session.user; state.loggedIn = true; showApp(); await initApp(); }
});

// ============================================================
//  INIT
// ============================================================
async function initApp() {
  // Sollwerte: Original + benutzerdefinierte Anpassungen + Erweiterung
  const custom = lsGet('sollwerteCustom', {});
  let base = SOLLWERTE_ORIGINAL.map(s => ({ ...s, ...(custom[s.id] || {}) }));
  state.sollwerte = extendSollwerte(base);

  // Futtermittel: CSV + eigene
  let csvFeeds = [];
  try { csvFeeds = await loadCSVFeeds(); } catch (e) { console.error('CSV:', e); }
  const eigene = EIGENE_FEEDS.map(f => ({ ...f, andfom: f.an, st_zu: f.st, preis_dt_fm: f.preis_dt_fm || 0, ist_eigen: false }));
  const own = lsGet('ownFeeds', []);
  // Preise überschreiben
  const priceOverrides = lsGet('priceOverrides', {});
  const feeds = [...csvFeeds, ...eigene, ...own].map(f => ({ ...f, preis_dt_fm: priceOverrides[f.id] ?? f.preis_dt_fm ?? 0 }));
  state.futtermittel = feeds;

  // Rationen + Mischungen
  state.rationen = lsGet('rationen', []);
  state.mischungen = lsGet('mischungen', []);

  // UI befüllen
  buildTiergruppeSelect();
  buildZunahmeSelect();
  renderAll();

  // Events
  document.getElementById('tiergruppeSelect').onchange = e => { state.tiergruppe = e.target.value; buildZunahmeSelect(); };
  document.getElementById('zunahmeSelect').onchange = e => { state.zunahme = parseInt(e.target.value); renderBilanz(); };
  document.getElementById('praxiskorrekturChk').onchange = e => { state.praxiskorrektur = e.target.checked; renderBilanz(); };
  document.getElementById('energiesystemSelect').onchange = e => { state.energiesystem = e.target.value; renderBilanz(); };
  document.getElementById('bilanzSimpleBtn').onclick = () => { state.bilanzMode = 'simple'; renderBilanz(); };
  document.getElementById('bilanzExtendedBtn').onclick = () => { state.bilanzMode = 'extended'; renderBilanz(); };
}

// ============================================================
//  TIERGRUPPE / ZUNAHME
// ============================================================
function buildTiergruppeSelect() {
  const sel = document.getElementById('tiergruppeSelect');
  const groups = [...new Set(state.sollwerte.map(s => (s.name.match(/^(.*?)\s+LM\s+\d+/) || [])[1]).filter(Boolean))];
  sel.innerHTML = groups.map(g => `<option value="${g}">${g}</option>`).join('');
  if (!state.tiergruppe) state.tiergruppe = groups[0];
  sel.value = state.tiergruppe;
}
function buildZunahmeSelect() {
  const sel = document.getElementById('zunahmeSelect');
  const arr = state.sollwerte.filter(s => s.name.startsWith(state.tiergruppe));
  const zns = [...new Set(arr.map(s => parseInt((s.name.match(/ZN\s+(\d+)\s*g/) || [])[1]).filter(Boolean)))];
  sel.innerHTML = zns.map(z => `<option value="${z}">${z} g</option>`).join('');
  if (!state.zunahme || !zns.includes(state.zunahme)) state.zunahme = zns[0];
  sel.value = state.zunahme;
}

// ============================================================
//  RATION: Futtermittel-Liste
// ============================================================
function renderFeeds() {
  const list = document.getElementById('feedList');
  if (!list) return;
  const r = state.currentRation;
  if (!r) { list.innerHTML = '<p style="color:var(--muted)">Noch keine Ration – bitte Futtermittel hinzufügen.</p>'; return; }
  list.innerHTML = (r.komponenten || []).map((k, idx) => {
    let f;
    if (k.type === 'mischung') {
      const m = state.mischungen.find(m => m.id === k.mischung_id);
      f = m ? mischungToFeed(m) : null;
    } else {
      f = state.futtermittel.find(f => f.id === k.feed_id);
    }
    if (!f) return '';
    const tmKg = ((k.fm_kg || 0) * f.tm_g) / 1000;
    return `<div class="feed-row" data-idx="${idx}">
      <div><div>${f.id} – ${f.name}</div><div class="sub">${f.typ} · TM ${f.tm_g} g/kg · ME ${f.me} MJ/kg TM</div></div>
      <input type="number" step="0.01" value="${k.fm_kg || 0}" data-field="fm_kg" />
      <div class="sub">${tmKg.toFixed(2)} kg TM</div>
      <button class="remove" data-remove="${idx}">×</button>
    </div>`;
  }).join('');
  list.querySelectorAll('input[data-field="fm_kg"]').forEach(inp => {
    inp.onchange = e => {
      const idx = parseInt(e.target.closest('.feed-row').dataset.idx);
      state.currentRation.komponenten[idx].fm_kg = parseFloat(e.target.value) || 0;
      renderFeeds(); renderBilanz();
    };
  });
  list.querySelectorAll('button[data-remove]').forEach(btn => {
    btn.onclick = e => {
      const idx = parseInt(e.target.dataset.remove);
      state.currentRation.komponenten.splice(idx, 1);
      renderFeeds(); renderBilanz();
    };
  });
}

// ============================================================
//  MISCHUNG → FUTTERMITTEL-AGGREGAT
// ============================================================
function mischungToFeed(m) {
  const komp = m.komponenten || [];
  let tm=0, me=0, cp=0, andf=0, st=0, bst=0, ca=0, p=0, mg=0, na=0, k=0, preis=0, gewicht=0;
  komp.forEach(k => {
    const f = state.futtermittel.find(x => x.id === k.feed_id);
    if (!f) return;
    const fm = k.fm_kg || 0;
    gewicht += fm;
    tm += fm * f.tm_g / 1000;
    me += fm * (f.me || 0) * f.tm_g / 1000;
    cp += fm * (f.cp || 0) * f.tm_g / 1000;
    andf += fm * (f.andfom || 0) * f.tm_g / 1000;
    st += fm * (f.st_zu || 0) * f.tm_g / 1000;
    bst += fm * (f.bst || 0) * f.tm_g / 1000;
    ca += fm * (f.ca || 0) * f.tm_g / 1000;
    p += fm * (f.p || 0) * f.tm_g / 1000;
    mg += fm * (f.mg || 0) * f.tm_g / 1000;
    na += fm * (f.na || 0) * f.tm_g / 1000;
    k += fm * (f.k || 0) * f.tm_g / 1000;
    preis += fm * (f.preis_dt_fm || 0) / 100;
  });
  if (gewicht === 0) return null;
  const tm_g = (tm / gewicht) * 1000;
  return {
    id: 'mischung-' + m.id, name: 'Mischung: ' + m.name,
    tm_g,
    me: tm > 0 ? me / tm : 0,
    cp: tm > 0 ? cp / tm : 0,
    andfom: tm > 0 ? andf / tm : 0,
    st_zu: tm > 0 ? st / tm : 0,
    bst: tm > 0 ? bst / tm : 0,
    ca: tm > 0 ? ca / tm : 0,
    p: tm > 0 ? p / tm : 0,
    mg: tm > 0 ? mg / tm : 0,
    na: tm > 0 ? na / tm : 0,
    k: tm > 0 ? k / tm : 0,
    preis_dt_fm: (preis / gewicht) * 100,
    typ: 'KF', ist_eigen: false
  };
}

// ============================================================
//  BILANZBERECHNUNG
// ============================================================
function getSollwert() {
  // Passender Sollwert: Tiergruppe + Zunahme (erste passende Zeile)
  return state.sollwerte.find(s =>
    s.name.startsWith(state.tiergruppe) &&
    (s.name.match(/ZN\s+(\d+)\s*g/) || [])[1] == state.zunahme
  ) || state.sollwerte.find(s => s.name.startsWith(state.tiergruppe));
}

function berechneBilanz(r) {
  const sw = getSollwert();
  if (!sw) return null;
  const sum = { tm_kg:0, me:0, cp:0, andfom:0, andfom_gf:0, st_zu:0, bst:0, ca:0, p:0, mg:0, na:0, k:0, cl:0, cost:0 };
  (r.komponenten || []).forEach(k => {
    let f;
    if (k.type === 'mischung') {
      const m = state.mischungen.find(m => m.id === k.mischung_id);
      f = m ? mischungToFeed(m) : null;
    } else {
      f = state.futtermittel.find(f => f.id === k.feed_id);
    }
    if (!f) return;
    const tmKg = ((k.fm_kg || 0) * f.tm_g) / 1000;
    sum.tm_kg += tmKg;
    sum.me += (f.me || 0) * tmKg;
    sum.cp += (f.cp || 0) * tmKg;
    const andf = f.andfom || 0;
    sum.andfom += andf * tmKg;
    if (f.typ === 'GF') sum.andfom_gf += andf * tmKg;
    sum.st_zu += (f.st_zu || 0) * tmKg;
    sum.bst += (f.bst || 0) * tmKg;
    sum.ca += (f.ca || 0) * tmKg;
    sum.p += (f.p || 0) * tmKg;
    sum.mg += (f.mg || 0) * tmKg;
    sum.na += (f.na || 0) * tmKg;
    sum.k += (f.k || 0) * tmKg;
    sum.cl += (f.cl || 0) * tmKg;
    sum.cost += ((f.preis_dt_fm || 0) * (k.fm_kg || 0)) / 100;
  });
  // Praxiskorrektur: CP-Soll um 0,9 % erhöhen
  let cpSoll = sw.cp_g || 0;
  if (state.praxiskorrektur) cpSoll = cpSoll * 1.009;
  return { sum, sw, cpSoll };
}

function renderBilanz() {
  const r = state.currentRation;
  const el = document.getElementById('bilanzContent');
  if (!el) return;
  const b = berechneBilanz(r);
  if (!b) { el.innerHTML = '<p style="color:var(--muted)">Keine Ration ausgewählt.</p>'; return; }
  const { sum, sw, cpSoll } = b;
  const fmt = n => (Math.round(n*100)/100).toLocaleString('de-DE');
  const pct = (ist, soll) => (soll > 0 ? ((ist - soll) / soll * 100).toFixed(1) : '–');
  const cls = (ist, soll, tol = 10) => {
    if (soll <= 0) return 'status-ok';
    const d = Math.abs((ist - soll) / soll * 100);
    return d <= tol ? 'status-ok' : d <= 20 ? 'status-warn' : 'status-bad';
  };
  const row = (label, ist, unit, soll, p, c) =>
    `<div class="bilanz-item"><span>${label}</span><span class="val ${c}">${ist} ${unit}</span><span class="soll">${soll ? 'Soll ' + soll : ''} ${p ? p + '%' : ''}</span></div>`;
  const andfPct = sum.tm_kg > 0 ? ((sum.andfom_gf / (sum.tm_kg * 1000)) * 100).toFixed(1) : '0';
  let html = `
    <p style="font-size:12px;color:var(--muted);margin:0 0 8px">${sw.name}<br/>Futterkosten: <b>${fmt(sum.cost)} €/Tag</b></p>
    <div class="section-title">Grundnährstoffe</div>
    ${row('Trockenmasse', fmt(sum.tm_kg), 'kg', fmt(sw.tm_g/1000), pct(sum.tm_kg, sw.tm_g/1000), cls(sum.tm_kg, sw.tm_g/1000))}
    ${row('Energie ME', fmt(sum.me), 'MJ', fmt(sw.me_mj), pct(sum.me, sw.me_mj), cls(sum.me, sw.me_mj))}
    ${row('Rohprotein', fmt(sum.cp), 'g', fmt(cpSoll), pct(sum.cp, cpSoll), cls(sum.cp, cpSoll))}
    ${row('aNDFom gesamt', fmt(sum.andfom), 'g', '', '', '')}
    ${row('aNDFom aus GF', andfPct, '%', sw.andf_pct + '%', '', 'status-ok')}
  `;
  if (state.bilanzMode === 'extended') {
    const dcab = ((sum.na / 23) + (sum.k / 39.1) - (sum.cl / 35.5)) / (sum.tm_kg || 1);
    html += `
      <div class="section-title">Erweitert</div>
      ${row('Stärke + Zucker', fmt(sum.st_zu), 'g', '', '', '')}
      ${row('Beständige Stärke', fmt(sum.bst), 'g', '', '', '')}
      ${row('Calcium', fmt(sum.ca), 'g', fmt(sw.ca_g), pct(sum.ca, sw.ca_g), cls(sum.ca, sw.ca_g))}
      ${row('Phosphor', fmt(sum.p), 'g', fmt(sw.p_g), pct(sum.p, sw.p_g), cls(sum.p, sw.p_g))}
      ${row('Magnesium', fmt(sum.mg), 'g', fmt(sw.mg_g), pct(sum.mg, sw.mg_g), cls(sum.mg, sw.mg_g))}
      ${row('Natrium', fmt(sum.na), 'g', fmt(sw.na_g), pct(sum.na, sw.na_g), cls(sum.na, sw.na_g))}
      ${row('Kalium', fmt(sum.k), 'g', fmt(sw.k_g), pct(sum.k, sw.k_g), cls(sum.k, sw.k_g))}
      ${row('DCAB', fmt(dcab), 'meq/kg TM', '', '', '')}
    `;
  }
  el.innerHTML = html;
}

// ============================================================
//  RATION: Buttons
// ============================================================
document.getElementById('addFeedBtn').onclick = () => {
  if (!state.currentRation) state.currentRation = { id: 'local-' + Date.now(), name: 'Neue Ration', sollwert_id: null, komponenten: [] };
  openSearchDialog(feed => {
    state.currentRation.komponenten.push({ feed_id: feed.id, fm_kg: 0 });
    renderFeeds(); renderBilanz();
  });
};
document.getElementById('addMischungToRationBtn').onclick = () => {
  if (!state.currentRation) state.currentRation = { id: 'local-' + Date.now(), name: 'Neue Ration', sollwert_id: null, komponenten: [] };
  if (!state.mischungen.length) { alert('Keine Mischungen vorhanden.'); return; }
  const names = state.mischungen.map((m, i) => `${i+1}: ${m.name}`).join('\n');
  const choice = prompt('Welche Mischung einfügen?\n' + names);
  const idx = parseInt(choice) - 1;
  if (isNaN(idx) || !state.mischungen[idx]) return;
  state.currentRation.komponenten.push({ type: 'mischung', mischung_id: state.mischungen[idx].id, fm_kg: 0 });
  renderFeeds(); renderBilanz();
};
document.getElementById('saveRationBtn').onclick = () => {
  if (!state.currentRation) { alert('Nichts zu speichern.'); return; }
  const idx = state.rationen.findIndex(r => r.id === state.currentRation.id);
  if (idx >= 0) state.rationen[idx] = state.currentRation;
  else state.rationen.unshift(state.currentRation);
  lsSet('rationen', state.rationen);
  alert('Ration gespeichert (lokal).');
};

// ============================================================
//  FUTTERMITTEL-SUCHE
// ============================================================
const searchDialog = document.getElementById('searchDialog');
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');
let searchCallback = null;

function openSearchDialog(cb) {
  searchInput.value = '';
  renderSearchResults('');
  searchCallback = cb;
  searchDialog.showModal();
  searchInput.focus();
}
searchInput.oninput = () => renderSearchResults(searchInput.value);
document.getElementById('searchCancel').onclick = () => searchDialog.close();

function renderSearchResults(q) {
  const query = q.toLowerCase().trim();
  const list = state.futtermittel.filter(f => !query || f.name.toLowerCase().includes(query) || String(f.id).includes(query)).slice(0, 80);
  searchResults.innerHTML = list.map(f => `<div class="search-item" data-id="${f.id}"><div><b>${f.id}</b> – ${f.name}</div><div class="sub">${f.typ} · TM ${f.tm_g} g/kg · ME ${f.me} MJ/kg TM · CP ${f.cp} g/kg TM</div></div>`).join('') || '<div class="search-item">Keine Treffer.</div>';
  searchResults.querySelectorAll('.search-item[data-id]').forEach(el => {
    el.onclick = () => {
      const feed = state.futtermittel.find(f => f.id === parseInt(el.dataset.id));
      if (feed && searchCallback) searchCallback(feed);
      searchDialog.close();
    };
  });
}

// ============================================================
//  FUTTERMITTEL-TAB (alle Spalten + Preis + eigene)
// ============================================================
function renderFeedTable() {
  const wrap = document.getElementById('feedTable');
  if (!wrap) return;
  const q = (document.getElementById('feedSearch')?.value || '').toLowerCase();
  const list = state.futtermittel.filter(f => !f.ist_eigen && (!q || f.name.toLowerCase().includes(q) || String(f.id).includes(q)));
  wrap.innerHTML = `<table class="data">
    <thead><tr>
      <th>Nr</th><th>Name</th><th>TM</th><th>XF</th><th>aNDFom</th><th>ADFom</th><th>CP</th><th>nXP</th><th>UDP</th><th>RNB</th><th>NEL</th><th>ME</th><th>ST+ZU</th><th>bST</th><th>CL</th><th>Ca</th><th>P</th><th>Mg</th><th>Na</th><th>K</th><th>Preis €/dt FM</th><th>Typ</th><th>Fe</th><th>Cu</th><th>Zn</th><th>Mn</th><th>Co</th><th>J</th><th>Se</th>
    </tr></thead>
    <tbody>${list.map(f => `<tr>
      <td>${f.id}</td><td>${f.name}</td><td>${f.tm_g}</td><td>${f.xf||0}</td><td>${f.andfom||0}</td><td>${f.adfom||0}</td><td>${f.cp||0}</td><td>${f.nxp||0}</td><td>${f.udp||0}</td><td>${f.rnb||0}</td><td>${f.nel||0}</td><td>${f.me||0}</td><td>${f.st_zu||0}</td><td>${f.bst||0}</td><td>${f.cl||0}</td><td>${f.ca||0}</td><td>${f.p||0}</td><td>${f.mg||0}</td><td>${f.na||0}</td><td>${f.k||0}</td>
      <td><input class="price-input" type="number" step="0.01" value="${f.preis_dt_fm||0}" data-price="${f.id}" /></td>
      <td>${f.typ}</td><td>${f.fe||0}</td><td>${f.cu||0}</td><td>${f.zn||0}</td><td>${f.mn||0}</td><td>${f.co||0}</td><td>${f.j||0}</td><td>${f.se||0}</td>
    </tr>`).join('')}</tbody></table>`;
  wrap.querySelectorAll('input[data-price]').forEach(inp => {
    inp.onchange = e => {
      const id = parseInt(e.target.dataset.price);
      const val = parseFloat(e.target.value) || 0;
      const ov = lsGet('priceOverrides', {});
      ov[id] = val;
      lsSet('priceOverrides', ov);
      const f = state.futtermittel.find(f => f.id === id);
      if (f) f.preis_dt_fm = val;
    };
  });
}
document.getElementById('feedSearch').oninput = renderFeedTable;

function renderOwnFeedTable() {
  const wrap = document.getElementById('ownFeedTable');
  if (!wrap) return;
  const list = state.futtermittel.filter(f => f.ist_eigen);
  wrap.innerHTML = `<table class="data">
    <thead><tr><th>Nr</th><th>Name</th><th>TM</th><th>aNDFom</th><th>CP</th><th>ME</th><th>Ca</th><th>P</th><th>Preis</th><th>Typ</th><th></th></tr></thead>
    <tbody>${list.map(f => `<tr>
      <td>${f.id}</td><td>${f.name}</td><td>${f.tm_g}</td><td>${f.andfom||0}</td><td>${f.cp||0}</td><td>${f.me||0}</td><td>${f.ca||0}</td><td>${f.p||0}</td><td>${f.preis_dt_fm||0}</td><td>${f.typ}</td>
      <td><button class="remove" data-del="${f.id}">×</button></td>
    </tr>`).join('')}</tbody></table>`;
  wrap.querySelectorAll('button[data-del]').forEach(btn => {
    btn.onclick = e => {
      const id = parseInt(e.target.dataset.del);
      state.futtermittel = state.futtermittel.filter(f => f.id !== id);
      lsSet('ownFeeds', state.futtermittel.filter(f => f.ist_eigen));
      renderOwnFeedTable();
    };
  });
}

// ============================================================
//  EIGENES FUTTERMITTEL
// ============================================================
const feedDialog = document.getElementById('feedDialog');
document.getElementById('newFeedBtn').onclick = () => {
  document.getElementById('feedDialogTitle').textContent = 'Neues Futtermittel';
  ['feedName','feedTm','feedAndfom','feedCp','feedNxp','feedMe','feedStzu','feedBst','feedCa','feedP','feedMg','feedNa','feedK','feedPreis'].forEach(id => (document.getElementById(id).value = ''));
  document.getElementById('feedTyp').value = 'KF';
  feedDialog.showModal();
};
document.getElementById('feedCancel').onclick = () => feedDialog.close();
document.getElementById('feedSave').onclick = () => {
  const name = document.getElementById('feedName').value.trim();
  if (!name) { alert('Name fehlt.'); return; }
  const num = id => parseFloat(document.getElementById(id).value) || 0;
  const newFeed = {
    id: Date.now(), ist_eigen: true, name,
    tm_g: num('feedTm'), andfom: num('feedAndfom'), cp: num('feedCp'), nxp: num('feedNxp'), me: num('feedMe'),
    st_zu: num('feedStzu'), bst: num('feedBst'), ca: num('feedCa'), p: num('feedP'), mg: num('feedMg'),
    na: num('feedNa'), k: num('feedK'), preis_dt_fm: num('feedPreis'), typ: document.getElementById('feedTyp').value
  };
  state.futtermittel.push(newFeed);
  lsSet('ownFeeds', state.futtermittel.filter(f => f.ist_eigen));
  feedDialog.close();
  renderFeedTable();
  renderOwnFeedTable();
};

// ============================================================
//  MISCHUNGEN
// ============================================================
function renderMischungen() {
  const wrap = document.getElementById('mischungList');
  if (!wrap) return;
  if (!state.mischungen.length) { wrap.innerHTML = '<p style="color:var(--muted)">Noch keine Mischungen.</p>'; return; }
  wrap.innerHTML = state.mischungen.map(m => {
    const agg = mischungToFeed(m);
    const info = agg ? `TM ${agg.tm_g.toFixed(0)} g/kg · ME ${agg.me.toFixed(2)} MJ/kg TM · CP ${agg.cp.toFixed(0)} g/kg TM` : 'leer';
    return `<div class="card" style="margin-bottom:10px">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
        <strong>${m.name}</strong>
        <div><button class="btn-secondary" data-edit-mischung="${m.id}">Bearbeiten</button><button class="remove" data-del-mischung="${m.id}">×</button></div>
      </div>
      <div class="sub">${(m.komponenten || []).length} Komponenten · ${info}</div>
    </div>`;
  }).join('');
  wrap.querySelectorAll('[data-edit-mischung]').forEach(btn => {
    btn.onclick = e => {
      state.currentMischung = state.mischungen.find(m => String(m.id) === String(e.target.dataset.editMischung));
      renderMischungEditor();
    };
  });
  wrap.querySelectorAll('[data-del-mischung]').forEach(btn => {
    btn.onclick = e => {
      state.mischungen = state.mischungen.filter(m => String(m.id) !== String(e.target.dataset.delMischung));
      lsSet('mischungen', state.mischungen);
      renderAll();
    };
  });
}
document.getElementById('newMischungBtn').onclick = () => {
  const name = prompt('Name der Mischung:');
  if (!name) return;
  const newM = { id: 'local-' + Date.now(), name, komponenten: [], groesse_kg: 1000 };
  state.mischungen.unshift(newM);
  state.currentMischung = newM;
  renderMischungen();
  renderMischungEditor();
};

function renderMischungEditor() {
  const card = document.getElementById('mischungEditorCard');
  const wrap = document.getElementById('mischungEditorContent');
  const m = state.currentMischung;
  if (!card || !wrap) return;
  if (!m) { card.classList.add('hidden'); return; }
  card.classList.remove('hidden');
  wrap.innerHTML = `
    <div class="form-row">
      <label>Name<input id="mischungName" value="${m.name || ''}" /></label>
      <label>Mischergröße (kg FM)<input id="mischungGroesse" type="number" value="${m.groesse_kg || 1000}" /></label>
    </div>
    <div id="mischungKomponenten"></div>
    <button class="btn-add" id="addMischungFeedBtn">+ Futtermittel zur Mischung</button>
    <button class="btn-primary" id="saveMischungBtn" style="margin-top:12px;width:100%">Mischung speichern</button>
    <div class="section-title">Live-Bilanz der Mischung</div>
    <div id="mischungBilanz"></div>
  `;
  renderMischungKomponenten();
  renderMischungBilanz();
  document.getElementById('mischungName').oninput = e => { m.name = e.target.value; };
  document.getElementById('mischungGroesse').oninput = e => { m.groesse_kg = parseFloat(e.target.value) || 1000; renderMischungBilanz(); };
  document.getElementById('addMischungFeedBtn').onclick = () => {
    openSearchDialog(feed => {
      m.komponenten = m.komponenten || [];
      m.komponenten.push({ feed_id: feed.id, fm_kg: 0 });
      renderMischungKomponenten();
      renderMischungBilanz();
    });
  };
  document.getElementById('saveMischungBtn').onclick = () => {
    const sumPct = (m.komponenten || []).reduce((a, k) => a + (k.pct || 0), 0);
    if (Math.abs(sumPct - 100) > 0.01) { alert('Mischung muss 100 % ergeben. Aktuell: ' + sumPct.toFixed(2) + ' %'); return; }
    lsSet('mischungen', state.mischungen);
    renderMischungen();
    alert('Mischung gespeichert (lokal).');
  };
}

function renderMischungKomponenten() {
  const wrap = document.getElementById('mischungKomponenten');
  const m = state.currentMischung;
  if (!wrap || !m) return;
  wrap.innerHTML = (m.komponenten || []).map((k, idx) => {
    const f = state.futtermittel.find(f => f.id === k.feed_id);
    if (!f) return '';
    const pct = k.pct || 0;
    const kg = (pct / 100) * (m.groesse_kg || 1000);
    return `<div class="feed-row" data-idx="${idx}">
      <div><div>${f.id} – ${f.name}</div><div class="sub">${f.typ} · TM ${f.tm_g} g/kg · ME ${f.me} MJ/kg TM</div></div>
      <input type="number" step="0.01" value="${pct}" data-field="pct" placeholder="%" />
      <div class="sub">${kg.toFixed(2)} kg FM</div>
      <button class="remove" data-mremove="${idx}">×</button>
    </div>`;
  }).join('');
  wrap.querySelectorAll('input[data-field="pct"]').forEach(inp => {
    inp.onchange = e => {
      const idx = parseInt(e.target.closest('.feed-row').dataset.idx);
      state.currentMischung.komponenten[idx].pct = parseFloat(e.target.value) || 0;
      renderMischungKomponenten();
      renderMischungBilanz();
    };
  });
  wrap.querySelectorAll('button[data-mremove]').forEach(btn => {
    btn.onclick = e => {
      const idx = parseInt(e.target.dataset.mremove);
      state.currentMischung.komponenten.splice(idx, 1);
      renderMischungKomponenten();
      renderMischungBilanz();
    };
  });
}

function renderMischungBilanz() {
  const wrap = document.getElementById('mischungBilanz');
  const m = state.currentMischung;
  if (!wrap || !m) return;
  const sumPct = (m.komponenten || []).reduce((a, k) => a + (k.pct || 0), 0);
  // Temporär fm_kg aus pct berechnen
  const temp = { ...m, komponenten: (m.komponenten || []).map(k => ({ ...k, fm_kg: ((k.pct || 0) / 100) * (m.groesse_kg || 1000) })) };
  const agg = mischungToFeed(temp);
  if (!agg) { wrap.innerHTML = '<p style="color:var(--muted)">Keine Komponenten.</p>'; return; }
  const fmt = n => (Math.round(n*100)/100).toLocaleString('de-DE');
  wrap.innerHTML = `
    <div class="bilanz-item"><span>Summe %</span><span class="val ${Math.abs(sumPct - 100) < 0.01 ? 'status-ok' : 'status-bad'}">${sumPct.toFixed(2)} %</span><span class="soll">Soll 100 %</span></div>
    <div class="bilanz-item"><span>Trockenmasse</span><span class="val">${fmt(agg.tm_g)} g/kg FM</span></div>
    <div class="bilanz-item"><span>ME</span><span class="val">${fmt(agg.me)} MJ/kg TM</span></div>
    <div class="bilanz-item"><span>CP</span><span class="val">${fmt(agg.cp)} g/kg TM</span></div>
    <div class="bilanz-item"><span>aNDFom</span><span class="val">${fmt(agg.andfom)} g/kg TM</span></div>
    <div class="bilanz-item"><span>Ca</span><span class="val">${fmt(agg.ca)} g/kg TM</span></div>
    <div class="bilanz-item"><span>P</span><span class="val">${fmt(agg.p)} g/kg TM</span></div>
    <div class="bilanz-item"><span>Preis</span><span class="val">${fmt(agg.preis_dt_fm)} €/dt FM</span></div>
  `;
}

// ============================================================
//  SOLLWERTE-TAB
// ============================================================
function renderSollwertTable() {
  const wrap = document.getElementById('sollwertTable');
  if (!wrap) return;
  const custom = lsGet('sollwerteCustom', {});
  wrap.innerHTML = `<table class="data">
    <thead><tr><th>ID</th><th>Name</th><th>TM g</th><th>aNDF %</th><th>CP g</th><th>ME MJ</th><th>Ca g</th><th>P g</th><th>Mg g</th><th>Na g</th><th>K g</th><th></th></tr></thead>
    <tbody>${state.sollwerte.map(s => `<tr data-sid="${s.id}">
      <td>${s.id}</td><td>${s.name}</td>
      <td><input type="number" value="${s.tm_g}" data-sw="tm_g" /></td>
      <td><input type="number" value="${s.andf_pct}" data-sw="andf_pct" /></td>
      <td><input type="number" value="${s.cp_g}" data-sw="cp_g" /></td>
      <td><input type="number" step="0.1" value="${s.me_mj}" data-sw="me_mj" /></td>
      <td><input type="number" value="${s.ca_g}" data-sw="ca_g" /></td>
      <td><input type="number" value="${s.p_g}" data-sw="p_g" /></td>
      <td><input type="number" value="${s.mg_g}" data-sw="mg_g" /></td>
      <td><input type="number" value="${s.na_g}" data-sw="na_g" /></td>
      <td><input type="number" value="${s.k_g}" data-sw="k_g" /></td>
      <td>${custom[s.id] ? `<button class="btn-secondary" data-reset="${s.id}">Zurücksetzen</button>` : ''}</td>
    </tr>`).join('')}</tbody></table>`;
  wrap.querySelectorAll('input[data-sw]').forEach(inp => {
    inp.onchange = e => {
      const sid = parseInt(e.target.closest('tr').dataset.sid);
      const field = e.target.dataset.sw;
      const val = parseFloat(e.target.value) || 0;
      const c = lsGet('sollwerteCustom', {});
      c[sid] = c[sid] || {};
      c[sid][field] = val;
      lsSet('sollwerteCustom', c);
      const s = state.sollwerte.find(x => x.id === sid);
      if (s) s[field] = val;
      renderBilanz();
    };
  });
  wrap.querySelectorAll('button[data-reset]').forEach(btn => {
    btn.onclick = e => {
      const sid = parseInt(e.target.dataset.reset);
      const c = lsGet('sollwerteCustom', {});
      delete c[sid];
      lsSet('sollwerteCustom', c);
      const orig = SOLLWERTE_ORIGINAL.find(x => x.id === sid);
      const s = state.sollwerte.find(x => x.id === sid);
      if (orig && s) Object.assign(s, orig);
      renderSollwertTable();
      renderBilanz();
    };
  });
}
document.getElementById('resetAllSollwerteBtn').onclick = () => {
  if (!confirm('Alle Sollwerte auf Ursprung zurücksetzen?')) return;
  lsSet('sollwerteCustom', {});
  state.sollwerte = extendSollwerte(SOLLWERTE_ORIGINAL);
  renderSollwertTable();
  renderBilanz();
};

// ============================================================
//  RENDER ALL
// ============================================================
function renderAll() {
  renderFeeds();
  renderBilanz();
  renderFeedTable();
  renderOwnFeedTable();
  renderMischungen();
  renderMischungEditor();
  renderSollwertTable();
}

// ============================================================
//  TABS
// ============================================================
document.querySelectorAll('nav button').forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll('nav button').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('main > section').forEach(s => s.classList.add('hidden'));
    const tab = document.getElementById('tab-' + btn.dataset.tab);
    if (tab) tab.classList.remove('hidden');
  };
});

// ============================================================
//  SERVICE WORKER
// ============================================================
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('service-worker.js').catch(() => {});
}

// ============================================================
//  START
// ============================================================
window.addEventListener('DOMContentLoaded', () => {
  // Ohne Login direkt starten
  state.loggedIn = false;
  showApp();
  initApp();
});
