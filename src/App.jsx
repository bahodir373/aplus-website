import { useState, useEffect, useRef } from "react";

/* ─────────────────────────────────────────────
   RESPONSIVE HOOK
───────────────────────────────────────────── */
function useBreakpoint() {
  const [w, setW] = useState(typeof window !== "undefined" ? window.innerWidth : 1200);
  useEffect(() => {
    const fn = () => setW(window.innerWidth);
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);
  return { isMobile: w < 640, isTablet: w >= 640 && w < 1024, isDesktop: w >= 1024, w };
}

/* ─────────────────────────────────────────────
   CONSTANTS
───────────────────────────────────────────── */
const ADMIN_PASSWORD = "aplus_admin";

const DEFAULT_RESULTS = [
  { name: "Aziz Nazarov",        cat: "IELTS", listening: 8.0, reading: 8.5, writing: 6.5, speaking: 8.0, overall: 8.0 },
  { name: "Dilorom Hasanova",    cat: "IELTS", listening: 7.5, reading: 8.0, writing: 7.0, speaking: 7.5, overall: 7.5 },
  { name: "Sherzod Qodirov",     cat: "IELTS", listening: 9.0, reading: 8.5, writing: 7.5, speaking: 8.5, overall: 8.5 },
  { name: "Kamola Ergasheva",    cat: "IELTS", listening: 7.0, reading: 7.5, writing: 6.5, speaking: 7.0, overall: 7.0 },
  { name: "Ulugbek Mirzayev",    cat: "IELTS", listening: 8.5, reading: 9.0, writing: 8.0, speaking: 8.5, overall: 8.5 },
  { name: "Sarvinoz Yuldasheva", cat: "IELTS", listening: 6.5, reading: 7.0, writing: 6.0, speaking: 7.0, overall: 6.5 },
  { name: "Jasur Abdullayev",    cat: "IELTS", listening: 8.0, reading: 7.5, writing: 7.0, speaking: 8.0, overall: 7.5 },
  { name: "Malika Tosheva",      cat: "IELTS", listening: 7.5, reading: 8.0, writing: 6.5, speaking: 7.5, overall: 7.5 },
  { name: "Bobur Xolmatov",      cat: "SAT",   math: 720, ebrw: 680, overall: 1400 },
  { name: "Nilufar Saidova",     cat: "SAT",   math: 700, ebrw: 660, overall: 1360 },
  { name: "Doniyor Ergashev",    cat: "SAT",   math: 750, ebrw: 690, overall: 1440 },
  { name: "Zulfiya Nazarova",    cat: "SAT",   math: 680, ebrw: 640, overall: 1320 },
  { name: "Asilbek Yusupov",     cat: "CEFR",  level: "C1", grade: "A" },
  { name: "Munira Karimova",     cat: "CEFR",  level: "B2", grade: "B" },
  { name: "Sanjar Tillayev",     cat: "CEFR",  level: "C1", grade: "B" },
  { name: "Dilnoza Xasanova",    cat: "CEFR",  level: "C2", grade: "A" },
];

const TEACHERS = [
  { initials:"SHM", photo:"/teachers/Shokhrukhmirzo_Jumaniyozov.jpg", name:"Shokhrukhmirzo Jumaniyozov", subject:"IELTS instructor",    score:9.0,        cert:"IELTS", years:"9+", students:"1000+", bio:"Ranked 1st in Khorezm to achieve an IELTS score of 9.0, which only deepened my confidence. I consider every student's success my personal responsibility and give attention to every aspect of their learning.", tag:"IELTS 9.0" },
  { initials:"IA",  photo:"/teachers/Izzat_Abdullaev.jpg",             name:"Izzat Abdullaev",            subject:"IELTS instructor",    score:8.5,        cert:"IELTS", years:"5+", students:"500+",  bio:"Ranked 1st in Khorezm to achieve an IELTS writing score of 8.5 three times. I consider every student's success my personal responsibility and give attention to every aspect of their learning.", tag:"IELTS 8.5" },
  { initials:"DD",  photo:"/teachers/Davlatov_Davlatyor.jpg",           name:"Davlatov Davlatyor",         subject:"IELTS instructor",    score:8.5,        cert:"IELTS", years:"3+", students:"300+",  bio:"Passionate about helping students reach their potential. I focus on each individual's weak areas to ensure maximum improvement in minimum time.", tag:"IELTS 8.5" },
  { initials:"HA",  photo:"/teachers/Hojimurod_Abdullaev.jpg",          name:"Hojimurod Abdullaev",        subject:"IELTS instructor",    score:8.5,        cert:"IELTS", years:"3+", students:"300+",  bio:"I believe consistency and targeted practice are the keys to IELTS success. Every lesson is designed to move students closer to their target band.", tag:"IELTS 8.5" },
  { initials:"RM",  photo:"/teachers/Ruzmetov_Mardonbek.jpg",           name:"Ruzmetov Mardonbek",         subject:"CEFR instructor",     score:8.0,        cert:"IELTS", years:"4+", students:"300+",  bio:"Dedicated to building solid English foundations. My structured approach helps students achieve CEFR certification with confidence.", tag:"IELTS 8.0" },
  { initials:"RM",  photo:"/teachers/Raximova_Maxliyo.jpg",             name:"Raximova Maxliyo",           subject:"General English",     score:8.0,        cert:"IELTS", years:"2+", students:"100+",  bio:"Creating a warm and motivating classroom environment is my priority. I make learning English enjoyable and effective for every student.", tag:"IELTS 8.0" },
  { initials:"XM",  photo:"/teachers/Xusainova_Maftuna.jpg",            name:"Xusainova Maftuna",          subject:"General English",     score:8.0,        cert:"IELTS", years:"3+", students:"200+",  bio:"I specialise in building communicative confidence. Students in my classes speak from day one and keep improving consistently.", tag:"IELTS 8.0" },
  { initials:"AT",  photo:"/teachers/Allaberganov_Tohirjon.jpg",         name:"Allaberganov Tohirjon",      subject:"SAT Math instructor", score:"SAT 800",  cert:"SAT",   years:"3+", students:"500+",  bio:"Perfect SAT Math scores start with perfect understanding of concepts. I guide students from fundamentals to advanced problem-solving strategies.", tag:"SAT 800" },
  { initials:"YL",  photo:"/teachers/Yarashova_Lobarxon.jpg",            name:"Yarashova Lobarxon",         subject:"General English",     score:7.5,        cert:"IELTS", years:"5+", students:"300+",  bio:"Five years of teaching have shown me that every student can improve dramatically with the right guidance and encouragement.", tag:"IELTS 7.5" },
  { initials:"RM",  photo:"/teachers/Ruzmetov_Mardon.jpg",               name:"Ruzmetov Mardon",            subject:"General English",     score:7.5,        cert:"IELTS", years:"4+", students:"300+",  bio:"I focus on practical English skills that students can use immediately in real-life situations.", tag:"IELTS 7.5" },
  { initials:"OO",  photo:"/teachers/Olimov_Olimboy.jpg",                name:"Olimov Olimboy",             subject:"General English",     score:7.5,        cert:"IELTS", years:"2+", students:"50+",   bio:"Energetic and student-centred, I bring fresh ideas to every lesson to keep students engaged and progressing.", tag:"IELTS 7.5" },
  { initials:"XR",  photo:"/teachers/Xusainova_Ruxsora.jpg",             name:"Xusainova Ruxsora",          subject:"General English",     score:7.5,        cert:"IELTS", years:"1+", students:"50+",   bio:"New to teaching but passionate about it — I bring energy and modern techniques to help beginners build confidence quickly.", tag:"IELTS 7.5" },
  { initials:"RSH", photo:"/teachers/Rasulov_Shoximardon.jpg",           name:"Rasulov Shoximardon",        subject:"Support teacher",     score:7.5,        cert:"IELTS", years:"1+", students:"50+",   bio:"I provide personalised support to students who need extra attention, ensuring no one is left behind in their English journey.", tag:"IELTS 7.5" },
  { initials:"XF",  photo:"/teachers/Xudaynazarov_Faxriddin.jpg",        name:"Xudaynazarov Faxriddin",     subject:"Support teacher",     score:7.0,        cert:"IELTS", years:"1+", students:"50+",   bio:"Committed to making a difference for every student I support. I tailor my help to each individual's specific needs.", tag:"IELTS 7.0" },
];

const NAV_ITEMS = [
  { key:"home",     label:"Home"     },
  { key:"about",    label:"About"    },
  { key:"team",     label:"Team"     },
  { key:"results",  label:"Results"  },
  { key:"courses",  label:"Courses"  },
  { key:"location", label:"Branches" },
  { key:"contact",  label:"Contact"  },
];

const CATS       = ["IELTS","SAT","CEFR"];
const CAT_COLORS = { IELTS:"#0066FF", SAT:"#7c3aed", CEFR:"#059669" };
const SCORE_COLORS = {
  listening:{ bg:"#16a34a" }, reading:{ bg:"#7c3aed" },
  writing:  { bg:"#854d0e" }, speaking:{ bg:"#ca8a04" }, overall:{ bg:"#dc2626" },
};
const IELTS_FIELDS = ["listening","reading","writing","speaking","overall"];
const CEFR_LEVELS  = ["A1","A2","B1","B2","C1","C2"];
const CEFR_GRADES  = ["A","B","C"];
const BOT_TOKEN    = "8622892295:AAGHeATmoS3xl9txhJzFGnRg2Gd5bmclKoA";
const CHAT_ID      = "6445758541";

/* ─── hooks ─── */
function useResults() {
  const [results, setResults] = useState(() => {
    try { const s = localStorage.getItem("aplus_results"); return s ? JSON.parse(s) : DEFAULT_RESULTS; }
    catch { return DEFAULT_RESULTS; }
  });
  const save = d => { setResults(d); localStorage.setItem("aplus_results", JSON.stringify(d)); };
  return { results, add: e => save([...results, e]), remove: i => save(results.filter((_,j)=>j!==i)) };
}

function useInView(threshold = 0.1) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold });
    obs.observe(el); return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

/* ─── FadeIn ─── */
function FadeIn({ children, delay = 0, style = {} }) {
  const [ref, visible] = useInView();
  return (
    <div ref={ref} style={{ transition:`opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s`, opacity:visible?1:0, transform:visible?"translateY(0)":"translateY(22px)", ...style }}>
      {children}
    </div>
  );
}

