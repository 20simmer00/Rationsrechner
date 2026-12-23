// ============================================================
//  RATIONSRECHNER RINDERMAST – app.js (Vollversion)
//  Enthält: Rationen, Mischungen (editierbar + in Ration),
//           Futterplan (Mastabschnitte), CSV-Loader, Supabase
// ============================================================

const SUPABASE_URL = 'https://dczqgdimcqyyiooudbga.supabase.co/';
const SUPABASE_KEY = 'sb_publishable_CkUUQ3Rgd4fpEnFCIcYtKA_bH_fXOuT';
const sb = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// ============================================================
//  SOLLWERTE (alle 71 Zeilen – fest eingebaut)
// ============================================================
const SOLLWERTE_BASE = [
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
  sollwerte: SOLLWERTE_BASE,
  futtermittel: [],
  mischungen: [],
  rationen: [],
  currentRation: null,
  currentMischung: null,
  futterplan: [],
  currentFutterplan: null
};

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
//  DOM / LOGIN (unverändert)
// ============================================================
const loginView = document.getElementById('loginView');
const appView = document.getElementById('appView');
let authMode = 'login';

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
  if (!email || !password) { errEl.textContent = 'Bitte E-Mail und Passwort eingeben.'; return; }
  let res;
  try {
    if (authMode === 'login') res = await sb.auth.signInWithPassword({ email, password });
    else res = await sb.auth.signUp({ email, password });
  } catch (e) { errEl.textContent = 'Netzwerkfehler: ' + e.message; return; }
  if (res.error) { errEl.textContent = res.error.message; return; }
  if (authMode === 'signup' && res.data.user && !res.data.session) { errEl.textContent = 'Bitte bestätige deine E-Mail-Adresse.'; return; }
  state.user = res.data.user;
  await initApp();
};

document.getElementById('logoutBtn').onclick = async () => { await sb.auth.signOut(); location.reload(); };

sb.auth.onAuthStateChange(async (event, session) => {
  if (session) { state.user = session.user; await initApp(); }
  else { loginView.classList.remove('hidden'); appView.classList.add('hidden'); }
});

// ============================================================
//  INIT
// ============================================================
async function initApp() {
  loginView.classList.add('hidden');
  appView.classList.remove('hidden');

  let csvFeeds = [];
  try {
    csvFeeds = await loadCSVFeeds();
    console.log('CSV geladen:', csvFeeds.length, 'Futtermittel');
  } catch (e) { console.error('CSV-Fehler:', e); }

  const eigene = EIGENE_FEEDS.map(f => ({ ...f, andfom: f.an, st_zu: f.st, preis_dt_fm: f.preis_dt_fm || 0, ist_eigen: false }));

  let ownFeeds = [];
  try { const { data } = await sb.from('futtermittel').select('*').eq('ist_eigen', true); ownFeeds = data || []; } catch (e) {}
  if (!ownFeeds.length) { try { ownFeeds = JSON.parse(localStorage.getItem('ownFeeds') || '[]'); } catch (e) {} }

  state.futtermittel = [...csvFeeds, ...eigene, ...ownFeeds];

  let rationen = [], mischungen = [], futterplan = [];
  try { const { data } = await sb.from('rationen').select('*').order('updated_at', { ascending: false }); rationen = data || []; } catch (e) {}
  try { const { data } = await sb.from('mischungen').select('*'); mischungen = data || []; } catch (e) {}
  try { const { data } = await sb.from('futterplan').select('*'); futterplan = data || []; } catch (e) {}

  if (!rationen.length) { try { rationen = JSON.parse(localStorage.getItem('rationen') || '[]'); } catch (e) {} }
  if (!mischungen.length) { try { mischungen = JSON.parse(localStorage.getItem('mischungen') || '[]'); } catch (e) {} }
  if (!futterplan.length) { try { futterplan = JSON.parse(localStorage.getItem('futterplan') || '[]'); } catch (e) {} }

  state.rationen = rationen;
  state.mischungen = mischungen;
  state.futterplan = futterplan;
  state.currentRation = rationen[0] || null;
  state.currentMischung = mischungen[0] || null;
  state.currentFutterplan = futterplan[0] || null;

  renderAll();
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
  renderMischungEditor();
  renderSollwertTable();
  renderFutterplan();
}

