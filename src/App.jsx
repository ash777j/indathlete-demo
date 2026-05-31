import { useState, useEffect, useRef } from "react";
import {
  AreaChart, Area, LineChart, Line, BarChart, Bar, RadarChart, Radar,
  PolarGrid, PolarAngleAxis, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer
} from "recharts";
import {
  Zap, Trophy, Target, Users, Play, Activity, Brain, Dumbbell, Heart,
  Star, Check, Camera, Shield, Video, Calendar, Bell, MessageSquare,
  Search, Plus, ArrowRight, Flame, Moon, Home, Award, ChevronRight, TrendingUp
} from "lucide-react";

// ─── DESIGN SYSTEM ──────────────────────────────────────────────────────────
const BG        = '#030c1a';
const NAVY      = '#06122a';
const GLASS     = 'rgba(8,22,60,0.55)';
const GLASS_LT  = 'rgba(14,34,80,0.45)';
const BORDER    = 'rgba(255,255,255,0.10)';
const BORDER_B  = 'rgba(80,140,255,0.25)';
const BLUE      = '#4080ff';
const BLUE_LT   = '#80aaff';
const BLUE_GLOW = 'rgba(64,128,255,0.32)';
const BLUE_DIM  = 'rgba(64,128,255,0.14)';
const GREEN     = '#34d399';
const AMBER     = '#fbbf24';
const ROSE      = '#f87171';
const MUTED     = 'rgba(255,255,255,0.48)';
const DIM       = 'rgba(255,255,255,0.22)';

// ─── GLASS CARD STYLE ───────────────────────────────────────────────────────
const GC = (extra = {}) => ({
  background: GLASS,
  backdropFilter: 'blur(28px)',
  WebkitBackdropFilter: 'blur(28px)',
  border: `1px solid ${BORDER}`,
  borderRadius: 20,
  boxShadow: `0 1px 0 rgba(255,255,255,0.11) inset, 0 24px 56px rgba(0,4,20,0.55)`,
  ...extra,
});

// ─── MOCK DATA ───────────────────────────────────────────────────────────────
const weeklyMetrics = [
  { day:'Mon', perf:82, recovery:75, nutrition:88 },
  { day:'Tue', perf:90, recovery:82, nutrition:85 },
  { day:'Wed', perf:76, recovery:68, nutrition:90 },
  { day:'Thu', perf:94, recovery:88, nutrition:92 },
  { day:'Fri', perf:87, recovery:74, nutrition:86 },
  { day:'Sat', perf:72, recovery:92, nutrition:94 },
  { day:'Sun', perf:65, recovery:96, nutrition:78 },
];
const progressData = [
  { week:'W1', speed:65, strength:70, endurance:62 },
  { week:'W2', speed:70, strength:73, endurance:67 },
  { week:'W3', speed:74, strength:77, endurance:72 },
  { week:'W4', speed:79, strength:82, endurance:76 },
  { week:'W5', speed:83, strength:85, endurance:81 },
  { week:'W6', speed:88, strength:89, endurance:86 },
];
const radarData = [
  { metric:'Speed',       A:87 }, { metric:'Strength', A:82 },
  { metric:'Endurance',   A:79 }, { metric:'Agility',  A:85 },
  { metric:'Flexibility', A:71 }, { metric:'Recovery', A:88 },
];
const athleteList = [
  { id:1, name:'Arjun Sharma', sport:'Cricket',   level:'Advanced',     score:87, state:'Maharashtra', status:'Active',  initials:'AS' },
  { id:2, name:'Priya Nair',   sport:'Athletics', level:'Professional', score:92, state:'Kerala',       status:'Active',  initials:'PN' },
  { id:3, name:'Rohit Verma',  sport:'Football',  level:'Intermediate', score:74, state:'Delhi',        status:'Review',  initials:'RV' },
  { id:4, name:'Ananya Singh', sport:'Badminton', level:'Advanced',     score:88, state:'UP',           status:'Active',  initials:'AS' },
  { id:5, name:'Karan Mehta',  sport:'Wrestling', level:'Professional', score:91, state:'Haryana',      status:'Injured', initials:'KM' },
];
const features = [
  { icon:Brain,    title:'AI Performance Analysis', desc:'ML models decode your biomechanics, movement patterns, and metrics to deliver elite-level insights tailored to your sport.', color:BLUE },
  { icon:Video,    title:'Video Motion Analysis',   desc:'Upload training footage for AI-powered technique breakdown and frame-by-frame feedback from certified coaches.',              color:BLUE_LT },
  { icon:Activity, title:'Biometric Tracking',      desc:'Monitor HRV, sleep quality, recovery scores, and 20+ performance biomarkers refreshed in real-time every day.',            color:GREEN },
  { icon:Users,    title:'Elite Coaching Network',  desc:'Access certified sports scientists and ex-professional athletes for fully personalised sessions anywhere in India.',          color:AMBER },
  { icon:Target,   title:'Goal-Based Training',     desc:'AI-generated training plans that adapt every week based on progress, recovery status, and upcoming competition schedule.',   color:BLUE },
  { icon:Shield,   title:'Injury Prevention',       desc:'Predictive risk scoring and smart load management keep you training at full intensity while staying protected from harm.',    color:GREEN },
];
const testimonials = [
  { name:'Vikas Rajput', sport:'Cricket – Ranji Trophy',   quote:'My sprint time dropped 0.4s in 8 weeks. The AI analysis and daily recovery scores completely changed how I train.',    score:94, initials:'VR' },
  { name:'Deepa Menon',  sport:'Athletics – 400m Hurdles', quote:'The video analysis caught technical flaws in my hurdling that coaches had missed for years. Genuinely game changing.',  score:97, initials:'DM' },
  { name:'Sameer Khan',  sport:'Football – I-League',      quote:'From nutrition planning to mental conditioning — IndAthlete covers everything a serious footballer needs at the top.', score:91, initials:'SK' },
];
const todayWorkouts = [
  { time:'6:00 AM',  name:'Sprint Intervals',      type:'Speed',    duration:'45 min', intensity:95, done:true  },
  { time:'8:30 AM',  name:'Upper Body Strength',   type:'Strength', duration:'60 min', intensity:85, done:true  },
  { time:'12:00 PM', name:'Mobility & Flexibility',type:'Recovery', duration:'30 min', intensity:40, done:false },
  { time:'4:00 PM',  name:'Cricket Skill Drills',  type:'Skill',    duration:'90 min', intensity:70, done:false },
  { time:'7:00 PM',  name:'Foam Roll + Cool Down', type:'Recovery', duration:'20 min', intensity:25, done:false },
];
const SPORTS = ['Cricket','Football','Athletics','Badminton','Wrestling','Kabaddi','Hockey','Swimming','Tennis','Volleyball'];
const STATES  = ['Andhra Pradesh','Delhi','Haryana','Karnataka','Kerala','Maharashtra','Punjab','Rajasthan','Tamil Nadu','Telangana','Uttar Pradesh','West Bengal'];
const GOALS   = ['Increase Speed','Improve Strength','Improve Endurance','Improve Skill','Faster Recovery','Fat Loss','Athletic Performance'];

// ─── STARFIELD ────────────────────────────────────────────────────────────────
function StarField() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const draw = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < 220; i++) {
        const x  = Math.random() * canvas.width;
        const y  = Math.random() * canvas.height;
        const r  = Math.random() * 1.3 + 0.15;
        const op = Math.random() * 0.65 + 0.15;
        const blue = Math.random() > 0.72;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fillStyle = blue ? `rgba(130,180,255,${op})` : `rgba(255,255,255,${op})`;
        ctx.fill();
      }
    };
    draw();
    window.addEventListener('resize', draw);
    return () => window.removeEventListener('resize', draw);
  }, []);
  return (
    <canvas ref={ref} style={{ position:'fixed', inset:0, width:'100%', height:'100%', pointerEvents:'none', zIndex:0 }} />
  );
}

// ─── LIGHT BEAM ───────────────────────────────────────────────────────────────
function LightBeam({ yPct = '42%' }) {
  return (
    <>
      {/* vertical shaft */}
      <div style={{ position:'absolute', left:'50%', top:0, bottom:0, width:1, transform:'translateX(-50%)', background:`linear-gradient(to bottom, transparent 0%, ${BLUE}b0 28%, #c8d8ff 48%, ${BLUE}b0 66%, transparent 100%)`, boxShadow:`0 0 70px 36px ${BLUE_GLOW}`, pointerEvents:'none', zIndex:1 }} />
      {/* horizontal shaft */}
      <div style={{ position:'absolute', left:0, right:0, top:yPct, height:1, background:`linear-gradient(to right, transparent 0%, ${BLUE}80 30%, #d0e4ff 50%, ${BLUE}80 70%, transparent 100%)`, boxShadow:`0 0 50px 28px ${BLUE_GLOW}`, pointerEvents:'none', zIndex:1 }} />
      {/* center burst */}
      <div style={{ position:'absolute', left:'50%', top:yPct, transform:'translate(-50%,-50%)', width:480, height:480, background:`radial-gradient(circle, rgba(200,220,255,0.22) 0%, ${BLUE}18 35%, transparent 65%)`, borderRadius:'50%', pointerEvents:'none', zIndex:1 }} />
    </>
  );
}

// ─── SHARED COMPONENTS ───────────────────────────────────────────────────────
const GlassCard = ({ children, style = {}, onClick, onMouseEnter, onMouseLeave }) => (
  <div onClick={onClick} onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave}
    style={{ ...GC(), cursor: onClick ? 'pointer' : 'default', ...style }}>
    {children}
  </div>
);