/* ─── CountUp ─── */
function CountUp({ target, suffix = "", duration = 1800, delay = 0 }) {
  const [displayed, setDisplayed] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);

  // start when visible
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setStarted(true); }, { threshold: 0.3 });
    obs.observe(el); return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    let startTime = null;
    const startVal = 0;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp + delay;
      const elapsed = Math.max(0, timestamp - startTime);
      const progress = Math.min(elapsed / duration, 1);
      // easeOutExpo
      const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setDisplayed(Math.floor(ease * target));
      if (progress < 1) requestAnimationFrame(step);
      else setDisplayed(target);
    };
    requestAnimationFrame(step);
  }, [started, target, duration, delay]);

  return <span ref={ref}>{displayed}{suffix}</span>;
}

/* ─── Teacher Avatars ─── */
function TeacherAvatar({ teacher, size = 52, fontSize = 15 }) {
  const [err, setErr] = useState(false);
  const show = teacher.photo && !err;
  return (
    <div style={{ width:size, height:size, borderRadius:"50%", overflow:"hidden", flexShrink:0, background:show?"#0d1426":"linear-gradient(135deg,rgba(0,102,255,0.5),rgba(0,195,255,0.5))", display:"flex", alignItems:"center", justifyContent:"center" }}>
      {show
        ? <img src={teacher.photo} alt={teacher.name} onError={()=>setErr(true)} style={{ width:"100%", height:"100%", objectFit:"cover", objectPosition:"top center" }} />
        : <span style={{ fontSize, fontWeight:700, color:"rgba(255,255,255,0.9)" }}>{teacher.initials}</span>
      }
    </div>
  );
}

function TeacherAvatarLarge({ teacher, size = 100 }) {
  const [err, setErr] = useState(false);
  const show = teacher.photo && !err;
  return (
    <div style={{ width:size, height:size, borderRadius:"50%", overflow:"hidden", flexShrink:0, background:show?"#0d1426":"linear-gradient(135deg,#0066FF,#00C3FF)", display:"flex", alignItems:"center", justifyContent:"center", border:"3px solid rgba(255,255,255,0.15)", boxShadow:"0 8px 32px rgba(0,102,255,0.3)", marginBottom:"1.25rem" }}>
      {show
        ? <img src={teacher.photo} alt={teacher.name} onError={()=>setErr(true)} style={{ width:"100%", height:"100%", objectFit:"cover", objectPosition:"top center" }} />
        : <span style={{ fontSize:Math.round(size*0.36), fontWeight:700, color:"#fff" }}>{teacher.initials}</span>
      }
    </div>
  );
}