// ============================================================
//  RATION (wie vorher)
// ============================================================
function renderRationSelect() {
  const sel = document.getElementById('rationSelect');
  if (!sel) return;
  sel.innerHTML = state.rationen.map(r => `<option value="${r.id}">${r.name}</option>`).join('') || '<option value="">– keine –</option>';
  if (state.currentRation) sel.value = state.currentRation.id;
  sel.onchange = () => { state.currentRation = state.rationen.find(r => r.id === sel.value) || null; renderAll(); };
}

function renderSollwertSelect() {
  const sel = document.getElementById('sollwertSelect');
  if (!sel) return;
  sel.innerHTML = state.sollwerte.map(s => `<option value="${s.id}">${s.name}</option>`).join('');
  if (state.currentRation?.sollwert_id) sel.value = state.currentRation.sollwert_id;
  sel.onchange = () => { if (state.currentRation) { state.currentRation.sollwert_id = parseInt(sel.value); renderBilanz(); } };
}

function renderFeeds() {
  const list = document.getElementById('feedList');
  if (!list) return;
  const r = state.currentRation;
  if (!r) { list.innerHTML = '<p style="color:var(--muted)">Keine Ration ausgewählt.</p>'; return; }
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
    btn.onclick = e => { const idx = parseInt(e.target.dataset.remove); state.currentRation.komponenten.splice(idx, 1); renderFeeds(); renderBilanz(); };
  });
}

function mischungToFeed(m) {
  // Aggregiert alle Komponenten einer Mischung zu einem einzigen Futtermittel-Objekt (pro kg FM)
  const komp = m.komponenten || [];
  let tm_sum = 0, me_sum = 0, cp_sum = 0, andf_sum = 0, st_sum = 0, bst_sum = 0, ca_sum = 0, p_sum = 0, mg_sum = 0, na_sum = 0, k_sum = 0, preis_sum = 0;
  let gewicht = 0;
  komp.forEach(k => {
    const f = state.futtermittel.find(x => x.id === k.feed_id);
    if (!f) return;
    const fm = k.fm_kg || 0;
    gewicht += fm;
    tm_sum += fm * f.tm_g / 1000;
    me_sum += fm * (f.me || 0) * f.tm_g / 1000;
    cp_sum += fm * (f.cp || 0) * f.tm_g / 1000;
    andf_sum += fm * (f.andfom || 0) * f.tm_g / 1000;
    st_sum += fm * (f.st_zu || 0) * f.tm_g / 1000;
    bst_sum += fm * (f.bst || 0) * f.tm_g / 1000;
    ca_sum += fm * (f.ca || 0) * f.tm_g / 1000;
    p_sum += fm * (f.p || 0) * f.tm_g / 1000;
    mg_sum += fm * (f.mg || 0) * f.tm_g / 1000;
    na_sum += fm * (f.na || 0) * f.tm_g / 1000;
    k_sum += fm * (f.k || 0) * f.tm_g / 1000;
    preis_sum += fm * (f.preis_dt_fm || 0) / 100;
  });
  if (gewicht === 0) return null;
  const tm_g = (tm_sum / gewicht) * 1000;
  const me = tm_sum > 0 ? me_sum / tm_sum : 0;
  const cp = tm_sum > 0 ? cp_sum / tm_sum : 0;
  const andfom = tm_sum > 0 ? andf_sum / tm_sum : 0;
  const st_zu = tm_sum > 0 ? st_sum / tm_sum : 0;
  const bst = tm_sum > 0 ? bst_sum / tm_sum : 0;
  const ca = tm_sum > 0 ? ca_sum / tm_sum : 0;
  const p = tm_sum > 0 ? p_sum / tm_sum : 0;
  const mg = tm_sum > 0 ? mg_sum / tm_sum : 0;
  const na = tm_sum > 0 ? na_sum / tm_sum : 0;
  const k = tm_sum > 0 ? k_sum / tm_sum : 0;
  const preis_dt_fm = (preis_sum / gewicht) * 100;
  return {
    id: 'mischung-' + m.id,
    name: 'Mischung: ' + m.name,
    tm_g, me, cp, andfom, st_zu, bst, ca, p, mg, na, k,
    preis_dt_fm, typ: 'KF', ist_eigen: false
  };
}

