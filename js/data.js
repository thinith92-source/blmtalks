// ============================================================
// BLMTalks - DATA.JS  (Updated v2)
// ============================================================

const SUBJECTS = [
  { code: "BLM 1131", name: "Legal Environment" },
  { code: "BLM 1132", name: "Principles of Management" },
  { code: "BLM 1133", name: "Statistics" },
  { code: "BLM 1134", name: "Writership and Communication" },
  { code: "BLM 1135", name: "Financial Accounting" },
  { code: "BLM 1231", name: "Microeconomics" },
  { code: "BLM 1232", name: "Workplace Psychology" },
  { code: "BLM 1233", name: "Socio Economic History in Sri Lanka" },
  { code: "BLM 1234", name: "Labour Law" },
  { code: "BLM 1235", name: "English Language" },
];

const NOTES_STRUCTURE = [
  {
    label: "Year 01 — Semester 01",
    url: "https://drive.google.com/drive/folders/1xOKAEIR1rtxixoX2rh7Z6G53cZ4zFtdH?usp=sharing",
    icon: "📂",
    desc: "BLM 1131, 1132, 1133, 1134, 1135",
  },
  {
    label: "Year 01 — Semester 02",
    url: "https://drive.google.com/drive/folders/1Kgc9HMV5EqPZ6cU8QqjUCdcCaGbolh_C?usp=sharing",
    icon: "📂",
    desc: "BLM 1231, 1232, 1233, 1234, 1235",
  },
];

const PAPERS_STRUCTURE = [
  {
    label: "Year 01 — Semester 01",
    url: "https://drive.google.com/drive/folders/1KW4X4Tf5MOPQKQhScNt9aSKySnWRq9aP?usp=sharing",
    icon: "📋",
    desc: "Past papers for Semester 01 subjects",
  },
  {
    label: "Year 01 — Semester 02",
    url: "https://drive.google.com/drive/folders/1KW4X4Tf5MOPQKQhScNt9aSKySnWRq9aP?usp=sharing",
    icon: "📋",
    desc: "Past papers for Semester 02 subjects",
  },
];

const BLOG_SUBJECTS = [
  { code: "BLM 1131", name: "Legal Environment",                    url: "https://blmtalks.blogspot.com/search/label/BLM%201131" },
  { code: "BLM 1132", name: "Principles of Management",             url: "https://blmtalks.blogspot.com/search/label/BLM%201132" },
  { code: "BLM 1133", name: "Statistics",                           url: "https://blmtalks.blogspot.com/search/label/BLM%201133" },
  { code: "BLM 1134", name: "Writership and Communication",         url: "https://blmtalks.blogspot.com/search/label/BLM%201134" },
  { code: "BLM 1135", name: "Financial Accounting",                 url: "https://blmtalks.blogspot.com/search/label/BLM%201135" },
  { code: "BLM 1231", name: "Microeconomics",                       url: "https://blmtalks.blogspot.com/search/label/BLM%201231" },
  { code: "BLM 1232", name: "Workplace Psychology",                 url: "https://blmtalks.blogspot.com/search/label/BLM%201232" },
  { code: "BLM 1233", name: "Socio Economic History in Sri Lanka",  url: "https://blmtalks.blogspot.com/search/label/BLM%201233" },
  { code: "BLM 1234", name: "Labour Law",                           url: "https://blmtalks.blogspot.com/search/label/BLM%201234" },
  { code: "BLM 1235", name: "English Language",                     url: "https://blmtalks.blogspot.com/search/label/BLM%201235" },
];