const GradText = ({ children }) => (
  <span style={{ background:`linear-gradient(135deg, ${BLUE_LT} 0%, #ffffff 60%)`, WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>
    {children}
  </span>
);

const Pill = ({ children, color = BLUE }) => (
  <span style={{ background:`${color}18`, border:`1px solid ${color}38`, color, borderRadius:999, padding:'4px 14px', fontSize:11, fontWeight:700, letterSpacing:'0.08em', textTransform:'uppercase', display:'inline-flex', alignItems:'center', gap:5 }}>
    {children}
  </span>
);

const CircularScore = ({ score, size = 120, stroke = 7, label = 'SCORE' }) => {
  const r = (size - stroke) / 2, circ = 2 * Math.PI * r, fill = (score / 100) * circ;
  return (
    <div style={{ position:'relative', width:size, height:size, display:'inline-flex', alignItems:'center', justifyContent:'center' }}>
      <svg width={size} height={size} style={{ transform:'rotate(-90deg)', position:'absolute' }}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth={stroke} />
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={BLUE} strokeWidth={stroke}
          strokeDasharray={`${fill} ${circ}`} strokeLinecap="round"
          style={{ filter:`drop-shadow(0 0 8px ${BLUE})`, transition:'stroke-dasharray 0.7s ease' }} />
      </svg>
      <div style={{ position:'absolute', textAlign:'center' }}>
        <div style={{ fontSize:size/4.2, fontWeight:700, fontFamily:'Sora, Orbitron, monospace', color:'#fff', lineHeight:1 }}>{score}</div>
        <div style={{ fontSize:8, color:MUTED, letterSpacing:'0.14em', marginTop:2 }}>{label}</div>
      </div>
    </div>
  );
};

const Bar2 = ({ value, color = BLUE, h = 5 }) => (
  <div style={{ height:h, background:'rgba(255,255,255,0.07)', borderRadius:999 }}>
    <div style={{ height:'100%', width:`${value}%`, background:`linear-gradient(90deg, ${color}, ${color}aa)`, borderRadius:999, boxShadow:`0 0 10px ${color}60`, transition:'width 0.7s ease' }} />
  </div>
);

const tipStyle = { contentStyle:{ background:'rgba(6,14,40,0.95)', border:`1px solid ${BORDER}`, borderRadius:12, fontSize:11, color:'#fff' } };

// ─── NAVBAR ───────────────────────────────────────────────────────────────────
function Navbar({ page, setPage }) {
  const [sc, setSc] = useState(false);
  useEffect(() => {
    const h = () => setSc(window.scrollY > 30);
    window.addEventListener('scroll', h); return () => window.removeEventListener('scroll', h);
  }, []);
  return (
    <nav style={{ position:'fixed', top:0, left:0, right:0, zIndex:1000, padding:'14px 2rem', display:'flex', alignItems:'center', justifyContent:'space-between', background: sc ? 'rgba(3,12,26,0.85)' : 'transparent', backdropFilter: sc ? 'blur(24px)' : 'none', borderBottom: sc ? `1px solid ${BORDER}` : 'none', transition:'all 0.35s' }}>

      {/* Logo */}
      <div onClick={() => setPage('home')} style={{ display:'flex', alignItems:'center', gap:9, cursor:'pointer' }}>
        <div style={{ width:34, height:34, borderRadius:10, background:`linear-gradient(135deg, ${BLUE}, #1a4fbf)`, display:'flex', alignItems:'center', justifyContent:'center', boxShadow:`0 0 18px ${BLUE_GLOW}` }}>
          <Zap size={17} color="#fff" fill="#fff" />
        </div>
        <span style={{ fontWeight:700, fontSize:17, fontFamily:'Sora, sans-serif', letterSpacing:'-0.02em', color:'#fff' }}>IndAthlete</span>
      </div>

      {/* Pill nav group */}
      <div style={{ ...GC({ borderRadius:999, padding:'5px 6px', display:'flex', gap:2 }) }}>
        {[['Home','home'],['Dashboard','dashboard'],['Coach Panel','coach'],['Features','home']].map(([lbl, id]) => (
          <button key={lbl} onClick={() => setPage(id)} style={{ background: page===id ? BLUE_DIM : 'transparent', border:`1px solid ${page===id ? BORDER_B : 'transparent'}`, color: page===id ? '#fff' : MUTED, borderRadius:999, padding:'6px 18px', cursor:'pointer', fontSize:13, fontWeight:500, transition:'all 0.2s', fontFamily:'inherit' }}>
            {lbl}
          </button>
        ))}
      </div>

      {/* CTA */}
      <button onClick={() => setPage('onboard')} style={{ background:BLUE, border:'none', color:'#fff', borderRadius:999, padding:'9px 22px', cursor:'pointer', fontSize:13, fontWeight:700, fontFamily:'inherit', boxShadow:`0 0 26px ${BLUE_GLOW}, 0 0 0 1px ${BLUE}40 inset` }}>
        Get Started
      </button>
    </nav>
  );
}

// ─── HERO ─────────────────────────────────────────────────────────────────────
function HeroSection({ setPage }) {
  return (
    <section style={{ position:'relative', minHeight:'100vh', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', overflow:'hidden', paddingTop:80 }}>
      <LightBeam yPct="52%" />

      <div style={{ position:'relative', zIndex:2, textAlign:'center', padding:'0 2rem', maxWidth:780, width:'100%', animation:'fadeUp 0.8s ease forwards' }}>
        {/* Top pill badge */}
        <Pill color={BLUE}><Zap size={10} fill={BLUE} /> India's #1 Sports Performance Platform</Pill>

        <h1 style={{ marginTop:24, fontSize:'clamp(2.8rem,5.5vw,4.4rem)', fontWeight:800, fontFamily:'Sora, sans-serif', lineHeight:1.06, letterSpacing:'-0.03em', color:'#fff' }}>
          <GradText>Unlock Elite Athlete</GradText><br />Performance
        </h1>
        <p style={{ marginTop:18, fontSize:16, color:MUTED, lineHeight:1.75, maxWidth:520, margin:'18px auto 0' }}>
          AI-assisted training, performance analytics, recovery tracking, and personalised coaching for the next generation of Indian athletes.
        </p>

        {/* CTA row */}
        <div style={{ display:'flex', gap:12, justifyContent:'center', marginTop:34, flexWrap:'wrap' }}>
          <button onClick={() => setPage('onboard')} style={{ background:BLUE, border:'none', color:'#fff', borderRadius:999, padding:'14px 30px', fontSize:15, fontWeight:700, cursor:'pointer', fontFamily:'inherit', boxShadow:`0 0 32px ${BLUE_GLOW}, 0 0 0 1px ${BLUE}40 inset`, display:'flex', alignItems:'center', gap:8 }}>
            <Zap size={15} fill="#fff" /> Start Assessment
          </button>
          <button onClick={() => setPage('dashboard')} style={{ ...GC({ borderRadius:999, padding:'14px 30px', border:`1px solid ${BORDER_B}` }), background:'rgba(64,128,255,0.10)', color:'#fff', fontSize:15, fontWeight:600, cursor:'pointer', fontFamily:'inherit', display:'flex', alignItems:'center', gap:8 }}>
            Explore Dashboard <ArrowRight size={15} />
          </button>
        </div>

        {/* Counters */}
        <div style={{ display:'flex', gap:36, justifyContent:'center', marginTop:44 }}>
          {[['500+','Athletes'],['50+','Coaches'],['15+','Sports'],['95%','Success Rate']].map(([n,l]) => (
            <div key={l} style={{ textAlign:'center' }}>
              <div style={{ fontSize:24, fontWeight:800, fontFamily:'Sora, sans-serif', color:'#fff', lineHeight:1 }}>{n}</div>
              <div style={{ fontSize:11, color:MUTED, marginTop:4, letterSpacing:'0.04em' }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Dashboard preview card */}
      <div style={{ position:'relative', zIndex:2, width:'100%', maxWidth:820, margin:'60px auto 0', padding:'0 2rem 80px', animation:'fadeUp 0.8s 0.25s ease both' }}>
        <GlassCard style={{ padding:0, overflow:'hidden', border:`1px solid ${BORDER_B}` }}>
          {/* fake top bar */}
          <div style={{ padding:'12px 20px', borderBottom:`1px solid ${BORDER}`, display:'flex', alignItems:'center', gap:10 }}>
            <div style={{ display:'flex', gap:6 }}>
              {['#ff5f57','#ffbd2e','#28ca42'].map(c => <div key={c} style={{ width:11, height:11, borderRadius:'50%', background:c }} />)}
            </div>
            <div style={{ flex:1, background:'rgba(255,255,255,0.05)', border:`1px solid ${BORDER}`, borderRadius:6, padding:'4px 14px', fontSize:11, color:MUTED, textAlign:'center' }}>indathlete.com/dashboard</div>
            <Pill color={GREEN}><span style={{ width:6, height:6, background:GREEN, borderRadius:'50%', display:'inline-block' }} /> AI Live</Pill>
          </div>

          {/* Fake dashboard body */}
          <div style={{ display:'grid', gridTemplateColumns:'180px 1fr', minHeight:280 }}>
            {/* Fake sidebar */}
            <div style={{ borderRight:`1px solid ${BORDER}`, padding:'16px 12px' }}>
              <div style={{ fontSize:12, fontWeight:700, color:BLUE, marginBottom:14, display:'flex', alignItems:'center', gap:6 }}><Zap size={12} fill={BLUE} /> IndAthlete</div>
              {[['Dashboard',true],['Training',false],['Nutrition',false],['Recovery',false],['Analysis',false]].map(([l,a]) => (
                <div key={l} style={{ display:'flex', alignItems:'center', gap:8, padding:'7px 10px', borderRadius:8, marginBottom:3, background: a ? BLUE_DIM : 'transparent', color: a ? '#fff' : MUTED, fontSize:12, fontWeight: a?600:400 }}>
                  <div style={{ width:4, height:4, borderRadius:'50%', background: a?BLUE:'transparent', boxShadow: a?`0 0 6px ${BLUE}`:'none' }} />{l}
                </div>
              ))}
            </div>

            {/* Fake main */}
            <div style={{ padding:16 }}>
              <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:10, marginBottom:14 }}>
                {[['Performance Score','94',BLUE,Trophy],['Training Streak','12 days',AMBER,Flame],['Recovery','88%',GREEN,Heart]].map(([l,v,c,I]) => (
                  <div key={l} style={{ ...GC({ borderRadius:12, padding:'12px 14px', border:`1px solid ${c}22` }) }}>
                    <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start' }}>
                      <div>
                        <div style={{ fontSize:9, color:MUTED, letterSpacing:'0.07em', textTransform:'uppercase', marginBottom:4 }}>{l}</div>
                        <div style={{ fontSize:18, fontWeight:800, fontFamily:'Sora, monospace', color:c }}>{v}</div>
                      </div>
                      <I size={14} color={c} />
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ ...GC({ borderRadius:12, padding:'14px 16px' }) }}>
                <div style={{ fontSize:11, fontWeight:600, marginBottom:10, color:'rgba(255,255,255,0.8)' }}>Weekly Performance</div>
                <div style={{ height:90 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={weeklyMetrics}>
                      <defs>
                        <linearGradient id="hf" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor={BLUE} stopOpacity={0.3} />
                          <stop offset="100%" stopColor={BLUE} stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <Area type="monotone" dataKey="perf" stroke={BLUE} strokeWidth={2} fill="url(#hf)" dot={false} />
                      <Tooltip {...tipStyle} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}

// ─── FEATURES ────────────────────────────────────────────────────────────────
function FeaturesSection() {
  return (
    <section style={{ padding:'100px 2rem', maxWidth:1200, margin:'0 auto', position:'relative', zIndex:2 }}>
      <div style={{ textAlign:'center', marginBottom:56 }}>
        <Pill color={BLUE_LT}><Star size={10} /> Why IndAthlete</Pill>
        <h2 style={{ marginTop:18, fontSize:'clamp(2rem,3.5vw,3rem)', fontWeight:800, fontFamily:'Sora, sans-serif', lineHeight:1.1, letterSpacing:'-0.025em', color:'#fff' }}>
          Do less guessing.<br /><GradText>Get more performance.</GradText>
        </h2>
        <p style={{ marginTop:14, color:MUTED, maxWidth:500, margin:'14px auto 0', fontSize:15, lineHeight:1.7 }}>
          Everything a serious Indian athlete needs — under one elite platform.
        </p>
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(300px, 1fr))', gap:1, border:`1px solid ${BORDER}`, borderRadius:24, overflow:'hidden' }}>
        {features.map((f, i) => {
          const [hov, setHov] = useState(false);
          return (
            <div key={i}
              onMouseEnter={() => setHov(true)}
              onMouseLeave={() => setHov(false)}
              style={{ padding:'32px 28px', background: hov ? 'rgba(64,128,255,0.08)' : 'rgba(6,14,40,0.55)', borderRight: (i%3!==2) ? `1px solid ${BORDER}` : 'none', borderBottom: i < 3 ? `1px solid ${BORDER}` : 'none', backdropFilter:'blur(20px)', transition:'background 0.3s' }}
            >
              <div style={{ width:46, height:46, borderRadius:14, background:`${f.color}18`, border:`1px solid ${f.color}30`, display:'flex', alignItems:'center', justifyContent:'center', marginBottom:18 }}>
                <f.icon size={22} color={f.color} />
              </div>
              <h3 style={{ fontSize:16, fontWeight:700, fontFamily:'Sora, sans-serif', marginBottom:10, color:'#fff' }}>{f.title}</h3>
              <p style={{ fontSize:14, color:MUTED, lineHeight:1.65 }}>{f.desc}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

// ─── TESTIMONIALS ─────────────────────────────────────────────────────────────
function TestimonialsSection() {
  return (
    <section style={{ padding:'80px 2rem', position:'relative', zIndex:2 }}>
      <div style={{ maxWidth:1200, margin:'0 auto' }}>
        <div style={{ textAlign:'center', marginBottom:48 }}>
          <Pill color={GREEN}><Award size={10} /> Athlete Stories</Pill>
          <h2 style={{ marginTop:18, fontSize:'clamp(1.8rem,3vw,2.6rem)', fontWeight:800, fontFamily:'Sora, sans-serif', color:'#fff', letterSpacing:'-0.025em' }}>
            Trusted by India's <GradText>Best Athletes</GradText>
          </h2>
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(290px,1fr))', gap:16 }}>
          {testimonials.map((t,i) => (
            <GlassCard key={i} style={{ padding:28, position:'relative' }}>
              <div style={{ position:'absolute', top:22, right:22 }}>
                <CircularScore score={t.score} size={58} stroke={5} label="SCORE" />
              </div>
              <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:16 }}>
                <div style={{ width:44, height:44, borderRadius:'50%', background:`linear-gradient(135deg, ${BLUE}80, #1a3080)`, display:'flex', alignItems:'center', justifyContent:'center', fontWeight:700, fontSize:14, color:'#fff', boxShadow:`0 0 16px ${BLUE_GLOW}` }}>{t.initials}</div>
                <div>
                  <div style={{ fontWeight:700, fontSize:15, fontFamily:'Sora, sans-serif', color:'#fff' }}>{t.name}</div>
                  <div style={{ fontSize:12, color:MUTED }}>{t.sport}</div>
                </div>
              </div>
              <div style={{ display:'flex', gap:2, marginBottom:14 }}>
                {[1,2,3,4,5].map(s => <Star key={s} size={13} color={AMBER} fill={AMBER} />)}
              </div>
              <p style={{ fontSize:14, color:'rgba(255,255,255,0.72)', lineHeight:1.7, fontStyle:'italic' }}>"{t.quote}"</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── LANDING PAGE ─────────────────────────────────────────────────────────────
function LandingPage({ setPage }) {
  return (
    <div style={{ position:'relative' }}>
      <HeroSection setPage={setPage} />

      {/* Partner strip */}
      <div style={{ position:'relative', zIndex:2, padding:'40px 2rem', borderTop:`1px solid ${BORDER}`, borderBottom:`1px solid ${BORDER}`, background:'rgba(4,10,24,0.6)', backdropFilter:'blur(12px)' }}>
        <div style={{ maxWidth:1000, margin:'0 auto', textAlign:'center' }}>
          <div style={{ fontSize:12, color:DIM, letterSpacing:'0.12em', textTransform:'uppercase', marginBottom:20 }}>Trusted by top academies across India</div>
          <div style={{ display:'flex', gap:40, justifyContent:'center', flexWrap:'wrap', alignItems:'center' }}>
            {['BCCI Academy','Sports Authority India','Inspire Institute','JSW Sports','Abhinav Bindra FPC'].map(p => (
              <span key={p} style={{ fontSize:13, fontWeight:600, color:DIM, letterSpacing:'0.02em' }}>{p}</span>
            ))}
          </div>
        </div>
      </div>

      <FeaturesSection />
      <TestimonialsSection />

      {/* CTA section */}
      <section style={{ padding:'100px 2rem', textAlign:'center', position:'relative', zIndex:2 }}>
        <div style={{ position:'absolute', left:'50%', top:'50%', transform:'translate(-50%,-50%)', width:600, height:400, background:`radial-gradient(ellipse, ${BLUE}20 0%, transparent 65%)`, pointerEvents:'none' }} />
        <div style={{ maxWidth:660, margin:'0 auto', position:'relative' }}>
          <Pill color={BLUE}><Zap size={10} /> Ready to level up?</Pill>
          <h2 style={{ marginTop:20, fontSize:'clamp(2rem,3.5vw,3rem)', fontWeight:800, fontFamily:'Sora, sans-serif', color:'#fff', lineHeight:1.1, letterSpacing:'-0.025em' }}>
            Train like an elite.<br /><GradText>Perform like a champion.</GradText>
          </h2>
          <p style={{ color:MUTED, margin:'18px auto', maxWidth:440, fontSize:15 }}>Join 500+ Indian athletes already using IndAthlete to unlock their full potential.</p>
          <button onClick={() => setPage('onboard')} style={{ marginTop:20, background:BLUE, border:'none', color:'#fff', borderRadius:999, padding:'16px 44px', fontSize:16, fontWeight:700, cursor:'pointer', fontFamily:'inherit', boxShadow:`0 0 40px ${BLUE_GLOW}` }}>
            Start Your Free Assessment →
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ position:'relative', zIndex:2, borderTop:`1px solid ${BORDER}`, padding:'32px 2rem', background:'rgba(3,9,20,0.8)' }}>
        <div style={{ maxWidth:1200, margin:'0 auto', display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:16 }}>
          <div style={{ display:'flex', alignItems:'center', gap:9 }}>
            <div style={{ width:30, height:30, borderRadius:8, background:BLUE, display:'flex', alignItems:'center', justifyContent:'center', boxShadow:`0 0 14px ${BLUE_GLOW}` }}><Zap size={13} color="#fff" fill="#fff" /></div>
            <span style={{ fontWeight:700, fontFamily:'Sora, sans-serif', fontSize:15 }}>IndAthlete</span>
          </div>
          <div style={{ color:MUTED, fontSize:13 }}>© 2025 IndAthlete · Empowering Indian Athletes with Elite Sports Science.</div>
          <div style={{ display:'flex', gap:18 }}>
            {['Instagram','Twitter','YouTube','LinkedIn'].map(s => (
              <span key={s} style={{ fontSize:13, color:MUTED, cursor:'pointer', transition:'color 0.2s' }}
                onMouseEnter={e=>e.target.style.color='#fff'} onMouseLeave={e=>e.target.style.color=MUTED}>{s}</span>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}

// ─── ONBOARDING ───────────────────────────────────────────────────────────────
function OnboardingPage({ setPage }) {
  const [step, setStep] = useState(1);
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({ name:'',age:'',gender:'',state:'',city:'',sport:'',experience:'',level:'',height:'',weight:'',dominant:'',goals:[],photoName:'',videoName:'' });
  const upd = (k,v) => setForm(f => ({ ...f, [k]:v }));
  const toggleGoal = g => setForm(f => ({ ...f, goals: f.goals.includes(g) ? f.goals.filter(x=>x!==g) : [...f.goals,g] }));

  const inp = { width:'100%', background:'rgba(6,16,42,0.7)', border:`1px solid ${BORDER}`, color:'#fff', borderRadius:12, padding:'12px 14px', fontSize:14, outline:'none', fontFamily:'inherit', backdropFilter:'blur(10px)' };
  const lbl = t => <label style={{ display:'block', fontSize:11, color:MUTED, marginBottom:6, letterSpacing:'0.08em', textTransform:'uppercase', fontFamily:'Sora, sans-serif' }}>{t}</label>;

  if (done) {
    const score = 78 + Math.floor(Math.random()*18);
    return (
      <div style={{ minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', padding:'100px 2rem', position:'relative', zIndex:2 }}>
        <div style={{ maxWidth:460, width:'100%', textAlign:'center', animation:'fadeUp 0.6s ease' }}>
          <div style={{ fontSize:52, marginBottom:14 }}>🎉</div>
          <Pill color={GREEN}>Profile Created!</Pill>
          <h2 style={{ marginTop:16, fontSize:'2rem', fontWeight:800, fontFamily:'Sora, sans-serif', color:'#fff' }}>
            Welcome, <GradText>{form.name||'Athlete'}!</GradText>
          </h2>
          <GlassCard style={{ marginTop:24, padding:28 }}>
            <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:18 }}>
              <div style={{ width:80, height:80, borderRadius:'50%', background:`linear-gradient(135deg, ${BLUE}80, #1a3080)`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:28, fontWeight:800, color:'#fff', boxShadow:`0 0 36px ${BLUE_GLOW}` }}>
                {(form.name||'A')[0].toUpperCase()}
              </div>
              <CircularScore score={score} size={130} />
              <div style={{ width:'100%', display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, textAlign:'left' }}>
                {[['Sport',form.sport||'—'],['Level',form.level||'—'],['State',form.state||'—'],['Goals',`${form.goals.length} set`]].map(([k,v]) => (
                  <div key={k} style={{ background:'rgba(6,16,42,0.6)', border:`1px solid ${BORDER}`, borderRadius:12, padding:'12px 14px' }}>
                    <div style={{ fontSize:9, color:MUTED, marginBottom:3, textTransform:'uppercase', letterSpacing:'0.08em' }}>{k}</div>
                    <div style={{ fontSize:14, fontWeight:700, color:'#fff' }}>{v}</div>
                  </div>
                ))}
              </div>
              <div style={{ width:'100%', display:'flex', gap:10 }}>
                <button onClick={() => setPage('dashboard')} style={{ flex:1, background:BLUE, border:'none', color:'#fff', borderRadius:12, padding:'13px', fontSize:14, fontWeight:700, cursor:'pointer', fontFamily:'inherit', boxShadow:`0 0 22px ${BLUE_GLOW}` }}>Go to Dashboard</button>
                <button onClick={() => { setDone(false); setStep(1); }} style={{ flex:1, background:'rgba(255,255,255,0.05)', border:`1px solid ${BORDER}`, color:'#fff', borderRadius:12, padding:'13px', fontSize:14, cursor:'pointer', fontFamily:'inherit' }}>New Athlete</button>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight:'100vh', padding:'100px 2rem 80px', display:'flex', flexDirection:'column', alignItems:'center', position:'relative', zIndex:2 }}>
      <div style={{ maxWidth:560, width:'100%' }}>
        <div style={{ textAlign:'center', marginBottom:36 }}>
          <Pill color={BLUE}>Athlete Onboarding</Pill>
          <h2 style={{ marginTop:14, fontSize:'1.9rem', fontWeight:800, fontFamily:'Sora, sans-serif', color:'#fff' }}>
            {['Personal Info','Physical Stats','Your Goals','Upload Media'][step-1]}
          </h2>
          <div style={{ marginTop:20, display:'flex', gap:6 }}>
            {[1,2,3,4].map(s => (
              <div key={s} style={{ flex:1, height:3, borderRadius:999, background: s<=step ? BLUE : 'rgba(255,255,255,0.08)', boxShadow: s<=step ? `0 0 10px ${BLUE_GLOW}` : 'none', transition:'all 0.35s' }} />
            ))}
          </div>
          <div style={{ marginTop:7, fontSize:12, color:MUTED }}>Step {step} of 4</div>
        </div>

        <GlassCard style={{ padding:32 }}>

          {step===1 && (
            <div style={{ display:'grid', gap:14 }}>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}>
                <div>{lbl('Full Name')}<input value={form.name} onChange={e=>upd('name',e.target.value)} placeholder="Arjun Sharma" style={inp} /></div>
                <div>{lbl('Age')}<input value={form.age} onChange={e=>upd('age',e.target.value)} type="number" placeholder="21" style={inp} /></div>
              </div>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}>
                <div>{lbl('Gender')}
                  <select value={form.gender} onChange={e=>upd('gender',e.target.value)} style={inp}>
                    <option value="">Select</option><option>Male</option><option>Female</option><option>Other</option>
                  </select>
                </div>
                <div>{lbl('Sport')}
                  <select value={form.sport} onChange={e=>upd('sport',e.target.value)} style={inp}>
                    <option value="">Select sport</option>{SPORTS.map(s=><option key={s}>{s}</option>)}
                  </select>
                </div>
              </div>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}>
                <div>{lbl('State')}
                  <select value={form.state} onChange={e=>upd('state',e.target.value)} style={inp}>
                    <option value="">Select state</option>{STATES.map(s=><option key={s}>{s}</option>)}
                  </select>
                </div>
                <div>{lbl('City')}<input value={form.city} onChange={e=>upd('city',e.target.value)} placeholder="Hyderabad" style={inp} /></div>
              </div>
            </div>
          )}

          {step===2 && (
            <div style={{ display:'grid', gap:14 }}>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}>
                <div>{lbl('Height (cm)')}<input value={form.height} onChange={e=>upd('height',e.target.value)} type="number" placeholder="178" style={inp} /></div>
                <div>{lbl('Weight (kg)')}<input value={form.weight} onChange={e=>upd('weight',e.target.value)} type="number" placeholder="72" style={inp} /></div>
              </div>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}>
                <div>{lbl('Experience (yrs)')}<input value={form.experience} onChange={e=>upd('experience',e.target.value)} type="number" placeholder="5" style={inp} /></div>
                <div>{lbl('Dominant Side')}
                  <select value={form.dominant} onChange={e=>upd('dominant',e.target.value)} style={inp}>
                    <option value="">Select</option><option>Right</option><option>Left</option><option>Ambidextrous</option>
                  </select>
                </div>
              </div>
              {lbl('Current Level')}
              <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:8 }}>
                {['Beginner','Intermediate','Advanced','Professional'].map(l => (
                  <button key={l} onClick={() => upd('level',l)} style={{ padding:'12px 4px', borderRadius:12, border:`1px solid ${form.level===l?BLUE:BORDER}`, background: form.level===l?BLUE_DIM:'rgba(255,255,255,0.03)', color: form.level===l?'#fff':MUTED, cursor:'pointer', fontSize:11, fontWeight:700, fontFamily:'inherit', transition:'all 0.2s' }}>
                    {l}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step===3 && (
            <div>
              <p style={{ color:MUTED, marginBottom:18, fontSize:14 }}>Select all goals that apply to you:</p>
              <div style={{ display:'grid', gap:9 }}>
                {GOALS.map(g => (
                  <button key={g} onClick={() => toggleGoal(g)} style={{ display:'flex', alignItems:'center', gap:12, padding:'13px 16px', borderRadius:12, width:'100%', textAlign:'left', border:`1px solid ${form.goals.includes(g)?BLUE:BORDER}`, background: form.goals.includes(g)?BLUE_DIM:'rgba(255,255,255,0.03)', color:'#fff', cursor:'pointer', transition:'all 0.2s', fontFamily:'inherit' }}>
                    <div style={{ width:22, height:22, borderRadius:6, flexShrink:0, background: form.goals.includes(g)?BLUE:'transparent', border:`1px solid ${form.goals.includes(g)?BLUE:BORDER}`, display:'flex', alignItems:'center', justifyContent:'center', boxShadow: form.goals.includes(g)?`0 0 12px ${BLUE_GLOW}`:'none', transition:'all 0.2s' }}>
                      {form.goals.includes(g) && <Check size={13} color="#fff" />}
                    </div>
                    <span style={{ fontSize:14, fontWeight:500 }}>{g}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step===4 && (
            <div style={{ display:'grid', gap:18 }}>
              {[{lbl:'Profile Photo',key:'photoName',icon:Camera,accept:'image/*',hint:'PNG, JPG up to 10MB'},{lbl:'Performance Video',key:'videoName',icon:Video,accept:'video/*',hint:'MP4, MOV up to 500MB'}].map(({ lbl:L, key, icon:Icon, accept, hint }) => (
                <div key={key}>
                  <label style={{ display:'block', fontSize:11, color:MUTED, marginBottom:6, letterSpacing:'0.08em', textTransform:'uppercase' }}>{L}</label>
                  <div onClick={() => { const i=document.createElement('input'); i.type='file'; i.accept=accept; i.onchange=e=>upd(key,e.target.files[0]?.name||''); i.click(); }}
                    style={{ border:`2px dashed ${form[key]?GREEN:BORDER}`, borderRadius:16, padding:'36px', textAlign:'center', cursor:'pointer', transition:'all 0.2s', background:'rgba(6,16,42,0.4)' }}
                    onMouseEnter={e=>e.currentTarget.style.borderColor=`${BLUE}80`}
                    onMouseLeave={e=>e.currentTarget.style.borderColor=form[key]?GREEN:BORDER}
                  >
                    <Icon size={28} color={form[key]?GREEN:MUTED} style={{ margin:'0 auto 10px', display:'block' }} />
                    <div style={{ fontSize:14, fontWeight:500, color:form[key]?GREEN:'#fff' }}>{form[key]||`Click to upload ${L.toLowerCase()}`}</div>
                    <div style={{ fontSize:12, color:MUTED, marginTop:4 }}>{hint}</div>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div style={{ display:'flex', gap:10, marginTop:26 }}>
            {step>1 && (
              <button onClick={()=>setStep(s=>s-1)} style={{ flex:1, background:'rgba(255,255,255,0.05)', border:`1px solid ${BORDER}`, color:'#fff', borderRadius:12, padding:'13px', fontSize:14, cursor:'pointer', fontFamily:'inherit' }}>← Back</button>
            )}
            <button onClick={()=>step<4?setStep(s=>s+1):setDone(true)} style={{ flex:2, background:BLUE, border:'none', color:'#fff', borderRadius:12, padding:'13px', fontSize:14, fontWeight:700, cursor:'pointer', fontFamily:'inherit', boxShadow:`0 0 22px ${BLUE_GLOW}` }}>
              {step<4?'Continue →':'Submit Assessment'}
            </button>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

// ─── DASHBOARD ────────────────────────────────────────────────────────────────
function DashboardPage() {
  const [tab, setTab]     = useState('overview');
  const [done, setDone]   = useState([true,true,false,false,false]);

  const sideNav = [
    { id:'overview', icon:Home,     label:'Overview'        },
    { id:'training', icon:Dumbbell, label:'Training'        },
    { id:'nutrition',icon:Flame,    label:'Nutrition'       },
    { id:'recovery', icon:Heart,    label:'Recovery'        },
    { id:'analysis', icon:Video,    label:'Video Analysis'  },
  ];

  return (
    <div style={{ display:'flex', minHeight:'100vh', paddingTop:64, position:'relative', zIndex:2 }}>

      {/* Sidebar */}
      <aside style={{ width:220, background:'rgba(4,10,26,0.85)', backdropFilter:'blur(24px)', borderRight:`1px solid ${BORDER}`, padding:'20px 10px', flexShrink:0, position:'sticky', top:64, height:'calc(100vh - 64px)', display:'flex', flexDirection:'column' }}>
        <div style={{ fontSize:10, color:DIM, letterSpacing:'0.12em', textTransform:'uppercase', padding:'0 12px', marginBottom:12, fontFamily:'Sora, sans-serif' }}>Navigation</div>
        {sideNav.map(n => (
          <button key={n.id} onClick={()=>setTab(n.id)} style={{ width:'100%', display:'flex', alignItems:'center', gap:10, padding:'10px 12px', borderRadius:12, border:'none', background: tab===n.id?BLUE_DIM:'transparent', color: tab===n.id?'#fff':MUTED, cursor:'pointer', fontSize:13, fontWeight: tab===n.id?600:400, marginBottom:3, transition:'all 0.2s', textAlign:'left', fontFamily:'inherit', boxShadow: tab===n.id?`inset 1px 0 0 ${BLUE}`:'none' }}>
            <n.icon size={15} color={tab===n.id?BLUE:undefined} /> {n.label}
          </button>
        ))}
        <div style={{ marginTop:'auto' }}>
          <GlassCard style={{ padding:'14px 16px' }}>
            <div style={{ fontSize:9, color:MUTED, letterSpacing:'0.12em', textTransform:'uppercase', marginBottom:5 }}>Match Readiness</div>
            <div style={{ fontSize:28, fontWeight:800, fontFamily:'Sora, sans-serif', color:GREEN }}>94%</div>
            <div style={{ marginTop:8 }}><Bar2 value={94} color={GREEN} h={5} /></div>
          </GlassCard>
        </div>
      </aside>

      <main style={{ flex:1, padding:'24px 28px', overflow:'auto', minWidth:0 }}>

        {/* ── OVERVIEW ── */}
        {tab==='overview' && (
          <div style={{ animation:'fadeUp 0.4s ease' }}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:22, flexWrap:'wrap', gap:12 }}>
              <div style={{ display:'flex', alignItems:'center', gap:14 }}>
                <div style={{ width:52, height:52, borderRadius:'50%', background:`linear-gradient(135deg, ${BLUE}90, #1a3080)`, display:'flex', alignItems:'center', justifyContent:'center', fontWeight:800, fontSize:18, color:'#fff', boxShadow:`0 0 24px ${BLUE_GLOW}` }}>AS</div>
                <div>
                  <div style={{ fontSize:20, fontWeight:700, fontFamily:'Sora, sans-serif', color:'#fff' }}>Arjun Sharma</div>
                  <div style={{ color:MUTED, fontSize:13 }}>Cricket · Advanced · Maharashtra</div>
                </div>
              </div>
              <div style={{ display:'flex', gap:10 }}>
                <Pill color={GREEN}>AI Active</Pill>
                <button style={{ ...GC({ borderRadius:10, padding:'7px 14px', display:'flex', alignItems:'center', gap:6, fontSize:12, color:MUTED, border:`1px solid ${BORDER}`, cursor:'pointer' }) }}>
                  <Bell size={13} /> Alerts
                </button>
              </div>
            </div>

            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(160px, 1fr))', gap:14, marginBottom:22 }}>
              {[
                { label:'Performance',    val:'94', unit:'/100',color:BLUE,  icon:Trophy  },
                { label:'Training Streak',val:'12', unit:' days',color:AMBER, icon:Flame   },
                { label:'Recovery',       val:'88', unit:'%',   color:GREEN, icon:Heart   },
                { label:'Weekly Sessions',val:'6',  unit:'/7',  color:BLUE_LT,icon:Calendar},
              ].map(s => (
                <GlassCard key={s.label} style={{ padding:'18px 18px' }}>
                  <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start' }}>
                    <div>
                      <div style={{ fontSize:10, color:MUTED, textTransform:'uppercase', letterSpacing:'0.08em', marginBottom:6, fontFamily:'Sora, sans-serif' }}>{s.label}</div>
                      <div style={{ fontSize:28, fontWeight:800, fontFamily:'Sora, sans-serif', color:s.color, lineHeight:1 }}>
                        {s.val}<span style={{ fontSize:13, color:MUTED, fontFamily:'inherit', fontWeight:400 }}>{s.unit}</span>
                      </div>
                    </div>
                    <div style={{ width:34, height:34, borderRadius:10, background:`${s.color}18`, display:'flex', alignItems:'center', justifyContent:'center' }}>
                      <s.icon size={15} color={s.color} />
                    </div>
                  </div>
                </GlassCard>
              ))}
            </div>

            <div style={{ display:'grid', gridTemplateColumns:'3fr 2fr', gap:16, marginBottom:18 }}>
              <GlassCard style={{ padding:22 }}>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:14 }}>
                  <h3 style={{ fontSize:14, fontWeight:700, fontFamily:'Sora, sans-serif', color:'#fff' }}>Weekly Performance</h3>
                  <div style={{ display:'flex', gap:12 }}>
                    {[[BLUE,'Perf'],[GREEN,'Recovery'],[AMBER,'Nutrition']].map(([c,l]) => (
                      <span key={l} style={{ display:'flex', alignItems:'center', gap:4, fontSize:11, color:MUTED }}>
                        <span style={{ width:8, height:8, borderRadius:2, background:c }} />{l}
                      </span>
                    ))}
                  </div>
                </div>
                <div style={{ height:200 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={weeklyMetrics}>
                      <defs>
                        {[['bf',BLUE],['gf',GREEN],['af',AMBER]].map(([id,c]) => (
                          <linearGradient key={id} id={id} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor={c} stopOpacity={0.25} />
                            <stop offset="100%" stopColor={c} stopOpacity={0} />
                          </linearGradient>
                        ))}
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                      <XAxis dataKey="day" tick={{ fill:MUTED, fontSize:10 }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fill:MUTED, fontSize:10 }} axisLine={false} tickLine={false} domain={[50,100]} />
                      <Tooltip {...tipStyle} />
                      <Area type="monotone" dataKey="perf"      stroke={BLUE}  strokeWidth={2} fill="url(#bf)" dot={false} name="Performance" />
                      <Area type="monotone" dataKey="recovery"  stroke={GREEN} strokeWidth={2} fill="url(#gf)" dot={false} name="Recovery"    />
                      <Area type="monotone" dataKey="nutrition" stroke={AMBER} strokeWidth={2} fill="url(#af)" dot={false} name="Nutrition"   />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </GlassCard>

              <GlassCard style={{ padding:22 }}>
                <h3 style={{ fontSize:14, fontWeight:700, fontFamily:'Sora, sans-serif', color:'#fff', marginBottom:8 }}>Athlete Radar</h3>
                <div style={{ height:200 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={radarData} outerRadius="70%">
                      <PolarGrid stroke="rgba(255,255,255,0.07)" />
                      <PolarAngleAxis dataKey="metric" tick={{ fill:MUTED, fontSize:10 }} />
                      <Radar dataKey="A" stroke={BLUE} fill={BLUE} fillOpacity={0.15} strokeWidth={2} dot={{ fill:BLUE, r:3 }} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </GlassCard>
            </div>

            <GlassCard style={{ padding:22 }}>
              <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:18 }}>
                <div style={{ width:32, height:32, borderRadius:10, background:BLUE_DIM, display:'flex', alignItems:'center', justifyContent:'center' }}><Brain size={15} color={BLUE} /></div>
                <h3 style={{ fontSize:14, fontWeight:700, fontFamily:'Sora, sans-serif', color:'#fff' }}>AI Recommendations</h3>
                <Pill color={BLUE}>Live</Pill>
              </div>
              <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(180px, 1fr))', gap:12 }}>
                {[
                  { icon:Zap,    color:AMBER, tag:'Nutrition', title:'Increase Protein',   desc:'Add ~20g protein post-workout. Recovery metrics show a synthesis deficit.' },
                  { icon:Moon,   color:BLUE,  tag:'Recovery',  title:'Prioritise Sleep',   desc:'HRV data shows fatigue accumulation. Target 8–9h tonight for adaptation.' },
                  { icon:Target, color:GREEN, tag:'Training',  title:'Sprint Block at 6AM',desc:'Peak power window identified. Max-intensity intervals for best gains.' },
                ].map((r,i) => (
                  <div key={i} style={{ background:`${r.color}08`, border:`1px solid ${r.color}18`, borderRadius:14, padding:'14px 15px' }}>
                    <div style={{ display:'flex', alignItems:'center', gap:7, marginBottom:8 }}>
                      <r.icon size={12} color={r.color} />
                      <span style={{ fontSize:9, color:r.color, fontWeight:700, letterSpacing:'0.1em', textTransform:'uppercase' }}>{r.tag}</span>
                    </div>
                    <div style={{ fontSize:13, fontWeight:700, fontFamily:'Sora, sans-serif', color:'#fff', marginBottom:4 }}>{r.title}</div>
                    <div style={{ fontSize:12, color:MUTED, lineHeight:1.55 }}>{r.desc}</div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        )}

        {/* ── TRAINING ── */}
        {tab==='training' && (
          <div style={{ animation:'fadeUp 0.4s ease' }}>
            <GlassCard style={{ padding:22, marginBottom:18, border:`1px solid ${BORDER_B}`, background:'rgba(12,28,80,0.5)' }}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                <div>
                  <div style={{ fontSize:10, color:BLUE_LT, fontWeight:700, letterSpacing:'0.12em', textTransform:'uppercase', marginBottom:6 }}>Today's Focus</div>
                  <h3 style={{ fontSize:22, fontWeight:800, fontFamily:'Sora, sans-serif', color:'#fff' }}>Speed + Skill Development Day</h3>
                  <p style={{ color:MUTED, fontSize:13, marginTop:4 }}>5 sessions · 4h 5min · High intensity</p>
                </div>
                <div style={{ textAlign:'center' }}>
                  <CircularScore score={40} size={82} stroke={6} label="DONE" />
                  <div style={{ fontSize:11, color:MUTED, marginTop:4 }}>2 / 5</div>
                </div>
              </div>
            </GlassCard>

            <div style={{ display:'grid', gap:10, marginBottom:18 }}>
              {todayWorkouts.map((w,i) => {
                const tc = w.type==='Speed'?AMBER : w.type==='Recovery'?GREEN : w.type==='Strength'?BLUE : BLUE_LT;
                return (
                  <GlassCard key={i}
                    style={{ padding:'15px 20px', borderColor: done[i]?`${GREEN}28`:BORDER, background: done[i]?'rgba(52,211,153,0.06)':GLASS, transition:'all 0.25s', cursor:'pointer' }}
                    onClick={() => setDone(d=>d.map((v,j)=>j===i?!v:v))}
                  >
                    <div style={{ display:'flex', alignItems:'center', gap:14 }}>
                      <div style={{ width:28, height:28, borderRadius:8, flexShrink:0, background: done[i]?GREEN:'transparent', border:`1px solid ${done[i]?GREEN:BORDER}`, display:'flex', alignItems:'center', justifyContent:'center', boxShadow: done[i]?`0 0 14px rgba(52,211,153,0.5)`:'none', transition:'all 0.25s' }}>
                        {done[i] && <Check size={15} color="#000" />}
                      </div>
                      <div style={{ flex:1 }}>
                        <div style={{ display:'flex', alignItems:'center', gap:8, flexWrap:'wrap' }}>
                          <span style={{ fontWeight:700, fontSize:14, color:'#fff' }}>{w.name}</span>
                          <Pill color={tc}>{w.type}</Pill>
                        </div>
                        <div style={{ color:MUTED, fontSize:12, marginTop:3 }}>{w.time} · {w.duration}</div>
                      </div>
                      <div style={{ textAlign:'right', minWidth:90 }}>
                        <div style={{ fontSize:9, color:MUTED, marginBottom:4, textTransform:'uppercase', letterSpacing:'0.07em' }}>Intensity</div>
                        <Bar2 value={w.intensity} color={w.intensity>80?ROSE:w.intensity>50?BLUE:GREEN} h={5} />
                      </div>
                    </div>
                  </GlassCard>
                );
              })}
            </div>

            <GlassCard style={{ padding:22 }}>
              <h3 style={{ fontSize:14, fontWeight:700, fontFamily:'Sora, sans-serif', color:'#fff', marginBottom:16 }}>6-Week Progress</h3>
              <div style={{ height:200 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={progressData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="week" tick={{ fill:MUTED, fontSize:10 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill:MUTED, fontSize:10 }} axisLine={false} tickLine={false} domain={[55,95]} />
                    <Tooltip {...tipStyle} />
                    <Line type="monotone" dataKey="speed"     stroke={BLUE}   strokeWidth={2.5} dot={{ fill:BLUE,   r:4 }} name="Speed"    />
                    <Line type="monotone" dataKey="strength"  stroke={AMBER}  strokeWidth={2.5} dot={{ fill:AMBER,  r:4 }} name="Strength" />
                    <Line type="monotone" dataKey="endurance" stroke={GREEN}  strokeWidth={2.5} dot={{ fill:GREEN,  r:4 }} name="Endurance"/>
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </GlassCard>
          </div>
        )}

        {/* ── NUTRITION ── */}
        {tab==='nutrition' && (
          <div style={{ animation:'fadeUp 0.4s ease' }}>
            <h2 style={{ fontSize:22, fontWeight:800, fontFamily:'Sora, sans-serif', color:'#fff', marginBottom:20 }}>Nutrition Tracker</h2>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(145px, 1fr))', gap:14, marginBottom:20 }}>
              {[
                { label:'Calories',  val:'2,840', target:'3,000 kcal', color:AMBER,    pct:95 },
                { label:'Protein',   val:'168g',  target:'180g target',color:BLUE,     pct:93 },
                { label:'Carbs',     val:'310g',  target:'350g target',color:BLUE_LT,  pct:89 },
                { label:'Fats',      val:'78g',   target:'85g target', color:GREEN,    pct:92 },
                { label:'Hydration', val:'2.8 L', target:'3.5L target',color:'#38bdf8', pct:80 },
              ].map(m => (
                <GlassCard key={m.label} style={{ padding:'18px 16px' }}>
                  <div style={{ fontSize:9, color:MUTED, textTransform:'uppercase', letterSpacing:'0.1em', marginBottom:5 }}>{m.label}</div>
                  <div style={{ fontSize:22, fontWeight:800, fontFamily:'Sora, sans-serif', color:m.color, lineHeight:1 }}>{m.val}</div>
                  <div style={{ fontSize:10, color:MUTED, margin:'4px 0 8px' }}>{m.target}</div>
                  <Bar2 value={m.pct} color={m.color} h={5} />
                </GlassCard>
              ))}
            </div>
            <GlassCard style={{ padding:22 }}>
              <h3 style={{ fontSize:14, fontWeight:700, fontFamily:'Sora, sans-serif', color:'#fff', marginBottom:16 }}>Weekly Nutrition Score</h3>
              <div style={{ height:200 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={weeklyMetrics}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="day" tick={{ fill:MUTED, fontSize:10 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill:MUTED, fontSize:10 }} axisLine={false} tickLine={false} />
                    <Tooltip {...tipStyle} />
                    <Bar dataKey="nutrition" fill={AMBER} radius={[6,6,0,0]} name="Nutrition Score" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </GlassCard>
          </div>
        )}

        {/* ── RECOVERY ── */}
        {tab==='recovery' && (
          <div style={{ animation:'fadeUp 0.4s ease' }}>
            <h2 style={{ fontSize:22, fontWeight:800, fontFamily:'Sora, sans-serif', color:'#fff', marginBottom:20 }}>Recovery Dashboard</h2>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(190px, 1fr))', gap:14, marginBottom:20 }}>
              {[
                { label:'Sleep Duration', val:'7h 42m', color:BLUE,     icon:Moon,     sub:'Target: 8h+' },
                { label:'HRV Score',      val:'68 ms',  color:GREEN,    icon:Activity, sub:'+4 from yesterday' },
                { label:'Recovery Score', val:'88%',    color:AMBER,    icon:Heart,    sub:'Excellent' },
                { label:'Readiness',      val:'94%',    color:BLUE_LT,  icon:Zap,      sub:'Peak ready' },
              ].map(m => (
                <GlassCard key={m.label} style={{ padding:20 }}>
                  <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:14 }}>
                    <div style={{ width:36, height:36, borderRadius:10, background:`${m.color}16`, display:'flex', alignItems:'center', justifyContent:'center' }}><m.icon size={17} color={m.color} /></div>
                    <div style={{ fontSize:9, color:MUTED, textTransform:'uppercase', letterSpacing:'0.1em' }}>{m.label}</div>
                  </div>
                  <div style={{ fontSize:26, fontWeight:800, fontFamily:'Sora, sans-serif', color:m.color }}>{m.val}</div>
                  <div style={{ fontSize:12, color:m.color, marginTop:4 }}>{m.sub}</div>
                </GlassCard>
              ))}
            </div>
            <GlassCard style={{ padding:22 }}>
              <h3 style={{ fontSize:14, fontWeight:700, fontFamily:'Sora, sans-serif', color:'#fff', marginBottom:16 }}>Weekly Recovery Trend</h3>
              <div style={{ height:200 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={weeklyMetrics}>
                    <defs>
                      <linearGradient id="rf" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={GREEN} stopOpacity={0.25} />
                        <stop offset="100%" stopColor={GREEN} stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="day" tick={{ fill:MUTED, fontSize:10 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill:MUTED, fontSize:10 }} axisLine={false} tickLine={false} domain={[50,100]} />
                    <Tooltip {...tipStyle} />
                    <Area type="monotone" dataKey="recovery" stroke={GREEN} strokeWidth={2.5} fill="url(#rf)" dot={{ fill:GREEN, r:4 }} name="Recovery" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </GlassCard>
          </div>
        )}

        {/* ── ANALYSIS ── */}
        {tab==='analysis' && (
          <div style={{ animation:'fadeUp 0.4s ease' }}>
            <h2 style={{ fontSize:22, fontWeight:800, fontFamily:'Sora, sans-serif', color:'#fff', marginBottom:20 }}>Video Analysis</h2>
            <div style={{ display:'grid', gridTemplateColumns:'3fr 2fr', gap:16 }}>
              <GlassCard style={{ padding:0, overflow:'hidden' }}>
                <div style={{ background:'#000', aspectRatio:'16/9', display:'flex', alignItems:'center', justifyContent:'center', position:'relative' }}>
                  <div style={{ width:62, height:62, borderRadius:'50%', background:`${BLUE}28`, border:`1px solid ${BLUE}55`, display:'flex', alignItems:'center', justifyContent:'center', boxShadow:`0 0 30px ${BLUE_GLOW}` }}>
                    <Play size={24} color={BLUE} fill={BLUE} />
                  </div>
                  <div style={{ position:'absolute', top:12, left:12 }}><Pill color={AMBER}>Analysis Mode</Pill></div>
                  <div style={{ position:'absolute', bottom:14, left:14, right:14 }}>
                    <div style={{ height:2, background:'rgba(255,255,255,0.15)', borderRadius:999, marginBottom:8 }}>
                      <div style={{ width:'35%', height:'100%', background:BLUE, borderRadius:999, boxShadow:`0 0 8px ${BLUE}` }} />
                    </div>
                    <div style={{ display:'flex', justifyContent:'space-between', fontSize:11, color:'rgba(255,255,255,0.5)' }}>
                      <span>0:24</span><span>1:08</span>
                    </div>
                  </div>
                </div>
                <div style={{ padding:'16px 20px', display:'flex', gap:28 }}>
                  {[['Reaction Time','0.28s',BLUE],['Sprint Speed','9.4 m/s',GREEN],['Jump Height','52 cm',AMBER]].map(([l,v,c]) => (
                    <div key={l}>
                      <div style={{ fontSize:9, color:MUTED, marginBottom:3, textTransform:'uppercase', letterSpacing:'0.08em' }}>{l}</div>
                      <div style={{ fontSize:18, fontWeight:800, fontFamily:'Sora, sans-serif', color:c }}>{v}</div>
                    </div>
                  ))}
                </div>
              </GlassCard>

              <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
                <GlassCard style={{ padding:18, borderColor:`${GREEN}25` }}>
                  <div style={{ fontSize:9, color:GREEN, fontWeight:700, textTransform:'uppercase', letterSpacing:'0.1em', marginBottom:12 }}>Strengths</div>
                  {['Explosive acceleration out of crease','Strong hip rotation in batting stance','Consistent run-up length & rhythm'].map(s => (
                    <div key={s} style={{ display:'flex', alignItems:'flex-start', gap:8, marginBottom:8 }}>
                      <Check size={13} color={GREEN} style={{ flexShrink:0, marginTop:2 }} />
                      <span style={{ fontSize:13, color:'rgba(255,255,255,0.78)', lineHeight:1.45 }}>{s}</span>
                    </div>
                  ))}
                </GlassCard>
                <GlassCard style={{ padding:18, borderColor:`${AMBER}25` }}>
                  <div style={{ fontSize:9, color:AMBER, fontWeight:700, textTransform:'uppercase', letterSpacing:'0.1em', marginBottom:12 }}>Needs Work</div>
                  {['Knee drive angle during sprint (−8°)','Follow-through incomplete on drives','Left shoulder drop on back foot play'].map(s => (
                    <div key={s} style={{ display:'flex', alignItems:'flex-start', gap:8, marginBottom:8 }}>
                      <Target size={13} color={AMBER} style={{ flexShrink:0, marginTop:2 }} />
                      <span style={{ fontSize:13, color:'rgba(255,255,255,0.78)', lineHeight:1.45 }}>{s}</span>
                    </div>
                  ))}
                </GlassCard>
                <GlassCard style={{ padding:18 }}>
                  <div style={{ fontSize:9, color:MUTED, fontWeight:700, textTransform:'uppercase', letterSpacing:'0.1em', marginBottom:10 }}>Injury Risk</div>
                  <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                    <div style={{ flex:1 }}><Bar2 value={28} color={GREEN} h={6} /></div>
                    <span style={{ fontWeight:800, color:GREEN, fontFamily:'Sora, monospace', fontSize:12 }}>LOW</span>
                  </div>
                  <div style={{ fontSize:12, color:MUTED, marginTop:8, lineHeight:1.5 }}>Biomechanical load within safe range. Minor knee tracking flagged.</div>
                </GlassCard>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

// ─── COACH PANEL ──────────────────────────────────────────────────────────────
function CoachPanel() {
  const [tab, setTab]         = useState('athletes');
  const [selected, setSelected] = useState(null);
  const [search, setSearch]   = useState('');
  const [feedback, setFeedback] = useState('');
  const filtered = athleteList.filter(a => a.name.toLowerCase().includes(search.toLowerCase()) || a.sport.toLowerCase().includes(search.toLowerCase()));
  const sc = { Active:GREEN, Review:AMBER, Injured:ROSE };

  return (
    <div style={{ display:'flex', minHeight:'100vh', paddingTop:64, position:'relative', zIndex:2 }}>
      <aside style={{ width:220, background:'rgba(4,10,26,0.85)', backdropFilter:'blur(24px)', borderRight:`1px solid ${BORDER}`, padding:'20px 10px', flexShrink:0 }}>
        <div style={{ display:'flex', alignItems:'center', gap:10, padding:'0 10px', marginBottom:22 }}>
          <div style={{ width:40, height:40, borderRadius:'50%', background:`linear-gradient(135deg, ${AMBER}80, ${BLUE}80)`, display:'flex', alignItems:'center', justifyContent:'center', fontWeight:800, fontSize:16, color:'#fff' }}>R</div>
          <div>
            <div style={{ fontWeight:700, fontSize:13, fontFamily:'Sora, sans-serif', color:'#fff' }}>Rahul Coach</div>
            <div style={{ fontSize:11, color:MUTED }}>Head Coach</div>
          </div>
        </div>
        {[
          { id:'athletes', icon:Users,        label:'Athletes'    },
          { id:'videos',   icon:Video,        label:'Video Review'},
          { id:'schedule', icon:Calendar,     label:'Schedule'    },
          { id:'messages', icon:MessageSquare,label:'Messages'    },
        ].map(n => (
          <button key={n.id} onClick={()=>setTab(n.id)} style={{ width:'100%', display:'flex', alignItems:'center', gap:10, padding:'10px 12px', borderRadius:12, border:'none', background: tab===n.id?BLUE_DIM:'transparent', color: tab===n.id?'#fff':MUTED, cursor:'pointer', fontSize:13, fontWeight: tab===n.id?600:400, marginBottom:3, transition:'all 0.2s', textAlign:'left', fontFamily:'inherit' }}>
            <n.icon size={15} color={tab===n.id?BLUE:undefined} /> {n.label}
          </button>
        ))}
      </aside>

      <main style={{ flex:1, padding:'24px 28px', overflow:'auto', minWidth:0 }}>

        {tab==='athletes' && (
          <div style={{ animation:'fadeUp 0.4s ease' }}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:20, flexWrap:'wrap', gap:12 }}>
              <h2 style={{ fontSize:22, fontWeight:800, fontFamily:'Sora, sans-serif', color:'#fff' }}>Athlete Roster <span style={{ fontSize:14, color:MUTED, fontWeight:400 }}>({filtered.length})</span></h2>
              <div style={{ display:'flex', gap:10 }}>
                <div style={{ position:'relative', display:'flex', alignItems:'center' }}>
                  <Search size={13} color={MUTED} style={{ position:'absolute', left:10, zIndex:1 }} />
                  <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search athletes..." style={{ background:'rgba(6,16,42,0.7)', border:`1px solid ${BORDER}`, color:'#fff', borderRadius:999, padding:'8px 14px 8px 32px', fontSize:12, outline:'none', fontFamily:'inherit', width:190, backdropFilter:'blur(10px)' }} />
                </div>
                <button style={{ background:BLUE, border:'none', color:'#fff', borderRadius:999, padding:'8px 18px', cursor:'pointer', fontSize:13, fontWeight:700, fontFamily:'inherit', display:'flex', alignItems:'center', gap:6, boxShadow:`0 0 18px ${BLUE_GLOW}` }}>
                  <Plus size={13} /> Add Athlete
                </button>
              </div>
            </div>

            <div style={{ display:'grid', gap:10 }}>
              {filtered.map(a => (
                <GlassCard key={a.id}
                  style={{ padding:'16px 20px', transition:'all 0.2s', borderColor: selected?.id===a.id?BORDER_B:BORDER }}
                  onClick={()=>setSelected(selected?.id===a.id?null:a)}
                >
                  <div style={{ display:'flex', alignItems:'center', gap:14 }}>
                    <div style={{ width:44, height:44, borderRadius:'50%', background:`linear-gradient(135deg, ${BLUE}70, #0a2060)`, display:'flex', alignItems:'center', justifyContent:'center', fontWeight:700, fontSize:14, color:'#fff', flexShrink:0, boxShadow:`0 0 12px ${BLUE_GLOW}` }}>{a.initials}</div>
                    <div style={{ flex:1 }}>
                      <div style={{ fontWeight:700, fontSize:14, fontFamily:'Sora, sans-serif', color:'#fff' }}>{a.name}</div>
                      <div style={{ color:MUTED, fontSize:12 }}>{a.sport} · {a.level} · {a.state}</div>
                    </div>
                    <div style={{ display:'flex', alignItems:'center', gap:14 }}>
                      <div style={{ textAlign:'right' }}>
                        <div style={{ fontSize:9, color:MUTED, marginBottom:2, textTransform:'uppercase', letterSpacing:'0.08em' }}>Score</div>
                        <div style={{ fontSize:22, fontWeight:800, fontFamily:'Sora, sans-serif', color:BLUE }}>{a.score}</div>
                      </div>
                      <span style={{ background:`${sc[a.status]}18`, border:`1px solid ${sc[a.status]}38`, color:sc[a.status], borderRadius:999, padding:'4px 12px', fontSize:11, fontWeight:700 }}>{a.status}</span>
                    </div>
                  </div>

                  {selected?.id===a.id && (
                    <div style={{ marginTop:16, borderTop:`1px solid ${BORDER}`, paddingTop:16, display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}>
                      <div>
                        <div style={{ fontSize:10, color:MUTED, marginBottom:8, textTransform:'uppercase', letterSpacing:'0.08em' }}>Coach Feedback</div>
                        <textarea rows={4} value={feedback} onChange={e=>setFeedback(e.target.value)} placeholder={`Write feedback for ${a.name}...`} style={{ width:'100%', background:'rgba(6,16,42,0.7)', border:`1px solid ${BORDER}`, color:'#fff', borderRadius:12, padding:'10px 12px', fontSize:12, resize:'none', outline:'none', fontFamily:'inherit' }} />
                        <button style={{ marginTop:8, background:BLUE, border:'none', color:'#fff', borderRadius:10, padding:'9px 18px', cursor:'pointer', fontSize:12, fontWeight:700, fontFamily:'inherit', boxShadow:`0 0 16px ${BLUE_GLOW}` }}>Send Feedback</button>
                      </div>
                      <div style={{ display:'grid', gap:8, alignContent:'start' }}>
                        {[['Assign Training Plan',BLUE,Dumbbell],['Request Video Upload',AMBER,Video],['Schedule Session',GREEN,Calendar]].map(([l,c,I]) => (
                          <button key={l} style={{ background:`${c}10`, border:`1px solid ${c}28`, color:c, borderRadius:10, padding:'10px 14px', cursor:'pointer', fontSize:12, fontWeight:700, fontFamily:'inherit', display:'flex', alignItems:'center', gap:8 }}>
                            <I size={13} />{l}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </GlassCard>
              ))}
            </div>
          </div>
        )}

        {tab==='videos' && (
          <div style={{ animation:'fadeUp 0.4s ease' }}>
            <h2 style={{ fontSize:22, fontWeight:800, fontFamily:'Sora, sans-serif', color:'#fff', marginBottom:20 }}>Video Review Queue</h2>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(250px, 1fr))', gap:16 }}>
              {athleteList.slice(0,4).map((a,i) => (
                <GlassCard key={a.id} style={{ overflow:'hidden', transition:'all 0.3s' }}
                  onMouseEnter={e=>{e.currentTarget.style.borderColor=BORDER_B;e.currentTarget.style.transform='translateY(-3px)';}}
                  onMouseLeave={e=>{e.currentTarget.style.borderColor=BORDER;e.currentTarget.style.transform='none';}}
                >
                  <div style={{ background:'#000', height:140, display:'flex', alignItems:'center', justifyContent:'center', position:'relative' }}>
                    <div style={{ width:50, height:50, borderRadius:'50%', background:`${BLUE}28`, border:`1px solid ${BLUE}55`, display:'flex', alignItems:'center', justifyContent:'center', boxShadow:`0 0 22px ${BLUE_GLOW}` }}>
                      <Play size={20} color={BLUE} fill={BLUE} />
                    </div>
                    <div style={{ position:'absolute', top:8, left:8 }}><Pill color={i===0?AMBER:BLUE}>{i===0?'New':'Reviewed'}</Pill></div>
                    <div style={{ position:'absolute', bottom:8, right:8, fontSize:11, color:'rgba(255,255,255,0.5)', background:'rgba(0,0,0,0.65)', padding:'2px 7px', borderRadius:5 }}>{['2:14','1:45','3:08','0:58'][i]}</div>
                  </div>
                  <div style={{ padding:'14px 16px' }}>
                    <div style={{ fontWeight:700, fontSize:14, fontFamily:'Sora, sans-serif', color:'#fff' }}>{a.name}</div>
                    <div style={{ color:MUTED, fontSize:12, marginBottom:12 }}>{a.sport} · {['Training Session','Match Footage','Drill Practice','Sprint Test'][i]}</div>
                    <button style={{ width:'100%', background:BLUE_DIM, border:`1px solid ${BORDER_B}`, color:BLUE_LT, borderRadius:10, padding:'9px', cursor:'pointer', fontSize:13, fontWeight:700, fontFamily:'inherit' }}>
                      Review & Analyse
                    </button>
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>
        )}

        {tab==='schedule' && (
          <div style={{ animation:'fadeUp 0.4s ease' }}>
            <h2 style={{ fontSize:22, fontWeight:800, fontFamily:'Sora, sans-serif', color:'#fff', marginBottom:20 }}>Session Schedule</h2>
            {[
              { day:'Monday',    sessions:[{n:'Arjun – 9:00 AM',c:BLUE},{n:'Priya – 11:00 AM',c:BLUE},{n:'Karan – 3:00 PM',c:BLUE}] },
              { day:'Tuesday',   sessions:[{n:'Rohit – 10:00 AM',c:AMBER},{n:'Ananya – 2:00 PM',c:AMBER}] },
              { day:'Wednesday', sessions:[{n:'Group Session – 6:00 PM',c:GREEN}] },
              { day:'Thursday',  sessions:[] },
              { day:'Friday',    sessions:[] },
            ].map(d => (
              <GlassCard key={d.day} style={{ padding:'14px 20px', marginBottom:10 }}>
                <div style={{ display:'flex', alignItems:'center', gap:16, flexWrap:'wrap' }}>
                  <div style={{ width:110, fontSize:13, fontWeight:600, fontFamily:'Sora, sans-serif', color: d.day==='Monday'?BLUE_LT:MUTED, flexShrink:0 }}>{d.day}</div>
                  <div style={{ flex:1, display:'flex', gap:8, flexWrap:'wrap' }}>
                    {d.sessions.length ? d.sessions.map(s => (
                      <span key={s.n} style={{ background:`${s.c}14`, border:`1px solid ${s.c}30`, color:s.c, borderRadius:999, padding:'4px 12px', fontSize:12, fontWeight:600 }}>{s.n}</span>
                    )) : <span style={{ color:MUTED, fontSize:13 }}>No sessions scheduled</span>}
                  </div>
                  <button style={{ ...GC({ borderRadius:8, padding:'5px 10px', fontSize:12, color:MUTED, cursor:'pointer', display:'flex', alignItems:'center', gap:4, border:`1px solid ${BORDER}` }) }}>
                    <Plus size={11} /> Add
                  </button>
                </div>
              </GlassCard>
            ))}
          </div>
        )}

        {tab==='messages' && (
          <div style={{ animation:'fadeUp 0.4s ease' }}>
            <h2 style={{ fontSize:22, fontWeight:800, fontFamily:'Sora, sans-serif', color:'#fff', marginBottom:20 }}>Messages</h2>
            {athleteList.map(a => (
              <GlassCard key={a.id} style={{ padding:'14px 20px', marginBottom:10, cursor:'pointer', transition:'all 0.2s' }}
                onMouseEnter={e=>e.currentTarget.style.borderColor=BORDER_B}
                onMouseLeave={e=>e.currentTarget.style.borderColor=BORDER}
              >
                <div style={{ display:'flex', alignItems:'center', gap:12 }}>
                  <div style={{ width:40, height:40, borderRadius:'50%', background:`linear-gradient(135deg, ${BLUE}70, #0a2060)`, display:'flex', alignItems:'center', justifyContent:'center', fontWeight:700, fontSize:13, color:'#fff', flexShrink:0 }}>{a.initials}</div>
                  <div style={{ flex:1 }}>
                    <div style={{ fontWeight:600, fontSize:14, fontFamily:'Sora, sans-serif', color:'#fff' }}>{a.name}</div>
                    <div style={{ color:MUTED, fontSize:12 }}>Tap to open conversation...</div>
                  </div>
                  <div style={{ fontSize:11, color:MUTED }}>Today</div>
                </div>
              </GlassCard>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

// ─── ROOT APP ─────────────────────────────────────────────────────────────────
export default function IndAthleteApp() {
  const [page, setPage] = useState('home');

  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&family=DM+Sans:wght@300;400;500&display=swap';
    document.head.appendChild(link);

    const style = document.createElement('style');
    style.textContent = `
      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
      html { scroll-behavior: smooth; }
      body {
        background: ${BG};
        color: #fff;
        font-family: 'DM Sans', 'Sora', system-ui, sans-serif;
        overflow-x: hidden;
      }
      ::-webkit-scrollbar { width: 4px; }
      ::-webkit-scrollbar-track { background: ${NAVY}; }
      ::-webkit-scrollbar-thumb { background: ${BLUE_DIM}; border-radius: 2px; }
      input, select, textarea, button { font-family: inherit; }
      input:focus, select:focus, textarea:focus {
        border-color: rgba(64,128,255,0.5) !important;
        box-shadow: 0 0 0 3px rgba(64,128,255,0.08);
      }
      @keyframes fadeUp {
        from { opacity: 0; transform: translateY(28px); }
        to   { opacity: 1; transform: translateY(0); }
      }
      @keyframes float {
        0%, 100% { transform: translateY(0); }
        50%       { transform: translateY(-10px); }
      }
    `;
    document.head.appendChild(style);

    return () => {
      try { document.head.removeChild(link); document.head.removeChild(style); } catch (_) {}
    };
  }, []);

  return (
    <div style={{ background:BG, minHeight:'100vh', color:'#fff', position:'relative' }}>
      <StarField />
      <Navbar page={page} setPage={setPage} />
      {page==='home'      && <LandingPage  setPage={setPage} />}
      {page==='onboard'   && <OnboardingPage setPage={setPage} />}
      {page==='dashboard' && <DashboardPage />}
      {page==='coach'     && <CoachPanel />}
    </div>
  );
}