function berechneBilanz(r) {
  const sw = state.sollwerte.find(s => s.id === r.sollwert_id) || state.sollwerte[0];
  if (!sw) return null;
  const sum = { tm_kg:0, me:0, cp:0, andfom:0, andfom_gf:0, st_zu:0, bst:0, ca:0, p:0, mg:0, na:0, k:0, cost:0 };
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
    sum.cost += ((f.preis_dt_fm || 0) * (k.fm_kg || 0)) / 100;
  });
  return { sum, sw };
}

function renderBilanz() {
  const r = state.currentRation;
  const el = document.getElementById('bilanzContent');
  if (!el) return;
  if (!r) { el.innerHTML = '<p style="color:var(--muted)">Keine Ration ausgewählt.</p>'; return; }
  const b = berechneBilanz(r);
  if (!b) { el.innerHTML = '<p style="color:var(--muted)">Sollwert fehlt.</p>'; return; }
  const { sum, sw } = b;
  const fmt = n => n.toLocaleString('de-DE', { maximumFractionDigits: 2 });
  const pct = (ist, soll) => (soll > 0 ? ((ist - soll) / soll * 100).toFixed(1) : '–');
  const cls = (ist, soll, tol = 10) => {
    if (soll <= 0) return 'status-ok';
    const d = Math.abs(((ist - soll) / soll) * 100);
    return d <= tol ? 'status-ok' : d <= 20 ? 'status-warn' : 'status-bad';
  };
  const row = (label, ist, unit, soll, p, c) =>
    `<div class="bilanz-item"><span>${label}</span><span class="val ${c}">${ist} ${unit}</span><span class="soll">${soll ? 'Soll ' + soll : ''} ${p ? p + '%' : ''}</span></div>`;
  const andfPct = sum.tm_kg > 0 ? ((sum.andfom_gf / (sum.tm_kg * 1000)) * 100).toFixed(1) : '0';
  el.innerHTML = `
    <p style="font-size:12px;color:var(--muted);margin:0 0 8px">${sw.name}<br/>Futterkosten: <b>${fmt(sum.cost)} €/Tag</b></p>
    <div class="section-title">Grundnährstoffe</div>
    ${row('Trockenmasse', fmt(sum.tm_kg), 'kg', fmt(sw.tm_g/1000), pct(sum.tm_kg, sw.tm_g/1000), cls(sum.tm_kg, sw.tm_g/1000))}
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
//  MISCHUNGEN (bearbeiten + in Ration)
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
        <div>
          <button class="btn-secondary" data-edit-mischung="${m.id}">Bearbeiten</button>
          <button class="remove" data-del-mischung="${m.id}">×</button>
        </div>
      </div>
      <div class="sub">${(m.komponenten || []).length} Komponenten · ${info}</div>
    </div>`;
  }).join('');
  wrap.querySelectorAll('[data-edit-mischung]').forEach(btn => {
    btn.onclick = e => {
      const id = e.target.dataset.editMischung;
      state.currentMischung = state.mischungen.find(m => String(m.id) === String(id));
      renderMischungEditor();
      document.getElementById('mischungEditorCard')?.scrollIntoView({ behavior: 'smooth' });
    };
  });
  wrap.querySelectorAll('[data-del-mischung]').forEach(btn => {
    btn.onclick = async e => {
      const id = e.target.dataset.delMischung;
      if (!confirm('Mischung löschen?')) return;
      state.mischungen = state.mischungen.filter(m => String(m.id) !== String(id));
      try { await sb.from('mischungen').delete().eq('id', id); } catch (e) {}
      localStorage.setItem('mischungen', JSON.stringify(state.mischungen));
      renderAll();
    };
  });
}