/* ─── Result Cards ─── */
function IELTSResultCard({ r, compact }) {
  const sz = compact ? 11 : 13;
  return (
    <div style={{ background:"#fdf5f5", borderRadius:compact?12:16, overflow:"hidden", boxShadow:"0 4px 40px rgba(227,24,55,0.12),0 2px 16px rgba(0,0,0,0.15)", width:"100%" }}>
      <div style={{ padding:compact?"0.9rem 1.2rem":"1.25rem 1.5rem", borderBottom:"1px solid #f3d4d8", display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
        <div>
          <div style={{ fontSize:compact?16:22, fontWeight:800, color:"#E31837", letterSpacing:"-0.02em" }}>IELTS</div>
          <div style={{ fontSize:9, color:"#9ca3af", letterSpacing:"0.1em", textTransform:"uppercase" }}>Test Report Form · Academic</div>
        </div>
        <div style={{ textAlign:"right", fontSize:10, color:"#9ca3af" }}>
          <div>Candidate</div>
          <div style={{ fontWeight:700, color:"#1a1a1a", fontSize:compact?11:13 }}>{r.name}</div>
        </div>
      </div>
      <div style={{ padding:compact?"0.9rem 1.2rem":"1.5rem" }}>
        {["Listening","Reading","Writing","Speaking","Overall"].map(key => {
          const c = SCORE_COLORS[key.toLowerCase()]; const val = r[key.toLowerCase()]; const pct = Math.round((val/9)*100);
          return (
            <div key={key} style={{ display:"flex", alignItems:"center", gap:"0.75rem", marginBottom:"0.65rem" }}>
              <div style={{ width:compact?100:140, background:c.bg, borderRadius:100, padding:compact?"5px 10px":"7px 18px", display:"flex", justifyContent:"space-between", alignItems:"center", flexShrink:0 }}>
                <span style={{ fontSize:sz, fontWeight:600, color:"#fff" }}>{key}</span>
                <span style={{ fontSize:sz+1, fontWeight:700, color:"#fff" }}>{val.toFixed(1)}</span>
              </div>
              <div style={{ flex:1, height:5, background:"rgba(0,0,0,0.08)", borderRadius:3 }}>
                <div style={{ width:`${pct}%`, height:"100%", background:c.bg, borderRadius:3 }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function SATResultCard({ r, compact }) {
  return (
    <div style={{ background:"#fff", borderRadius:compact?12:16, overflow:"hidden", boxShadow:"0 4px 40px rgba(0,0,0,0.35)", width:"100%" }}>
      <div style={{ padding:compact?"0.9rem 1.2rem":"1.25rem 1.5rem", borderBottom:"1px solid #e5e7eb", display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
        <div>
          <div style={{ fontSize:compact?16:22, fontWeight:800, color:"#1a1a1a" }}>SAT</div>
          <div style={{ fontSize:9, color:"#6b7280", letterSpacing:"0.1em", textTransform:"uppercase" }}>Score Report</div>
        </div>
        <div style={{ textAlign:"right", fontSize:10, color:"#6b7280" }}>
          <div>Candidate</div>
          <div style={{ fontWeight:700, color:"#111", fontSize:compact?11:13 }}>{r.name}</div>
        </div>
      </div>
      <div style={{ padding:compact?"0.9rem 1.2rem":"1.5rem" }}>
        {[["Math",r.math,800],["EBRW",r.ebrw,800],["Total",r.overall,1600]].map(([label,val,max])=>(
          <div key={label} style={{ display:"flex", alignItems:"center", gap:"0.75rem", marginBottom:"0.65rem" }}>
            <div style={{ width:compact?100:140, background:"#7c3aed", borderRadius:100, padding:compact?"5px 10px":"7px 18px", display:"flex", justifyContent:"space-between", alignItems:"center", flexShrink:0 }}>
              <span style={{ fontSize:compact?11:13, fontWeight:600, color:"#fff" }}>{label}</span>
              <span style={{ fontSize:compact?12:14, fontWeight:700, color:"#fff" }}>{val}</span>
            </div>
            <div style={{ flex:1, height:5, background:"rgba(0,0,0,0.08)", borderRadius:3 }}>
              <div style={{ width:`${Math.round((val/max)*100)}%`, height:"100%", background:"#7c3aed", borderRadius:3 }} />
            </div>
          </div>
        ))}
      </div>
      <div style={{ background:"#f9fafb", borderTop:"1px solid #e5e7eb", padding:"0.6rem 1.2rem", display:"flex", alignItems:"center" }}>
        <div style={{ fontSize:9, color:"#9ca3af" }}>College Board · SAT</div>
        <div style={{ marginLeft:"auto", background:"#7c3aed", color:"#fff", fontSize:9, fontWeight:700, padding:"3px 8px", borderRadius:4 }}>VERIFIED</div>
      </div>
    </div>
  );
}

function CEFRResultCard({ r, compact }) {
  const lvlColors = { A1:"#6b7280",A2:"#6b7280",B1:"#d97706",B2:"#d97706",C1:"#059669",C2:"#0066FF" };
  const col = lvlColors[r.level]||"#059669";
  return (
    <div style={{ background:"#fff", borderRadius:compact?12:16, overflow:"hidden", boxShadow:"0 4px 40px rgba(0,0,0,0.35)", width:"100%" }}>
      <div style={{ padding:compact?"0.9rem 1.2rem":"1.25rem 1.5rem", borderBottom:"1px solid #e5e7eb", display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
        <div>
          <div style={{ fontSize:compact?16:22, fontWeight:800, color:"#1a1a1a" }}>CEFR</div>
          <div style={{ fontSize:9, color:"#6b7280", letterSpacing:"0.1em", textTransform:"uppercase" }}>English Proficiency Certificate</div>
        </div>
        <div style={{ textAlign:"right", fontSize:10, color:"#6b7280" }}>
          <div>Candidate</div>
          <div style={{ fontWeight:700, color:"#111", fontSize:compact?11:13 }}>{r.name}</div>
        </div>
      </div>
      <div style={{ padding:compact?"1.25rem 1.2rem":"2rem 1.5rem", display:"flex", alignItems:"center", gap:"1.5rem" }}>
        <div style={{ width:72, height:72, borderRadius:"50%", background:col, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
          <span style={{ fontSize:24, fontWeight:800, color:"#fff" }}>{r.level}</span>
        </div>
        <div>
          <div style={{ fontSize:13, color:"#6b7280", marginBottom:4 }}>Level achieved</div>
          <div style={{ fontSize:22, fontWeight:700, color:"#111" }}>{r.level} — Grade {r.grade}</div>
          <div style={{ fontSize:11, color:col, fontWeight:600, marginTop:4 }}>{r.level.startsWith("C")?"Advanced":"Upper Intermediate"}</div>
        </div>
      </div>
      <div style={{ background:"#f9fafb", borderTop:"1px solid #e5e7eb", padding:"0.6rem 1.2rem", display:"flex", alignItems:"center" }}>
        <div style={{ fontSize:9, color:"#9ca3af" }}>A+ Academy · Uzbekistan</div>
        <div style={{ marginLeft:"auto", background:col, color:"#fff", fontSize:9, fontWeight:700, padding:"3px 8px", borderRadius:4 }}>VERIFIED</div>
      </div>
    </div>
  );
}

function ResultCard({ r, compact }) {
  if (r.cat==="SAT")  return <SATResultCard r={r} compact={compact} />;
  if (r.cat==="CEFR") return <CEFRResultCard r={r} compact={compact} />;
  return <IELTSResultCard r={r} compact={compact} />;
}

/* ─── Admin Panel ─── */
function AdminPanel({ onClose, resultsData }) {
  const [authed, setAuthed] = useState(false);
  const [pw, setPw] = useState(""); const [pwErr, setPwErr] = useState(false);
  const [cat, setCat] = useState("IELTS"); const [form, setForm] = useState({});
  const [msg, setMsg] = useState(""); const [tab, setTab] = useState("add");

  const inputSt = { background:"rgba(255,255,255,0.06)", border:"1px solid rgba(255,255,255,0.12)", borderRadius:8, padding:"10px 14px", color:"#F8FAFC", fontSize:14, fontFamily:"'Outfit',sans-serif", outline:"none", width:"100%" };
  const labelSt = { fontSize:12, color:"rgba(248,250,252,0.45)", marginBottom:4, display:"block", textTransform:"uppercase", letterSpacing:"0.06em" };

  const handleLogin = () => { if(pw===ADMIN_PASSWORD){setAuthed(true);setPwErr(false);}else setPwErr(true); };
  const set = (k,v) => setForm(f=>({...f,[k]:v}));

  const handleAdd = () => {
    let entry={cat};
    if(cat==="IELTS"){
      for(const f of IELTS_FIELDS){const v=parseFloat(form[f]);if(!form.name||isNaN(v)||v<0||v>9){setMsg("❌ Fill all fields correctly (0–9)");setTimeout(()=>setMsg(""),3000);return;}entry[f]=v;}
      entry.name=form.name;
    } else if(cat==="SAT"){
      const math=parseInt(form.math),ebrw=parseInt(form.ebrw);
      if(!form.name||isNaN(math)||isNaN(ebrw)){setMsg("❌ Fill all fields");setTimeout(()=>setMsg(""),3000);return;}
      entry={cat,name:form.name,math,ebrw,overall:math+ebrw};
    } else {
      if(!form.name||!form.level||!form.grade){setMsg("❌ Fill all fields");setTimeout(()=>setMsg(""),3000);return;}
      entry={cat,name:form.name,level:form.level,grade:form.grade};
    }
    resultsData.add(entry); setForm({}); setMsg("✓ Result added!"); setTimeout(()=>setMsg(""),3000);
  };

  if(!authed) return (
    <div style={{ minHeight:"100vh", background:"#0A0F1E", display:"flex", alignItems:"center", justifyContent:"center", padding:"1rem" }}>
      <div style={{ background:"#0d1426", border:"1px solid rgba(255,255,255,0.10)", borderRadius:20, padding:"2.5rem", width:"100%", maxWidth:360, boxShadow:"0 24px 80px rgba(0,0,0,0.6)" }}>
        <div style={{ fontSize:20, fontWeight:700, marginBottom:4, color:"#F8FAFC" }}>Admin Panel</div>
        <div style={{ fontSize:13, color:"rgba(248,250,252,0.40)", marginBottom:"1.5rem" }}>Enter password to continue</div>
        <input type="password" placeholder="Password" value={pw} onChange={e=>{setPw(e.target.value);setPwErr(false);}} onKeyDown={e=>e.key==="Enter"&&handleLogin()} style={{...inputSt,marginBottom:8,borderColor:pwErr?"#f87171":"rgba(255,255,255,0.12)"}} />
        {pwErr&&<div style={{ fontSize:12, color:"#f87171", marginBottom:8 }}>Incorrect password</div>}
        <div style={{ display:"flex", gap:8, marginTop:4 }}>
          <button onClick={onClose} style={{ flex:1, background:"transparent", border:"1px solid rgba(255,255,255,0.12)", color:"rgba(248,250,252,0.6)", padding:"10px", borderRadius:8, cursor:"pointer", fontFamily:"'Outfit',sans-serif", fontSize:14 }}>← Back</button>
          <button onClick={handleLogin} style={{ flex:1, background:"linear-gradient(135deg,#0066FF,#00C3FF)", color:"#fff", border:"none", padding:"10px", borderRadius:8, cursor:"pointer", fontFamily:"'Outfit',sans-serif", fontSize:14, fontWeight:600 }}>Login</button>
        </div>
      </div>
    </div>
  );

  const filtered = resultsData.results.filter(r=>r.cat===cat);
  return (
    <div style={{ minHeight:"100vh", background:"#0A0F1E", color:"#F8FAFC", display:"flex", alignItems:"flex-start", justifyContent:"center", padding:"2rem 1rem 4rem" }}>
      <div style={{ background:"#0d1426", border:"1px solid rgba(255,255,255,0.10)", borderRadius:20, width:"100%", maxWidth:580 }}>
        <div style={{ padding:"1.25rem 1.5rem", borderBottom:"1px solid rgba(255,255,255,0.08)", display:"flex", justifyContent:"space-between", alignItems:"center", position:"sticky", top:0, background:"#0d1426", zIndex:1, borderRadius:"20px 20px 0 0" }}>
          <div>
            <div style={{ fontSize:18, fontWeight:700 }}>Admin Panel</div>
            <div style={{ fontSize:12, color:"rgba(248,250,252,0.35)" }}>Manage student results</div>
          </div>
          <button onClick={onClose} style={{ background:"rgba(255,255,255,0.06)", border:"1px solid rgba(255,255,255,0.10)", color:"#fff", width:34, height:34, borderRadius:"50%", cursor:"pointer", fontSize:16, display:"flex", alignItems:"center", justifyContent:"center" }}>✕</button>
        </div>
        <div style={{ padding:"1.25rem 1.5rem" }}>
          <div style={{ display:"flex", gap:8, marginBottom:"1.25rem" }}>
            {["add","manage"].map(t=><button key={t} onClick={()=>setTab(t)} style={{ background:tab===t?"rgba(0,102,255,0.2)":"transparent", border:`1px solid ${tab===t?"rgba(0,150,255,0.4)":"rgba(255,255,255,0.10)"}`, color:tab===t?"#60c3ff":"rgba(248,250,252,0.45)", padding:"7px 16px", borderRadius:8, cursor:"pointer", fontFamily:"'Outfit',sans-serif", fontSize:13, fontWeight:600 }}>{t==="add"?"➕ Add":"📋 Manage"}</button>)}
          </div>
          <div style={{ display:"flex", gap:8, marginBottom:"1.25rem" }}>
            {["IELTS","SAT","CEFR"].map(c=><button key={c} onClick={()=>{setCat(c);setForm({});}} style={{ background:cat===c?"#0066FF":"rgba(255,255,255,0.05)", border:`1px solid ${cat===c?"#0066FF":"rgba(255,255,255,0.10)"}`, color:"#fff", padding:"6px 14px", borderRadius:100, cursor:"pointer", fontFamily:"'Outfit',sans-serif", fontSize:13, fontWeight:600 }}>{c}</button>)}
          </div>
          {tab==="add"&&(
            <div style={{ display:"flex", flexDirection:"column", gap:"0.875rem" }}>
              <div><label style={labelSt}>Student Name</label><input style={inputSt} placeholder="Full name" value={form.name||""} onChange={e=>set("name",e.target.value)} /></div>
              {cat==="IELTS"&&<div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"0.75rem" }}>{IELTS_FIELDS.map(f=><div key={f}><label style={labelSt}>{f}</label><input style={inputSt} type="number" min="0" max="9" step="0.5" placeholder="0–9" value={form[f]||""} onChange={e=>set(f,e.target.value)} /></div>)}</div>}
              {cat==="SAT"&&<div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"0.75rem" }}>{[["math","Math"],["ebrw","EBRW"]].map(([k,ph])=><div key={k}><label style={labelSt}>{ph}</label><input style={inputSt} type="number" placeholder="200–800" value={form[k]||""} onChange={e=>set(k,e.target.value)} /></div>)}</div>}
              {cat==="CEFR"&&<div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"0.75rem" }}>
                <div><label style={labelSt}>Level</label><select style={{...inputSt,cursor:"pointer"}} value={form.level||""} onChange={e=>set("level",e.target.value)}><option value="">Select</option>{CEFR_LEVELS.map(l=><option key={l} value={l}>{l}</option>)}</select></div>
                <div><label style={labelSt}>Grade</label><select style={{...inputSt,cursor:"pointer"}} value={form.grade||""} onChange={e=>set("grade",e.target.value)}><option value="">Select</option>{CEFR_GRADES.map(g=><option key={g} value={g}>Grade {g}</option>)}</select></div>
              </div>}
              {msg&&<div style={{ fontSize:13, color:msg.startsWith("✓")?"#4ade80":"#f87171", background:msg.startsWith("✓")?"rgba(74,222,128,0.1)":"rgba(248,113,113,0.1)", border:`1px solid ${msg.startsWith("✓")?"rgba(74,222,128,0.2)":"rgba(248,113,113,0.2)"}`, borderRadius:8, padding:"8px 12px" }}>{msg}</div>}
              <button onClick={handleAdd} style={{ background:"linear-gradient(135deg,#0066FF,#00C3FF)", color:"#fff", border:"none", padding:"12px", borderRadius:10, fontSize:14, fontWeight:600, cursor:"pointer", fontFamily:"'Outfit',sans-serif" }}>Add Result</button>
            </div>
          )}
          {tab==="manage"&&(
            <div style={{ display:"flex", flexDirection:"column", gap:"0.75rem" }}>
              {filtered.length===0&&<div style={{ fontSize:14, color:"rgba(248,250,252,0.35)", textAlign:"center", padding:"2rem 0" }}>No {cat} results yet.</div>}
              {filtered.map((r,i)=>{
                const gi=resultsData.results.indexOf(r);
                return <div key={i} style={{ background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.08)", borderRadius:12, padding:"0.85rem 1.25rem", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                  <div>
                    <div style={{ fontSize:14, fontWeight:600 }}>{r.name}</div>
                    <div style={{ fontSize:12, color:"rgba(248,250,252,0.40)", marginTop:2 }}>
                      {cat==="IELTS"&&`Overall: ${r.overall}`}{cat==="SAT"&&`Total: ${r.overall}`}{cat==="CEFR"&&`${r.level} — Grade ${r.grade}`}
                    </div>
                  </div>
                  <button onClick={()=>resultsData.remove(gi)} style={{ background:"rgba(248,113,113,0.1)", border:"1px solid rgba(248,113,113,0.2)", color:"#f87171", width:32, height:32, borderRadius:8, cursor:"pointer", fontSize:16, display:"flex", alignItems:"center", justifyContent:"center" }}>🗑</button>
                </div>;
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ─── Team Section ─── */
function TeamSection() {
  const { isMobile } = useBreakpoint();
  const [selected,  setSelected]  = useState(0);
  const [prev,      setPrev]      = useState(null);
  const [phase,     setPhase]     = useState("idle"); // "idle" | "out" | "in"
  const avatarRowRef               = useRef(null);

  const select = (i) => {
    if (i === selected || phase !== "idle") return;
    setPrev(selected);
    setPhase("out");
    setTimeout(() => {
      setSelected(i);
      setPhase("in");
      const row = avatarRowRef.current;
      if (row) {
        const btn = row.children[i];
        if (btn) btn.scrollIntoView({ behavior:"smooth", block:"nearest", inline:"center" });
      }
      setTimeout(() => setPhase("idle"), 480);
    }, 280);
  };

  const t = TEACHERS[selected];

  const cardStyle = {
    opacity:    phase === "out" ? 0 : 1,
    filter:     phase === "out" ? "blur(6px)" : "blur(0px)",
    transform:  phase === "out" ? "translateY(8px) scale(0.985)"
              : phase === "in"  ? "translateY(0) scale(1)"
              :                   "translateY(0) scale(1)",
    transition: phase === "out"
      ? "opacity 0.28s cubic-bezier(0.4,0,1,1), filter 0.28s ease, transform 0.28s cubic-bezier(0.4,0,1,1)"
      : "opacity 0.42s cubic-bezier(0,0,0.2,1), filter 0.42s ease, transform 0.42s cubic-bezier(0,0,0.2,1)",
  };

  return (
    <section id="team" style={{ padding:isMobile?"4rem 0":"6rem 0" }}>
      <style>{`
        @keyframes statMorph {
          0%   { opacity:0; filter:blur(5px); transform:translateY(8px) scale(0.96); }
          100% { opacity:1; filter:blur(0);   transform:translateY(0)   scale(1);    }
        }
        .stat-morph { animation: statMorph 0.45s cubic-bezier(0,0,0.2,1) both; }
        .avatar-row::-webkit-scrollbar { display:none; }
      `}</style>

      <FadeIn delay={0.05}>
        <h2 style={{ fontSize:"clamp(1.6rem,4vw,2.8rem)", fontWeight:700, letterSpacing:"-0.02em", marginBottom:"1.75rem" }}>Instructors & Assistants</h2>
      </FadeIn>

      {/* Avatar row — with top/bottom padding so border doesn't clip */}
      <FadeIn delay={0.1}>
        <div ref={avatarRowRef} className="avatar-row"
          style={{ display:"flex", alignItems:"center", gap:8, marginBottom:"2rem", overflowX:"auto", padding:"6px 2px 10px", WebkitOverflowScrolling:"touch", scrollbarWidth:"none", msOverflowStyle:"none" }}>
          {TEACHERS.map((teacher, i) => {
            const isActive = selected === i;
            return (
              <button key={teacher.name+i} onClick={()=>select(i)}
                style={{ background:"none", border:"none", cursor:"pointer", padding:0, flexShrink:0,
                  transition:"transform 0.35s cubic-bezier(0.34,1.56,0.64,1)",
                  transform: isActive ? "scale(1.06)" : "scale(1)" }}>
                {isActive ? (
                  <div style={{ display:"flex", alignItems:"center", gap:8,
                    background:"rgba(255,255,255,0.07)",
                    border:"1px solid rgba(0,150,255,0.45)",
                    borderRadius:50, padding:"5px 16px 5px 5px",
                    boxShadow:"0 0 20px rgba(0,102,255,0.2)",
                    transition:"all 0.4s cubic-bezier(0,0,0.2,1)" }}>
                    <div style={{ width:34, height:34, borderRadius:"50%", overflow:"hidden", border:"2px solid rgba(0,150,255,0.5)", flexShrink:0 }}>
                      <TeacherAvatar teacher={teacher} size={34} fontSize={11} />
                    </div>
                    {!isMobile && (
                      <div style={{ textAlign:"left" }}>
                        <div style={{ fontSize:12, fontWeight:600, color:"#fff", whiteSpace:"nowrap" }}>{teacher.name}</div>
                        <div style={{ fontSize:10, color:"rgba(248,250,252,0.5)" }}>{teacher.tag}</div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div style={{ width:34, height:34, borderRadius:"50%", overflow:"hidden",
                    border:"2px solid rgba(255,255,255,0.08)",
                    background:"linear-gradient(135deg,rgba(0,102,255,0.15),rgba(0,195,255,0.15))",
                    flexShrink:0, opacity:0.55,
                    transition:"opacity 0.3s ease, border-color 0.3s ease, transform 0.3s ease" }}>
                    <TeacherAvatar teacher={teacher} size={34} fontSize={11} />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </FadeIn>

      {/* Card with morph transition */}
      <FadeIn delay={0.15}>
        <div style={{ display:"grid", gridTemplateColumns:isMobile?"1fr":"1fr 1.4fr", gap:isMobile?"1.25rem":"2.5rem", ...cardStyle }}>

          {/* Left — photo card */}
          <div style={{ background:"linear-gradient(160deg,#1a1f35 0%,#0d1426 100%)", border:"1px solid rgba(255,255,255,0.10)", borderRadius:20, overflow:"hidden", position:"relative", display:"flex", flexDirection:"column", justifyContent:"flex-end", padding:isMobile?"1.5rem":"2rem", minHeight:isMobile?0:320 }}>
            <div style={{ position:"absolute", top:0, left:0, right:0, height:100, background:"linear-gradient(180deg,rgba(0,102,255,0.07) 0%,transparent 100%)", pointerEvents:"none" }} />
            <TeacherAvatarLarge teacher={t} size={isMobile?72:96} />
            <div style={{ fontSize:isMobile?18:22, fontWeight:700, marginBottom:4 }}>{t.name}</div>
            <div style={{ fontSize:13, color:"rgba(248,250,252,0.55)", marginBottom:"0.875rem" }}>{t.subject}</div>
            <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
              <span style={{ background:"rgba(0,102,255,0.2)", border:"1px solid rgba(0,150,255,0.3)", color:"#60c3ff", fontSize:11, fontWeight:600, padding:"4px 12px", borderRadius:100 }}>{t.tag}</span>
              <span style={{ background:"rgba(255,255,255,0.06)", border:"1px solid rgba(255,255,255,0.12)", color:"rgba(248,250,252,0.6)", fontSize:11, padding:"4px 12px", borderRadius:100 }}>{t.students} students</span>
              <span style={{ background:"rgba(255,255,255,0.06)", border:"1px solid rgba(255,255,255,0.12)", color:"rgba(248,250,252,0.6)", fontSize:11, padding:"4px 12px", borderRadius:100 }}>{t.years} yrs exp</span>
            </div>
          </div>

          {/* Right — stats */}
          <div style={{ display:"flex", flexDirection:"column", gap:"1rem" }}>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"0.75rem" }}>
              {[{val:t.score,label:"Score / Band"},{val:t.cert,label:"Certificate"},{val:t.years,label:"Years Experience"},{val:t.students,label:"Students Taught"}].map(({val,label},i)=>(
                <div key={label+selected} className="stat-morph"
                  style={{ animationDelay:`${i*0.055}s`, background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.09)", borderRadius:14, padding:isMobile?"1rem":"1.25rem 1.5rem" }}>
                  <div style={{ fontSize:isMobile?20:28, fontWeight:700, color:"#fff", marginBottom:4 }}>{val}</div>
                  <div style={{ fontSize:10, color:"rgba(248,250,252,0.45)", textTransform:"uppercase", letterSpacing:"0.06em", lineHeight:1.4 }}>{label}</div>
                </div>
              ))}
            </div>
            <div key={"bio-"+selected} className="stat-morph"
              style={{ animationDelay:"0.18s", background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.08)", borderRadius:14, padding:isMobile?"1rem":"1.5rem", fontSize:13, color:"rgba(248,250,252,0.65)", lineHeight:1.8, flex:1 }}>{t.bio}</div>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}

/* ─── Results Section ─── */
function ResultsSection({ onMoreResults, results }) {
  const { isMobile } = useBreakpoint();
  const [cat, setCat] = useState("IELTS");
  const [current, setCurrent] = useState(0);
  const [animDir, setAnimDir] = useState(1);
  const [visible, setVisible] = useState(true);
  const filtered = results.filter(r=>r.cat===cat);

  const go = next => {
    if(!visible) return;
    setAnimDir(next>current?1:-1);
    setVisible(false);
    setTimeout(()=>{setCurrent(((next%filtered.length)+filtered.length)%filtered.length);setVisible(true);},280);
  };

  useEffect(()=>{setCurrent(0);},[cat]);
  useEffect(()=>{const t=setInterval(()=>go(current+1),4000);return()=>clearInterval(t);},[current,visible,cat]);

  const r = filtered[current]||filtered[0];

  return (
    <section id="results" style={{ padding:isMobile?"4rem 0":"6rem 0" }}>
      <FadeIn delay={0.05}>
        <h2 style={{ fontSize:"clamp(1.6rem,4vw,2.6rem)", fontWeight:700, letterSpacing:"-0.02em", marginBottom:"0.5rem" }}>Our students' results</h2>
        <p style={{ fontSize:15, color:"rgba(248,250,252,0.55)", lineHeight:1.7, fontWeight:300, marginBottom:"1.75rem" }}>Real scores from real students.</p>
      </FadeIn>
      <FadeIn delay={0.08}>
        <div style={{ display:"flex", gap:8, marginBottom:"1.75rem" }}>
          {CATS.map(c=><button key={c} onClick={()=>setCat(c)} style={{ background:cat===c?CAT_COLORS[c]:"rgba(255,255,255,0.05)", border:`1px solid ${cat===c?CAT_COLORS[c]:"rgba(255,255,255,0.10)"}`, color:cat===c?"#fff":"rgba(248,250,252,0.55)", padding:"7px 18px", borderRadius:100, fontSize:13, fontWeight:600, cursor:"pointer", fontFamily:"'Outfit',sans-serif", transition:"all 0.2s" }}>{c}</button>)}
        </div>
      </FadeIn>
      <FadeIn delay={0.12}>
        <div style={{ display:"grid", gridTemplateColumns:isMobile?"1fr":"1fr 1fr", gap:isMobile?"1.5rem":"3rem", alignItems:"center" }}>
          {/* Left */}
          <div>
            <div style={{ display:"flex", gap:8, marginBottom:"1.25rem", flexWrap:"wrap" }}>
              {filtered.map((res,i)=>(
                <button key={res.name+i} onClick={()=>go(i)} style={{ background:"none", border:"none", cursor:"pointer", padding:0 }}>
                  <div style={{ width:40, height:40, borderRadius:"50%", background:i===current?CAT_COLORS[cat]:"rgba(255,255,255,0.07)", border:i===current?`2px solid ${CAT_COLORS[cat]}`:"2px solid rgba(255,255,255,0.10)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, fontWeight:700, color:i===current?"#fff":"rgba(255,255,255,0.45)", transition:"all 0.25s" }}>
                    {res.name.split(" ").map(w=>w[0]).join("")}
                  </div>
                </button>
              ))}
            </div>
            <div style={{ height:2, background:"rgba(255,255,255,0.07)", borderRadius:2, marginBottom:"1.5rem", overflow:"hidden" }}>
              <div style={{ height:"100%", background:CAT_COLORS[cat], borderRadius:2, transition:"width 0.4s ease", width:`${((current+1)/filtered.length)*100}%` }} />
            </div>
            <div style={{ opacity:visible?1:0, transform:visible?"translateX(0)":`translateX(${animDir*-20}px)`, transition:"opacity 0.28s ease, transform 0.28s ease" }}>
              <div style={{ fontSize:isMobile?18:22, fontWeight:700, marginBottom:4 }}>{r?.name}</div>
              <div style={{ fontSize:13, color:"rgba(248,250,252,0.45)", marginBottom:"1.25rem" }}>{cat} {cat==="IELTS"?"Academic":cat==="SAT"?"Score Report":"Certificate"}</div>
              {cat==="IELTS"&&r&&(
                <div>
                  <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8, marginBottom:8 }}>
                    {["Listening","Reading","Writing","Speaking"].map(k=>(
                      <div key={k} style={{ background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.07)", borderRadius:10, padding:"0.7rem 1rem" }}>
                        <div style={{ fontSize:10, color:"rgba(248,250,252,0.35)", marginBottom:3, textTransform:"uppercase", letterSpacing:"0.06em" }}>{k}</div>
                        <div style={{ fontSize:20, fontWeight:700 }}>{r[k.toLowerCase()].toFixed(1)}</div>
                      </div>
                    ))}
                  </div>
                  <div style={{ background:"rgba(0,100,255,0.10)", border:"1px solid rgba(0,150,255,0.18)", borderRadius:10, padding:"0.85rem 1.25rem", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                    <span style={{ fontSize:13, color:"rgba(248,250,252,0.55)" }}>Overall Band</span>
                    <span style={{ fontSize:28, fontWeight:800, color:"#60c3ff" }}>{r.overall.toFixed(1)}</span>
                  </div>
                </div>
              )}
              {cat==="SAT"&&r&&<div style={{ display:"flex", flexDirection:"column", gap:8 }}>{[["Math",r.math],["EBRW",r.ebrw],["Total",r.overall]].map(([label,val])=><div key={label} style={{ background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.07)", borderRadius:10, padding:"0.7rem 1rem", display:"flex", justifyContent:"space-between" }}><span style={{ fontSize:13, color:"rgba(248,250,252,0.45)" }}>{label}</span><span style={{ fontSize:18, fontWeight:700, color:"#a78bfa" }}>{val}</span></div>)}</div>}
              {cat==="CEFR"&&r&&<div style={{ background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.07)", borderRadius:10, padding:"1.25rem", display:"flex", alignItems:"center", gap:"1.25rem" }}><div style={{ width:56, height:56, borderRadius:"50%", background:"#059669", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}><span style={{ fontSize:18, fontWeight:800, color:"#fff" }}>{r.level}</span></div><div><div style={{ fontSize:20, fontWeight:700 }}>{r.level} — Grade {r.grade}</div><div style={{ fontSize:12, color:"rgba(248,250,252,0.45)", marginTop:4 }}>{r.level.startsWith("C")?"Advanced":"Upper Intermediate"}</div></div></div>}
            </div>
            <div style={{ display:"flex", alignItems:"center", gap:10, marginTop:"1.5rem" }}>
              <button onClick={()=>go(current-1)} style={{ background:"rgba(255,255,255,0.06)", border:"1px solid rgba(255,255,255,0.10)", color:"#fff", width:38, height:38, borderRadius:"50%", cursor:"pointer", fontSize:15, display:"flex", alignItems:"center", justifyContent:"center" }}>←</button>
              <button onClick={()=>go(current+1)} style={{ background:"rgba(255,255,255,0.06)", border:"1px solid rgba(255,255,255,0.10)", color:"#fff", width:38, height:38, borderRadius:"50%", cursor:"pointer", fontSize:15, display:"flex", alignItems:"center", justifyContent:"center" }}>→</button>
              <button onClick={onMoreResults} style={{ marginLeft:"auto", background:"transparent", border:"1px solid rgba(0,150,255,0.30)", color:"#60c3ff", padding:"8px 20px", borderRadius:8, fontSize:13, fontWeight:500, cursor:"pointer", fontFamily:"'Outfit',sans-serif" }}>More Results →</button>
            </div>
          </div>
          {/* Right card */}
          <div style={{ opacity:visible?1:0, transform:visible?"translateY(0)":`translateY(${animDir*12}px)`, transition:"opacity 0.28s ease, transform 0.28s ease" }}>
            {r&&<ResultCard r={r} />}
          </div>
        </div>
      </FadeIn>
    </section>
  );
}

/* ─── Results Page ─── */
function ResultsPage({ onBack, results }) {
  const { isMobile, isTablet } = useBreakpoint();
  const [cat, setCat] = useState("IELTS");
  const filtered = results.filter(r=>r.cat===cat);
  const cols = isMobile?"1fr":isTablet?"1fr 1fr":"repeat(3,1fr)";
  return (
    <div style={{ minHeight:"100vh", background:"#0A0F1E", color:"#F8FAFC", padding:isMobile?"5rem 1rem 3rem":"6rem 2rem 4rem", maxWidth:1200, margin:"0 auto" }}>
      <button onClick={onBack} style={{ display:"flex", alignItems:"center", gap:8, background:"rgba(255,255,255,0.06)", border:"1px solid rgba(255,255,255,0.10)", color:"#F8FAFC", padding:"8px 16px", borderRadius:8, fontSize:13, cursor:"pointer", fontFamily:"'Outfit',sans-serif", marginBottom:"2rem" }}>← Back</button>
      <h2 style={{ fontSize:"clamp(1.6rem,4vw,2.6rem)", fontWeight:700, letterSpacing:"-0.02em", marginBottom:"0.5rem" }}>All Results</h2>
      <p style={{ fontSize:14, color:"rgba(248,250,252,0.45)", marginBottom:"1.75rem" }}>Real scores from real students.</p>
      <div style={{ display:"flex", gap:8, marginBottom:"2rem" }}>
        {CATS.map(c=><button key={c} onClick={()=>setCat(c)} style={{ background:cat===c?CAT_COLORS[c]:"rgba(255,255,255,0.05)", border:`1px solid ${cat===c?CAT_COLORS[c]:"rgba(255,255,255,0.10)"}`, color:cat===c?"#fff":"rgba(248,250,252,0.55)", padding:"8px 18px", borderRadius:100, fontSize:13, fontWeight:600, cursor:"pointer", fontFamily:"'Outfit',sans-serif" }}>{c}</button>)}
      </div>
      <div style={{ display:"grid", gridTemplateColumns:cols, gap:"1rem" }}>
        {filtered.map((r,i)=><div key={i}><ResultCard r={r} compact /></div>)}
      </div>
    </div>
  );
}

/* ─── Contact Form ─── */
function ContactForm({ inputStyle }) {
  const { isMobile } = useBreakpoint();
  const [form, setForm] = useState({ name:"", phone:"", course:"", message:"" });
  const [status, setStatus] = useState("idle");
  const handleChange = f => e => setForm(p=>({...p,[f]:e.target.value}));

  const handleSubmit = async () => {
    if(!form.name.trim()||!form.phone.trim()){setStatus("error");setTimeout(()=>setStatus("idle"),3000);return;}
    setStatus("loading");
    const text=`📩 *New Application — A+ Academy*\n\n👤 *Name:* ${form.name}\n📞 *Phone:* ${form.phone}\n📚 *Course:* ${form.course||"—"}\n💬 *Message:* ${form.message||"—"}`;
    try {
      const res=await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({chat_id:CHAT_ID,text,parse_mode:"Markdown"})});
      const data=await res.json();
      if(data.ok){setStatus("success");setForm({name:"",phone:"",course:"",message:""});setTimeout(()=>setStatus("idle"),4000);}
      else{setStatus("error");setTimeout(()=>setStatus("idle"),3000);}
    }catch{setStatus("error");setTimeout(()=>setStatus("idle"),3000);}
  };

  return (
    <div style={{ display:"grid", gridTemplateColumns:isMobile?"1fr":"1fr 1fr", gap:isMobile?"2.5rem":"2rem", alignItems:"center" }}>
      <FadeIn delay={0.1}>
        <div style={{ display:"flex", flexDirection:"column", gap:"1.5rem" }}>
          <div>
            <h2 style={{ fontSize:"clamp(1.6rem,4vw,2.6rem)", fontWeight:700, letterSpacing:"-0.02em", marginBottom:"0.75rem" }}>Get in Touch</h2>
            <p style={{ fontSize:15, color:"rgba(248,250,252,0.55)", lineHeight:1.7, fontWeight:300 }}>Have questions? We're always here to help.</p>
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:"1.25rem" }}>
            {[
              { img:"/phone.png",   title:"Phone",         lines:["+998 71 123 45 67","+998 90 123 45 67"] },
              { img:"/address.png", title:"Address",       lines:["Tashkent, Yunusobod district","Amir Temur Avenue"] },
              { img:"/clock.png",   title:"Working Hours", lines:["Mon–Sat: 08:00 – 20:00","Sunday: 09:00 – 16:00"] },
            ].map(item=>(
              <div key={item.title} style={{ display:"flex", gap:"1rem", alignItems:"center" }}>
                <div style={{ width:40, height:40, borderRadius:10, background:"rgba(255,255,255,0.06)", border:"1px solid rgba(255,255,255,0.09)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                  <img src={item.img} alt={item.title} style={{ width:22, height:22, objectFit:"contain" }} />
                </div>
                <div>
                  <div style={{ fontSize:14, fontWeight:600, marginBottom:2, color:"#fff" }}>{item.title}</div>
                  {item.lines.map(l=><p key={l} style={{ fontSize:13, color:"rgba(248,250,252,0.50)", margin:0 }}>{l}</p>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </FadeIn>
      <FadeIn delay={0.15}>
        <div style={{ background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.10)", borderRadius:16, padding:"1.75rem", display:"flex", flexDirection:"column", gap:"0.875rem" }}>
          <input type="text" placeholder="Your name" value={form.name} onChange={handleChange("name")} style={inputStyle} />
          <input type="text" placeholder="Phone number" value={form.phone} onChange={handleChange("phone")} style={inputStyle} />
          <input type="text" placeholder="Which course?" value={form.course} onChange={handleChange("course")} style={inputStyle} />
          <textarea placeholder="Message..." rows={3} value={form.message} onChange={handleChange("message")} style={{...inputStyle,resize:"vertical"}} />
          {status==="error"&&<div style={{ fontSize:13, color:"#f87171", background:"rgba(248,113,113,0.1)", border:"1px solid rgba(248,113,113,0.2)", borderRadius:8, padding:"8px 12px" }}>Please fill in your name and phone number.</div>}
          {status==="success"&&<div style={{ fontSize:13, color:"#4ade80", background:"rgba(74,222,128,0.1)", border:"1px solid rgba(74,222,128,0.2)", borderRadius:8, padding:"8px 12px" }}>✓ Message sent! We'll get back to you shortly.</div>}
          <button onClick={handleSubmit} disabled={status==="loading"} style={{ background:status==="loading"?"rgba(0,102,255,0.5)":"linear-gradient(135deg,#0066FF,#00C3FF)", color:"#fff", border:"none", padding:"13px", borderRadius:8, fontSize:15, fontWeight:600, cursor:status==="loading"?"not-allowed":"pointer", fontFamily:"'Outfit',sans-serif" }}>
            {status==="loading"?"Sending...":"Send"}
          </button>
        </div>
      </FadeIn>
    </div>
  );
}

/* ─── Mobile Bottom Nav ─── */
function MobileBottomNav({ activeSection, scrollTo }) {
  const items = [
    { key:"home",    icon:"⌂",  label:"Home"    },
    { key:"about",   icon:"ℹ",  label:"About"   },
    { key:"team",    icon:"👥", label:"Team"    },
    { key:"results", icon:"★",  label:"Results" },
    { key:"courses", icon:"📖", label:"Courses" },
    { key:"contact", icon:"✉",  label:"Contact" },
  ];
  return (
    <div style={{ position:"fixed", bottom:0, left:0, right:0, zIndex:200, background:"rgba(10,15,30,0.97)", backdropFilter:"blur(24px)", borderTop:"1px solid rgba(255,255,255,0.09)", display:"flex", justifyContent:"space-around", alignItems:"center", padding:`10px 0 max(10px,env(safe-area-inset-bottom))` }}>
      {items.map(item=>(
        <button key={item.key} onClick={()=>scrollTo(item.key)} style={{ background:"none", border:"none", cursor:"pointer", display:"flex", flexDirection:"column", alignItems:"center", gap:3, padding:"2px 6px", minWidth:44 }}>
          <span style={{ fontSize:19, lineHeight:1, filter:activeSection===item.key?"none":"grayscale(1) opacity(0.4)" }}>{item.icon}</span>
          <span style={{ fontSize:9, color:activeSection===item.key?"#60c3ff":"rgba(248,250,252,0.4)", fontFamily:"'Outfit',sans-serif", fontWeight:600, letterSpacing:"0.04em", textTransform:"uppercase" }}>{item.label}</span>
        </button>
      ))}
    </div>
  );
}

/* ─────────────────────────────────────────────
   MAIN APP
───────────────────────────────────────────── */
export default function App() {
  const { isMobile, isTablet, isDesktop } = useBreakpoint();
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [page, setPage] = useState(()=>window.location.pathname==="/admin"?"admin":"home");
  const resultsData = useResults();

  useEffect(()=>{
    const h=()=>setPage(window.location.pathname==="/admin"?"admin":"home");
    window.addEventListener("popstate",h);return()=>window.removeEventListener("popstate",h);
  },[]);

  useEffect(()=>{
    const onScroll=()=>{
      setScrolled(window.scrollY>20);
      const sections=NAV_ITEMS.map(n=>document.getElementById(n.key));
      const cur=sections.find(el=>{if(!el)return false;const r=el.getBoundingClientRect();return r.top<=80&&r.bottom>80;});
      if(cur) setActiveSection(cur.id);
    };
    window.addEventListener("scroll",onScroll,{passive:true});
    return()=>window.removeEventListener("scroll",onScroll);
  },[]);

  const scrollTo = id => {
    setTimeout(()=>document.getElementById(id)?.scrollIntoView({behavior:"smooth"}),0);
  };

  const goHome = () => { setPage("home"); window.history.pushState({},"","/"); };

  const inputStyle = {
    background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.10)",
    borderRadius:8, padding:"11px 14px", color:"#F8FAFC", fontSize:14,
    fontFamily:"'Outfit',sans-serif", outline:"none", width:"100%",
  };

  const px = isMobile?"1rem":isTablet?"1.5rem":"2rem";

  return (
    <div style={{ fontFamily:"'Outfit',sans-serif", background:"#0A0F1E", color:"#F8FAFC", overflowX:"hidden" }}>
      <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />

      {page==="results"&&<ResultsPage onBack={goHome} results={resultsData.results} />}
      {page==="admin"&&<AdminPanel onClose={goHome} resultsData={resultsData} />}

      {page==="home"&&<>

      {/* ── DESKTOP/TABLET NAV ── */}
      {!isMobile&&(
        <nav style={{ position:"fixed", top:0, left:0, right:0, zIndex:100, backdropFilter:"blur(20px)", background:scrolled?"rgba(10,15,30,0.95)":"rgba(10,15,30,0.6)", borderBottom:`1px solid ${scrolled?"rgba(255,255,255,0.09)":"transparent"}`, transition:"all 0.3s" }}>
          <div style={{ maxWidth:1200, margin:"0 auto", padding:`0 ${px}`, display:"flex", alignItems:"center", justifyContent:"space-between", height:64 }}>
            <div style={{ display:"flex", alignItems:"center", gap:10, cursor:"pointer" }} onClick={()=>scrollTo("home")}>
              <img src="/logo.jpg" alt="A+ Academy" style={{ height:36, width:36, borderRadius:8, objectFit:"cover" }} />
              <span style={{ fontSize:18, fontWeight:700, color:"#fff" }}>A+ Academy</span>
            </div>
            {isDesktop&&(
              <div style={{ display:"flex", gap:"1.5rem", alignItems:"center" }}>
                {NAV_ITEMS.map(item=>(
                  <button key={item.key} onClick={()=>scrollTo(item.key)} style={{ color:activeSection===item.key?"#F8FAFC":"rgba(248,250,252,0.45)", background:"none", border:"none", fontSize:14, cursor:"pointer", fontFamily:"'Outfit',sans-serif", padding:0, fontWeight:activeSection===item.key?600:400, transition:"color 0.2s" }}>{item.label}</button>
                ))}
              </div>
            )}
            <div style={{ display:"flex", gap:10, alignItems:"center" }}>
              {isTablet&&!isDesktop&&["home","results","courses","contact"].map(k=>{
                const item=NAV_ITEMS.find(n=>n.key===k);
                return <button key={k} onClick={()=>scrollTo(k)} style={{ color:activeSection===k?"#F8FAFC":"rgba(248,250,252,0.45)", background:"none", border:"none", fontSize:13, cursor:"pointer", fontFamily:"'Outfit',sans-serif", padding:0 }}>{item?.label}</button>;
              })}
              <button onClick={()=>scrollTo("contact")} style={{ background:"linear-gradient(135deg,#0066FF,#00C3FF)", color:"#fff", border:"none", padding:"8px 18px", borderRadius:8, fontSize:13, fontWeight:600, cursor:"pointer", fontFamily:"'Outfit',sans-serif" }}>Enroll Now</button>
            </div>
          </div>
        </nav>
      )}

      {/* ── MOBILE TOP NAV with hamburger ── */}
      {isMobile&&(
        <>
          <nav style={{ position:"fixed", top:0, left:0, right:0, zIndex:200, backdropFilter:"blur(20px)", background:"rgba(10,15,30,0.97)", borderBottom:"1px solid rgba(255,255,255,0.09)", height:56, display:"flex", alignItems:"center", justifyContent:"space-between", padding:"0 1rem" }}>
            <div style={{ display:"flex", alignItems:"center", gap:8, cursor:"pointer" }} onClick={()=>scrollTo("home")}>
              <img src="/logo.jpg" alt="A+ Academy" style={{ height:30, width:30, borderRadius:7, objectFit:"cover" }} />
              <span style={{ fontSize:16, fontWeight:700, color:"#fff" }}>A+ Academy</span>
            </div>
            {/* Hamburger button */}
            <button onClick={()=>setMobileMenuOpen(o=>!o)} style={{ background:"rgba(255,255,255,0.06)", border:"1px solid rgba(255,255,255,0.10)", borderRadius:8, width:38, height:38, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", flexShrink:0 }}>
              {mobileMenuOpen
                ? <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><line x1="2" y1="2" x2="16" y2="16" stroke="rgba(248,250,252,0.8)" strokeWidth="2" strokeLinecap="round"/><line x1="16" y1="2" x2="2" y2="16" stroke="rgba(248,250,252,0.8)" strokeWidth="2" strokeLinecap="round"/></svg>
                : <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><line x1="2" y1="4.5" x2="16" y2="4.5" stroke="rgba(248,250,252,0.8)" strokeWidth="2" strokeLinecap="round"/><line x1="2" y1="9" x2="16" y2="9" stroke="rgba(248,250,252,0.8)" strokeWidth="2" strokeLinecap="round"/><line x1="2" y1="13.5" x2="16" y2="13.5" stroke="rgba(248,250,252,0.8)" strokeWidth="2" strokeLinecap="round"/></svg>
              }
            </button>
          </nav>

          {/* Dropdown menu */}
          <div style={{ position:"fixed", top:56, left:0, right:0, zIndex:190, background:"rgba(10,15,30,0.98)", backdropFilter:"blur(24px)", borderBottom:"1px solid rgba(255,255,255,0.09)", overflow:"hidden", maxHeight:mobileMenuOpen?"420px":"0", transition:"max-height 0.35s cubic-bezier(0.4,0,0.2,1)", boxShadow:"0 16px 48px rgba(0,0,0,0.5)" }}>
            <div style={{ padding:"0.75rem 0 1rem" }}>
              {NAV_ITEMS.map((item,i)=>(
                <button key={item.key} onClick={()=>{ scrollTo(item.key); setMobileMenuOpen(false); }} style={{ display:"flex", alignItems:"center", width:"100%", background:"none", border:"none", padding:"13px 1.25rem", cursor:"pointer", fontFamily:"'Outfit',sans-serif", fontSize:15, fontWeight:activeSection===item.key?600:400, color:activeSection===item.key?"#fff":"rgba(248,250,252,0.55)", borderLeft:`3px solid ${activeSection===item.key?"#0066FF":"transparent"}`, transition:"all 0.15s" }}>
                  {item.label}
                </button>
              ))}
              <div style={{ padding:"0.75rem 1.25rem 0.25rem" }}>
                <button onClick={()=>{ scrollTo("contact"); setMobileMenuOpen(false); }} style={{ width:"100%", background:"linear-gradient(135deg,#0066FF,#00C3FF)", color:"#fff", border:"none", padding:"12px", borderRadius:10, fontSize:14, fontWeight:600, cursor:"pointer", fontFamily:"'Outfit',sans-serif" }}>Enroll Now</button>
              </div>
            </div>
          </div>

          {/* Overlay */}
          {mobileMenuOpen&&<div onClick={()=>setMobileMenuOpen(false)} style={{ position:"fixed", inset:0, zIndex:180, background:"rgba(0,0,0,0.4)", backdropFilter:"blur(2px)" }} />}
        </>
      )}

      {/* ── PAGE CONTENT ── */}
      <div style={{ maxWidth:1200, margin:"0 auto", padding:`0 ${px}` }}>

        {/* HERO */}
        <section id="home" style={{ minHeight:isMobile?"92vh":"100vh", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", textAlign:"center", padding:isMobile?"5rem 0 5rem":"6rem 0 4rem", position:"relative", overflow:"hidden" }}>
          <div style={{ position:"absolute", top:-200, left:"50%", transform:"translateX(-50%)", width:isMobile?380:800, height:isMobile?380:800, background:"radial-gradient(ellipse,rgba(0,102,255,0.15) 0%,transparent 70%)", pointerEvents:"none" }} />
          <FadeIn delay={0}>
            <div style={{ display:"inline-flex", alignItems:"center", gap:6, background:"rgba(255,255,255,0.08)", border:"1px solid rgba(255,255,255,0.10)", padding:"6px 16px", borderRadius:100, fontSize:12, color:"rgba(248,250,252,0.55)", marginBottom:"1.25rem" }}>
              <span style={{ width:6, height:6, borderRadius:"50%", background:"#FFD700", display:"inline-block" }} />
              Khorezm's #1 Education Center
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h1 style={{ fontSize:isMobile?"clamp(2rem,8vw,2.8rem)":"clamp(2.8rem,5.5vw,4.8rem)", fontWeight:800, lineHeight:1.1, letterSpacing:"-0.025em", marginBottom:"1.25rem", display:"flex", alignItems:"center", justifyContent:"center", gap:"0.25em", flexWrap:"wrap" }}>
              Centre for Excellence
              <img src="/sparkles.png" alt="" style={{ width:"0.7em", height:"0.7em", objectFit:"contain", flexShrink:0 }} />
            </h1>
          </FadeIn>
          <FadeIn delay={0.2}>
            <style>{`
              @keyframes wordBlur {
                0%   { opacity:0; filter:blur(16px); transform:translateX(-16px); }
                100% { opacity:1; filter:blur(0px);  transform:translateX(0);     }
              }
              .word-blur {
                display:inline-block;
                animation: wordBlur 0.9s cubic-bezier(0.25,0.46,0.45,0.94) both;
              }
            `}</style>
            <p style={{ fontSize:isMobile?15:17, color:"rgba(248,250,252,0.55)", maxWidth:480, lineHeight:1.75, marginBottom:"2.25rem", fontWeight:300, wordSpacing:"normal" }}>
              {"A+ Academy — modern teaching methods and experienced instructors dedicated to your success.".split(" ").map((word, i, arr) => (
                <span key={i} className="word-blur" style={{ animationDelay:`${0.5 + i * 0.11}s`, display:"inline-block", marginRight: i < arr.length - 1 ? "0.28em" : 0 }}>
                  {word}
                </span>
              ))}
            </p>
          </FadeIn>
          <FadeIn delay={0.3}>
            <div style={{ display:"flex", gap:10, flexWrap:"wrap", justifyContent:"center" }}>
              <button onClick={()=>scrollTo("courses")} style={{ background:"linear-gradient(135deg,#0066FF,#00C3FF)", color:"#fff", border:"none", padding:isMobile?"12px 22px":"13px 28px", borderRadius:10, fontSize:isMobile?14:15, fontWeight:600, cursor:"pointer", fontFamily:"'Outfit',sans-serif" }}>View Courses</button>
              <button onClick={()=>scrollTo("about")} style={{ background:"transparent", color:"#F8FAFC", border:"1px solid rgba(255,255,255,0.15)", padding:isMobile?"12px 22px":"13px 28px", borderRadius:10, fontSize:isMobile?14:15, cursor:"pointer", fontFamily:"'Outfit',sans-serif" }}>Learn More</button>
            </div>
          </FadeIn>
          <FadeIn delay={0.4}>
            <div style={{ display:"flex", gap:isMobile?"1.75rem":"2.5rem", marginTop:"3.5rem", flexWrap:"wrap", justifyContent:"center" }}>
              {[
                { target:3000, suffix:"+", label:"Students",   delay:0    },
                { target:700,  suffix:"+", label:"C1 Results", delay:120  },
                { target:9,    suffix:" yrs", label:"Experience", delay:240 },
              ].map(({ target, suffix, label, delay: d }) => (
                <div key={label} style={{ textAlign:"center", position:"relative" }}>
                  {/* glow ring */}
                  <div style={{ position:"absolute", inset:"-12px", borderRadius:"50%", background:"radial-gradient(circle,rgba(0,102,255,0.12) 0%,transparent 70%)", pointerEvents:"none" }} />
                  <strong style={{ fontSize:isMobile?24:30, fontWeight:800, display:"block", color:"#fff", letterSpacing:"-0.03em", fontVariantNumeric:"tabular-nums" }}>
                    <CountUp target={target} suffix={suffix} duration={1600} delay={d} />
                  </strong>
                  <span style={{ fontSize:12, color:"rgba(248,250,252,0.45)", fontWeight:400, letterSpacing:"0.04em", textTransform:"uppercase" }}>{label}</span>
                </div>
              ))}
            </div>
          </FadeIn>
        </section>

        {/* ABOUT */}
        <section id="about" style={{ padding:isMobile?"3.5rem 0":"6rem 0" }}>
          <FadeIn delay={0.05}>
            <h2 style={{ fontSize:"clamp(1.6rem,4vw,2.8rem)", fontWeight:700, letterSpacing:"-0.02em", marginBottom:isMobile?"2rem":"3rem" }}>About Us</h2>
          </FadeIn>

          {/* Founder */}
          <FadeIn delay={0.1}>
            <div style={{ display:"grid", gridTemplateColumns:isMobile?"1fr":"1fr 1fr", gap:isMobile?"2rem":"3rem", alignItems:"center", marginBottom:isMobile?"3rem":"5rem" }}>
              <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:"1.5rem" }}>
                <div style={{ position:"relative", display:"inline-flex" }}>
                  <div style={{ position:"absolute", inset:-3, borderRadius:"50%", background:"linear-gradient(135deg,#0066FF 0%,#00C3FF 50%,#0066FF 100%)", zIndex:0 }} />
                  <div style={{ position:"absolute", inset:0, borderRadius:"50%", border:"3px solid #0A0F1E", zIndex:1 }} />
                  <div style={{ width:isMobile?200:280, height:isMobile?200:280, borderRadius:"50%", overflow:"hidden", position:"relative", zIndex:2, boxShadow:"0 0 60px rgba(0,102,255,0.25),0 24px 60px rgba(0,0,0,0.6)" }}>
                    <img src="/founder.jpg" alt="Founder" style={{ width:"100%", height:"100%", objectFit:"cover", objectPosition:"top center" }} />
                  </div>
                  <div style={{ position:"absolute", bottom:12, right:isMobile?-2:-4, zIndex:3, background:"linear-gradient(135deg,#0066FF,#00C3FF)", borderRadius:10, padding:"5px 11px", border:"2px solid #0A0F1E", boxShadow:"0 4px 20px rgba(0,102,255,0.5)", display:"flex", alignItems:"center", gap:5 }}>
                    <img src="/trophy.png" alt="trophy" style={{ width:15, height:15, objectFit:"contain" }} />
                    <span style={{ fontSize:11, fontWeight:800, color:"#fff" }}>IELTS 9.0</span>
                  </div>
                </div>
                <div style={{ textAlign:"center" }}>
                  <div style={{ fontSize:isMobile?17:22, fontWeight:700, color:"#fff", marginBottom:6 }}>Shokhrukhmirzo Jumaniyozov</div>
                  <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:10 }}>
                    <div style={{ height:1, width:24, background:"rgba(255,255,255,0.15)" }} />
                    <span style={{ fontSize:11, fontWeight:500, color:"rgba(248,250,252,0.45)", letterSpacing:"0.12em", textTransform:"uppercase" }}>Founder</span>
                    <div style={{ height:1, width:24, background:"rgba(255,255,255,0.15)" }} />
                  </div>
                </div>
              </div>
              <div>
                <p style={{ fontSize:isMobile?15:18, color:"rgba(248,250,252,0.85)", lineHeight:1.85 }}>
                  A+ ACADEMY was founded in 2020 by Shokhrukhmirzo Jumaniyozov — the first person in Khorezm to achieve a band 9.0 IELTS score. He has taught thousands of students, many of whom have achieved outstanding results.
                </p>
              </div>
            </div>
          </FadeIn>

          {/* Video */}
          <FadeIn delay={0.15}>
            <div style={{ display:"grid", gridTemplateColumns:isMobile?"1fr":"1fr 1fr", gap:isMobile?"2rem":"3rem", alignItems:"center", marginBottom:isMobile?"3rem":"5rem" }}>
              <div>
                <p style={{ fontSize:isMobile?14:16, color:"rgba(248,250,252,0.85)", lineHeight:1.85 }}>
                  A+ Academy is dedicated to teaching English and IELTS preparation. Classes are conducted by the best instructors, with a strong emphasis on speaking skills. Every student is assigned a second tutor for faster and more effective learning.
                </p>
              </div>
              <div style={{ borderRadius:16, overflow:"hidden", border:"1px solid rgba(255,255,255,0.09)", aspectRatio:"16/9" }}>
                <iframe width="100%" height="100%" src="https://www.youtube.com/embed/aRRgADnv-yg?rel=0&modestbranding=1" title="A+ Academy" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen style={{ display:"block" }} />
              </div>
            </div>
          </FadeIn>

          {/* Facts */}
          <FadeIn delay={0.2}>
            <h3 style={{ fontSize:"clamp(1.4rem,3vw,2.2rem)", fontWeight:700, letterSpacing:"-0.02em", marginBottom:"1.5rem" }}>Facts About Us</h3>
          </FadeIn>
          <FadeIn delay={0.22}>
            <div style={{ display:"grid", gridTemplateColumns:isMobile?"repeat(2,1fr)":"repeat(5,1fr)", gap:"1px", marginBottom:isMobile?"3rem":"5rem", background:"rgba(255,255,255,0.07)", borderRadius:20, overflow:"hidden", border:"1px solid rgba(255,255,255,0.07)" }}>
              {[
                { val:"2",    label:"Branches",         img:"/branches.png" },
                { val:"100+", label:"Band 7.5–8 grads", img:"/graduate.png" },
                { val:"500+", label:"Band 7.0 grads",   img:"/graduate.png" },
                { val:"10",   label:"Teachers",         img:"/teacher.png"  },
                { val:"100+", label:"SAT 1300–1400",    img:"/sat_pen.png"  },
              ].map(({ val, label, img }, i)=>(
                <div key={label} style={{ background:"#0A0F1E", padding:isMobile?"1.1rem 0.75rem":"1.75rem 1.25rem", textAlign:"center", transition:"background 0.2s", ...(isMobile&&i===4?{gridColumn:"1 / -1"}:{}) }}
                  onMouseEnter={e=>e.currentTarget.style.background="rgba(0,102,255,0.06)"}
                  onMouseLeave={e=>e.currentTarget.style.background="#0A0F1E"}
                >
                  <img src={img} alt={label} style={{ width:isMobile?30:40, height:isMobile?30:40, objectFit:"contain", display:"block", margin:`0 auto ${isMobile?5:8}px` }} />
                  <div style={{ fontSize:isMobile?20:30, fontWeight:800, color:"#fff", letterSpacing:"-0.03em", lineHeight:1, marginBottom:6 }}>{val}</div>
                  <div style={{ fontSize:isMobile?10:11, color:"rgba(248,250,252,0.40)", lineHeight:1.5 }}>{label}</div>
                </div>
              ))}
            </div>
          </FadeIn>

          {/* What sets us apart */}
          <FadeIn delay={0.1}>
            <h3 style={{ fontSize:"clamp(1.4rem,3vw,2.2rem)", fontWeight:700, letterSpacing:"-0.02em", marginBottom:"0.5rem" }}>What sets us apart</h3>
            <p style={{ fontSize:14, color:"rgba(248,250,252,0.40)", marginBottom:"2rem", fontWeight:300 }}>Everything we do is designed around your success.</p>
          </FadeIn>
          <div style={{ display:"grid", gridTemplateColumns:isMobile?"1fr 1fr":"repeat(4,1fr)", gap:isMobile?"0.75rem":"1.25rem" }}>
            {[
              { img:"/darts.png",   title:"Quality Teaching", desc:"Carefully selected instructors — CELTA holders with Band 8.0–9.0 scores.", accent:"#0066FF" },
              { img:"/teacher.png", title:"Second Teacher",   desc:"A second teacher steps in at no extra cost whenever a student needs support.", accent:"#7c3aed" },
              { img:"/support.png", title:"Mock Exams",       desc:"Regular full mock exams that mirror the real test — building confidence.", accent:"#0891b2" },
              { img:"/online.png",  title:"Online Lessons",   desc:"Live interactive classes accessible from anywhere — same quality.", accent:"#059669" },
            ].map((item,i)=>(
              <FadeIn key={item.title} delay={i*0.07}>
                <div style={{ background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.07)", borderRadius:isMobile?14:20, padding:isMobile?"1.1rem 0.875rem":"1.75rem 1.5rem", height:"100%", position:"relative", overflow:"hidden", transition:"border-color 0.25s, transform 0.25s" }}
                  onMouseEnter={e=>{e.currentTarget.style.borderColor=`${item.accent}55`;e.currentTarget.style.transform="translateY(-3px)";}}
                  onMouseLeave={e=>{e.currentTarget.style.borderColor="rgba(255,255,255,0.07)";e.currentTarget.style.transform="translateY(0)";}}
                >
                  <div style={{ position:"absolute", top:0, left:"1rem", right:"1rem", height:2, background:`linear-gradient(90deg,${item.accent}00,${item.accent}cc,${item.accent}00)`, borderRadius:1 }} />
                  <img src={item.img} alt={item.title} style={{ width:isMobile?32:52, height:isMobile?32:52, objectFit:"contain", marginBottom:isMobile?"0.75rem":"1.25rem" }} />
                  <div style={{ fontSize:isMobile?12:15, fontWeight:700, color:"#fff", marginBottom:8, letterSpacing:"-0.01em" }}>{item.title}</div>
                  <div style={{ fontSize:isMobile?11:13, color:"rgba(248,250,252,0.50)", lineHeight:1.7 }}>{item.desc}</div>
                </div>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* TEAM */}
        <TeamSection />

        {/* RESULTS */}
        <ResultsSection onMoreResults={()=>setPage("results")} results={resultsData.results} />

        {/* COURSES */}
        <section id="courses" style={{ padding:isMobile?"3.5rem 0":"6rem 0" }}>
          <FadeIn delay={0.05}>
            <h2 style={{ fontSize:"clamp(1.6rem,4vw,2.8rem)", fontWeight:700, letterSpacing:"-0.02em", marginBottom:"0.5rem" }}>Our Courses</h2>
            <p style={{ fontSize:14, color:"rgba(248,250,252,0.40)", marginBottom:isMobile?"2rem":"3rem", fontWeight:300 }}>Choose the path that fits your goals.</p>
          </FadeIn>
          <div style={{ display:"grid", gridTemplateColumns:isMobile?"1fr":"repeat(2,1fr)", gap:isMobile?"0.875rem":"1.25rem" }}>
            {[
              { tag:"General English", sub:"& Pre-IELTS",  level:"A1 → B2",     desc:"From zero to exam-ready. Build a solid English foundation and progress through to Pre-IELTS level with focused grammar, vocabulary and communication skills." },
              { tag:"CEFR",            sub:"Certificate",  level:"All levels",   desc:"The English Proficiency Certificate accepted across Uzbekistan — recognised by local universities and employers as an official language qualification." },
              { tag:"IELTS",           sub:"Academic",     level:"B2+ required", desc:"Our flagship course. Taught by Band 8.0–9.0 certified instructors with weekly mock exams, dedicated speaking practice and a second teacher included." },
              { tag:"SAT",             sub:"Math · EBRW",  level:"Advanced",     desc:"Full SAT preparation covering Math and Evidence-Based Reading & Writing, with full-length mock exams every two weeks and expert-certified teachers." },
            ].map((c,i)=>(
              <FadeIn key={c.tag} delay={i*0.07}>
                <div style={{ background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.08)", borderRadius:isMobile?14:20, padding:isMobile?"1.25rem":"1.75rem", display:"flex", flexDirection:"column", position:"relative", overflow:"hidden", transition:"border-color 0.25s, transform 0.25s", height:"100%" }}
                  onMouseEnter={e=>{e.currentTarget.style.borderColor="rgba(0,150,255,0.35)";e.currentTarget.style.transform="translateY(-3px)";}}
                  onMouseLeave={e=>{e.currentTarget.style.borderColor="rgba(255,255,255,0.08)";e.currentTarget.style.transform="translateY(0)";}}
                >
                  <div style={{ position:"absolute", top:0, left:"1.5rem", right:"1.5rem", height:2, background:"linear-gradient(90deg,#0066FF00,#0066FFcc,#0066FF00)", borderRadius:1 }} />
                  <div style={{ marginBottom:"1rem" }}>
                    <div style={{ background:"rgba(0,102,255,0.15)", border:"1px solid rgba(0,150,255,0.25)", color:"#60c3ff", fontSize:11, fontWeight:700, padding:"4px 12px", borderRadius:100, display:"inline-block", marginBottom:5 }}>{c.tag}</div>
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                      <div style={{ fontSize:11, color:"rgba(248,250,252,0.35)" }}>{c.sub}</div>
                      <div style={{ fontSize:9, color:"rgba(248,250,252,0.22)", fontWeight:500, letterSpacing:"0.06em", textTransform:"uppercase" }}>{c.level}</div>
                    </div>
                  </div>
                  <p style={{ fontSize:isMobile?12:13, color:"rgba(248,250,252,0.58)", lineHeight:1.8, flex:1, marginBottom:"1.25rem" }}>{c.desc}</p>
                  <button onClick={()=>scrollTo("contact")} style={{ width:"100%", background:"transparent", border:"1px solid rgba(0,150,255,0.25)", color:"rgba(248,250,252,0.65)", padding:"10px", borderRadius:10, fontSize:13, fontWeight:500, cursor:"pointer", fontFamily:"'Outfit',sans-serif", transition:"background 0.2s, color 0.2s" }}
                    onMouseEnter={e=>{e.currentTarget.style.background="rgba(0,102,255,0.15)";e.currentTarget.style.color="#fff";}}
                    onMouseLeave={e=>{e.currentTarget.style.background="transparent";e.currentTarget.style.color="rgba(248,250,252,0.65)";}}
                  >Enroll Now</button>
                </div>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* BRANCHES */}
        <section id="location" style={{ padding:isMobile?"3.5rem 0":"6rem 0" }}>
          <FadeIn delay={0.05}><h2 style={{ fontSize:"clamp(1.6rem,4vw,2.6rem)", fontWeight:700, letterSpacing:"-0.02em", marginBottom:"0.875rem" }}>Our Branches</h2></FadeIn>
          <FadeIn delay={0.1}><p style={{ fontSize:15, color:"rgba(248,250,252,0.55)", lineHeight:1.7, fontWeight:300, marginBottom:"2rem" }}>Find the branch nearest to you.</p></FadeIn>
          <FadeIn delay={0.15}>
            <div style={{ display:"grid", gridTemplateColumns:isMobile?"1fr":"1fr 1fr", gap:"1rem" }}>
              {[
                { name:"Branch 1", src:"https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d11941.869484361288!2d60.6124584!3d41.5591284!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x41dfc91a8bd6f945%3A0x2edd892acec84ef3!2sA%2B%20Academy!5e0!3m2!1sen!2s!4v1773518952131!5m2!1sen!2s" },
                { name:"Branch 2", src:"https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d11941.869484361288!2d60.6124584!3d41.5591284!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x41dfc91a8bd6f945%3A0x2edd892acec84ef3!2sA%2B%20Academy!5e0!3m2!1sen!2s!4v1773518952131!5m2!1sen!2s" },
              ].map(branch=>(
                <div key={branch.name} style={{ borderRadius:16, overflow:"hidden", border:"1px solid rgba(255,255,255,0.09)" }}>
                  <div style={{ padding:"0.75rem 1.1rem", background:"rgba(255,255,255,0.03)", borderBottom:"1px solid rgba(255,255,255,0.07)", display:"flex", alignItems:"center", gap:8 }}>
                    <div style={{ width:7, height:7, borderRadius:"50%", background:"linear-gradient(135deg,#0066FF,#00C3FF)" }} />
                    <span style={{ fontSize:13, fontWeight:600, color:"rgba(248,250,252,0.75)" }}>{branch.name}</span>
                  </div>
                  <div style={{ height:isMobile?220:320 }}>
                    <iframe src={branch.src} width="100%" height="100%" style={{ border:0, display:"block", filter:"invert(90%) hue-rotate(180deg)" }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title={branch.name} />
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </section>

        {/* CONTACT */}
        <section id="contact" style={{ padding:isMobile?"3.5rem 0 6rem":"6rem 0" }}>
          <ContactForm inputStyle={inputStyle} />
        </section>

      </div>

      {/* FOOTER */}
      <footer style={{ borderTop:"1px solid rgba(255,255,255,0.09)", padding:isMobile?"1.5rem 1rem calc(1.5rem + 64px)":"2rem", textAlign:"center", fontSize:13, color:"rgba(248,250,252,0.35)" }}>
        <p style={{ margin:0 }}>© 2025 A+ Academy. All rights reserved.</p>
      </footer>

      </>}
    </div>
  );
}