const VIDEOS = [
  { code:"BLM 1235", title:"BLM 1235 — English Language",                        desc:"Full playlist for English Language",                url:"https://www.youtube.com/watch?v=mSxlHBfNVCI&list=PLKaUKwqTJkeBXKE1g6a4I-9oHHFtKmUMK", icon:"🇬🇧" },
  { code:"BLM 1234", title:"BLM 1234 — Labour Law",                              desc:"Full playlist for Labour Law",                     url:"https://www.youtube.com/watch?v=6Cb9a67a44k&list=PLKaUKwqTJkeBw8hN9Mw-p47tfrot29yq_", icon:"⚖️" },
  { code:"BLM 1233", title:"BLM 1233 — Socio-Economic History in Sri Lanka",     desc:"Full playlist for Socio-Economic History",         url:"https://www.youtube.com/watch?v=JC4oqko-26E&list=PLKaUKwqTJkeAdFg3dvUMiX2kzWlwhOtJW",  icon:"🏛️" },
  { code:"BLM 1231", title:"BLM 1231 — Microeconomics",                          desc:"Full playlist for Microeconomics",                  url:"https://www.youtube.com/watch?v=ZS7WWrpQmcQ&list=PLKaUKwqTJkeCTp5buDkeHqMdga9QpH1f8",  icon:"📊" },
  { code:"BLM 1232", title:"BLM 1232 — Workplace Psychology",                    desc:"Full playlist for Workplace Psychology",            url:"https://www.youtube.com/watch?v=woPjSMkDzOI&list=PLKaUKwqTJkeCSM2PDUIgATF1_QW85Iq45",  icon:"🧠" },
  { code:"BLM 1135", title:"BLM 1135 — Financial Accounting",                    desc:"Full playlist for Financial Accounting",           url:"https://www.youtube.com/watch?v=zBJAPDlOt2s&list=PLKaUKwqTJkeBL4qWLzJrUpCDfh7gzRev-",  icon:"💰" },
  { code:"BLM 1133", title:"BLM 1133 — Statistics",                              desc:"Full playlist for Statistics",                     url:"https://www.youtube.com/watch?v=uOKfr5-C5bY&list=PLKaUKwqTJkeB0vTKzMrS5t47WmVjjCI9H",  icon:"📈" },
  { code:"BLM 1134", title:"BLM 1134 — Writership and Communication",            desc:"Full playlist for Writership and Communication",   url:"https://www.youtube.com/watch?v=xola0a61b7k&list=PLKaUKwqTJkeB6h3O1uuIAH3htpCy-9UYc",  icon:"✍️" },
  { code:"BLM 1131", title:"BLM 1131 — Legal Environment",                       desc:"Full playlist for Legal Environment",              url:"https://www.youtube.com/watch?v=XxhZ1uAkh4k&list=PLKaUKwqTJkeDCV2TKskpf_O6hrB-u5Sxi",  icon:"📜" },
  { code:"BLM 1132", title:"BLM 1132 — Principles of Management",                desc:"Full playlist for Principles of Management",       url:"https://www.youtube.com/watch?v=h0cKMIc-TvE&list=PLKaUKwqTJkeBJvfDQLA3jTQZi8otEnjdD",  icon:"💼" },
  { code:"SPECIAL",  title:"BLM 2025 — අපේ මතක",                                desc:"Special memories playlist 2025",                  url:"https://www.youtube.com/watch?v=_YG4i3ktT54&list=PLKaUKwqTJkeBXG9roj1Ap8Vjs6m6Qr_Vb",   icon:"🎬" },
  { code:"SPECIAL",  title:"Q & A — ප්‍රශ්න විචාරාත්මක Podcast සටහන්",         desc:"Q&A Podcast discussion series",                   url:"https://www.youtube.com/watch?v=dXrhpQys6Zc&list=PLKaUKwqTJkeDY0_soMnrs9VKa7mhj-PEs",   icon:"🎙️" },
  { code:"ALL",      title:"ALL — BLM Short Videos",                              desc:"All short videos collection",                     url:"https://www.youtube.com/watch?v=veTMfz1A64c&list=PLKaUKwqTJkeAQKs58qz1eXBSHJXXd9Ffz",   icon:"▶️" },
];