function renderMischungEditor() {
  const card = document.getElementById('mischungEditorCard');
  const wrap = document.getElementById('mischungEditorContent');
  if (!card || !wrap) return;
  const m = state.currentMischung;
  if (!m) { card.classList.add('hidden'); return; }
  card.classList.remove('hidden');
  wrap.innerHTML = `
    <div class="form-row">
      <label>Name der Mischung<input id="mischungName" value="${m.name || ''}" /></label>
    </div>
    <div id="mischungKomponenten"></div>
    <button class="btn-add" id="addMischungFeedBtn">+ Futtermittel zur Mischung</button>
    <button class="btn-primary" id="saveMischungBtn" style="margin-top:12px;width:100%">Mischung speichern</button>
    <div class="section-title">Aggregierte Nährwerte</div>
    <div id="mischungBilanz"></div>
  `;
  renderMischungKomponenten();
  renderMischungBilanz();
  document.getElementById('mischungName').oninput = e => { m.name = e.target.value; };
  document.getElementById('addMischungFeedBtn').onclick = () => {
    openSearchDialog(feed => {
      m.komponenten = m.komponenten || [];
      m.komponenten.push({ feed_id: feed.id, fm_kg: 0 });
      renderMischungKomponenten();
      renderMischungBilanz();
    });
  };
  document.getElementById('saveMischungBtn').onclick = async () => {
    m.updated_at = new Date().toISOString();
    try {
      const { data, error } = await sb.from('mischungen').upsert(m).select().single();
      if (!error && data) m.id = data.id;
    } catch (e) {}
    localStorage.setItem('mischungen', JSON.stringify(state.mischungen));
    renderAll();
    alert('Mischung gespeichert.');
  };
}

function renderMischungKomponenten() {
  const wrap = document.getElementById('mischungKomponenten');
  const m = state.currentMischung;
  if (!wrap || !m) return;
  wrap.innerHTML = (m.komponenten || []).map((k, idx) => {
    const f = state.futtermittel.find(f => f.id === k.feed_id);
    if (!f) return '';
    const tmKg = ((k.fm_kg || 0) * f.tm_g) / 1000;
    return `<div class="feed-row" data-idx="${idx}">
      <div><div>${f.id} – ${f.name}</div><div class="sub">${f.typ} · TM ${f.tm_g} g/kg · ME ${f.me} MJ/kg TM</div></div>
      <input type="number" step="0.01" value="${k.fm_kg || 0}" data-field="mfm_kg" />
      <div class="sub">${tmKg.toFixed(2)} kg TM</div>
      <button class="remove" data-mremove="${idx}">×</button>
    </div>`;
  }).join('');
  wrap.querySelectorAll('input[data-field="mfm_kg"]').forEach(inp => {
    inp.onchange = e => {
      const idx = parseInt(e.target.closest('.feed-row').dataset.idx);
      state.currentMischung.komponenten[idx].fm_kg = parseFloat(e.target.value) || 0;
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
  const agg = mischungToFeed(m);
  if (!agg) { wrap.innerHTML = '<p style="color:var(--muted)">Keine Komponenten.</p>'; return; }
  const fmt = n => n.toLocaleString('de-DE', { maximumFractionDigits: 2 });
  wrap.innerHTML = `
    <div class="bilanz-item"><span>Trockenmasse</span><span class="val">${fmt(agg.tm_g)} g/kg FM</span></div>
    <div class="bilanz-item"><span>ME</span><span class="val">${fmt(agg.me)} MJ/kg TM</span></div>
    <div class="bilanz-item"><span>CP</span><span class="val">${fmt(agg.cp)} g/kg TM</span></div>
    <div class="bilanz-item"><span>aNDFom</span><span class="val">${fmt(agg.andfom)} g/kg TM</span></div>
    <div class="bilanz-item"><span>Ca</span><span class="val">${fmt(agg.ca)} g/kg TM</span></div>
    <div class="bilanz-item"><span>P</span><span class="val">${fmt(agg.p)} g/kg TM</span></div>
    <div class="bilanz-item"><span>Preis</span><span class="val">${fmt(agg.preis_dt_fm)} €/dt FM</span></div>
  `;
}

document.getElementById('newMischungBtn').onclick = async () => {
  const name = prompt('Name der Mischung:');
  if (!name) return;
  const newM = { id: 'local-' + Date.now(), user_id: state.user?.id, name, komponenten: [] };
  state.mischungen.unshift(newM);
  state.currentMischung = newM;
  renderMischungen();
  renderMischungEditor();
};

// ============================================================
//  FUTTERMITTEL-SUCHE (Dialog)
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

document.getElementById('addFeedBtn').onclick = () => {
  if (!state.currentRation) { alert('Bitte zuerst eine Ration erstellen.'); return; }
  openSearchDialog(feed => {
    state.currentRation.komponenten.push({ feed_id: feed.id, fm_kg: 0 });
    renderFeeds(); renderBilanz();
  });
};
// Mischung in Ration einfügen
const addMischungBtn = document.getElementById('addMischungToRationBtn');
if (addMischungBtn) {
  addMischungBtn.onclick = () => {
    if (!state.currentRation) { alert('Bitte zuerst eine Ration erstellen.'); return; }
    if (!state.mischungen.length) { alert('Keine Mischungen vorhanden.'); return; }
    const names = state.mischungen.map((m, i) => `${i+1}: ${m.name}`).join('\n');
    const choice = prompt('Welche Mischung einfügen?\n' + names);
    const idx = parseInt(choice) - 1;
    if (isNaN(idx) || !state.mischungen[idx]) return;
    state.currentRation.komponenten.push({ type: 'mischung', mischung_id: state.mischungen[idx].id, fm_kg: 0 });
    renderFeeds(); renderBilanz();
  };
}

searchInput.oninput = () => renderSearchResults(searchInput.value);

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
document.getElementById('searchCancel').onclick = () => searchDialog.close();

// ============================================================
//  FUTTERMITTEL-TAB (wie vorher)
// ============================================================
function renderFeedTable() {
  const wrap = document.getElementById('feedTable');
  if (!wrap) return;
  const q = (document.getElementById('feedSearch')?.value || '').toLowerCase();
  const list = state.futtermittel.filter(f => !q || f.name.toLowerCase().includes(q) || String(f.id).includes(q));
  wrap.innerHTML = list.map(f => {
    const eig = f.ist_eigen ? ' <span style="color:var(--accent)">(eigen)</span>' : '';
    return `<div class="feed-row"><div><div>${f.id} – ${f.name}${eig}</div><div class="sub">${f.typ} · TM ${f.tm_g} g/kg · ME ${f.me} MJ/kg TM · CP ${f.cp} g/kg TM</div></div><div class="sub"></div><div class="sub"></div><div>${f.ist_eigen ? `<button class="remove" data-del="${f.id}" title="Löschen">×</button>` : ''}</div></div>`;
  }).join('');
  wrap.querySelectorAll('button[data-del]').forEach(btn => {
    btn.onclick = async e => {
      const id = parseInt(e.target.dataset.del);
      if (!confirm('Futtermittel wirklich löschen?')) return;
      await sb.from('futtermittel').delete().eq('id', id);
      localStorage.setItem('ownFeeds', JSON.stringify(state.futtermittel.filter(f => f.ist_eigen)));
      await initApp();
    };
  });
}
const feedSearchEl = document.getElementById('feedSearch');
if (feedSearchEl) feedSearchEl.oninput = () => renderFeedTable();

// ============================================================
//  EIGENES FUTTERMITTEL (wie vorher)
// ============================================================
const feedDialog = document.getElementById('feedDialog');
document.getElementById('newFeedBtn').onclick = () => {
  document.getElementById('feedDialogTitle').textContent = 'Neues Futtermittel';
  ['feedName','feedTm','feedAndfom','feedCp','feedNxp','feedMe','feedStzu','feedBst','feedCa','feedP','feedMg','feedNa','feedK','feedPreis'].forEach(id => (document.getElementById(id).value = ''));
  document.getElementById('feedTyp').value = 'KF';
  feedDialog.showModal();
};
document.getElementById('feedCancel').onclick = () => feedDialog.close();
document.getElementById('feedSave').onclick = async () => {
  const name = document.getElementById('feedName').value.trim();
  if (!name) { alert('Name fehlt.'); return; }
  const num = id => parseFloat(document.getElementById(id).value) || 0;
  const newFeed = {
    id: Date.now(), user_id: state.user.id, ist_eigen: true, name,
    tm_g: num('feedTm'), andfom: num('feedAndfom'), cp: num('feedCp'), nxp: num('feedNxp'), me: num('feedMe'),
    st_zu: num('feedStzu'), bst: num('feedBst'), ca: num('feedCa'), p: num('feedP'), mg: num('feedMg'),
    na: num('feedNa'), k: num('feedK'), preis_dt_fm: num('feedPreis'), typ: document.getElementById('feedTyp').value
  };
  state.futtermittel.push(newFeed);
  try { await sb.from('futtermittel').upsert(newFeed); } catch (e) {}
  feedDialog.close();
  renderAll();
};

// ============================================================
//  FUTTERPLAN (Mastabschnitte, automatischer Futterplan)
// ============================================================
function renderFutterplan() {
  const wrap = document.getElementById('futterplanContent');
  if (!wrap) return;
  const fp = state.currentFutterplan;
  if (!fp) { wrap.innerHTML = '<p style="color:var(--muted)">Kein Futterplan ausgewählt.</p>'; return; }
  // Abschnitte: Liste von {start_kg, end_kg, tage, ration_id}
  const abschnitte = fp.abschnitte || [];
  wrap.innerHTML = abschnitte.map((a, idx) => {
    const r = state.rationen.find(r => r.id === a.ration_id);
    return `<div class="feed-row" data-idx="${idx}">
      <div>
        <div><b>${a.start_kg} – ${a.end_kg} kg</b> · ${a.tage} Tage</div>
        <div class="sub">Ration: ${r ? r.name : '– keine –'}</div>
      </div>
      <div><input type="number" step="1" value="${a.tage}" data-fp-tage="${idx}" /></div>
      <div><select data-fp-ration="${idx}">${state.rationen.map(r => `<option value="${r.id}" ${r.id === a.ration_id ? 'selected' : ''}>${r.name}</option>`).join('')}</select></div>
      <div><button class="remove" data-fp-remove="${idx}">×</button></div>
    </div>`;
  }).join('');
  wrap.querySelectorAll('input[data-fp-tage]').forEach(inp => {
    inp.onchange = e => {
      const idx = parseInt(e.target.dataset.fpTage);
      fp.abschnitte[idx].tage = parseInt(e.target.value) || 0;
    };
  });
  wrap.querySelectorAll('select[data-fp-ration]').forEach(sel => {
    sel.onchange = e => {
      const idx = parseInt(e.target.dataset.fpRation);
      fp.abschnitte[idx].ration_id = e.target.value;
      renderFutterplanSummary();
    };
  });
  wrap.querySelectorAll('button[data-fp-remove]').forEach(btn => {
    btn.onclick = e => {
      const idx = parseInt(e.target.dataset.fpRemove);
      fp.abschnitte.splice(idx, 1);
      renderFutterplan();
      renderFutterplanSummary();
    };
  });
  renderFutterplanSummary();
}

function renderFutterplanSummary() {
  const wrap = document.getElementById('futterplanSummary');
  if (!wrap) return;
  const fp = state.currentFutterplan;
  if (!fp) { wrap.innerHTML = ''; return; }
  // Gesamtverbrauch pro Futtermittel aggregieren
  const gesamt = {};
  let kosten = 0, tageGesamt = 0;
  (fp.abschnitte || []).forEach(a => {
    const r = state.rationen.find(r => r.id === a.ration_id);
    if (!r) return;
    tageGesamt += a.tage || 0;
    (r.komponenten || []).forEach(k => {
      let f;
      if (k.type === 'mischung') {
        const m = state.mischungen.find(m => m.id === k.mischung_id);
        f = m ? mischungToFeed(m) : null;
      } else {
        f = state.futtermittel.find(f => f.id === k.feed_id);
      }
      if (!f) return;
      const key = f.id + '|' + f.name;
      gesamt[key] = gesamt[key] || { name: f.name, fm_kg: 0, tm_kg: 0, preis: 0 };
      const fm = (k.fm_kg || 0) * (a.tage || 0);
      gesamt[key].fm_kg += fm;
      gesamt[key].tm_kg += fm * f.tm_g / 1000;
      gesamt[key].preis += fm * (f.preis_dt_fm || 0) / 100;
      kosten += fm * (f.preis_dt_fm || 0) / 100;
    });
  });
  const fmt = n => n.toLocaleString('de-DE', { maximumFractionDigits: 2 });
  const zeilen = Object.values(gesamt).map(g => `<div class="bilanz-item"><span>${g.name}</span><span class="val">${fmt(g.fm_kg)} kg FM · ${fmt(g.tm_kg)} kg TM</span><span class="soll">${fmt(g.preis)} €</span></div>`).join('');
  wrap.innerHTML = `
    <div class="section-title">Gesamtverbrauch pro Tier (${tageGesamt} Tage)</div>
    ${zeilen || '<p style="color:var(--muted)">Keine Rationen zugeordnet.</p>'}
    <div class="bilanz-item" style="margin-top:8px;border-top:1px solid var(--border);padding-top:8px"><span><b>Gesamtkosten</b></span><span class="val"><b>${fmt(kosten)} €</b></span><span></span></div>
  `;
}

document.getElementById('newFutterplanBtn').onclick = async () => {
  const name = prompt('Name des Futterplans:');
  if (!name) return;
  const newFp = {
    id: 'local-' + Date.now(),
    user_id: state.user?.id,
    name,
    abschnitte: [
      { start_kg: 200, end_kg: 300, tage: 30, ration_id: state.rationen[0]?.id || null },
      { start_kg: 300, end_kg: 400, tage: 40, ration_id: state.rationen[0]?.id || null },
      { start_kg: 400, end_kg: 500, tage: 50, ration_id: state.rationen[0]?.id || null },
      { start_kg: 500, end_kg: 600, tage: 50, ration_id: state.rationen[0]?.id || null },
    ]
  };
  state.futterplan.unshift(newFp);
  state.currentFutterplan = newFp;
  renderFutterplan();
};

document.getElementById('addAbschnittBtn').onclick = () => {
  const fp = state.currentFutterplan;
  if (!fp) { alert('Bitte zuerst einen Futterplan anlegen.'); return; }
  fp.abschnitte = fp.abschnitte || [];
  fp.abschnitte.push({ start_kg: 0, end_kg: 0, tage: 30, ration_id: state.rationen[0]?.id || null });
  renderFutterplan();
};

// ============================================================
//  TABS (mit Futterplan-Tab)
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
