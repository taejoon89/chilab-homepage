// CHILab homepage app. This file is the source: `npm run build` (scripts/build.mjs)
// compiles it to app.js and writes index.html with the content already in the page,
// so search engines and slow connections get the text without running scripts.
const { useState, useEffect, useRef, useMemo } = React;

// Set only while scripts/build.mjs renders the static page; undefined in the browser.
const PRELOADED = (typeof globalThis !== 'undefined' && globalThis.__CHILAB_DATA__) || null;
const SITE_TITLE = 'CHILab 서울아산병원 정보의학과';

const PEOPLE = {
  director: [
    { name:"Young-Hak Kim, MD, PhD", ko:"김영학", role:"Director / Professor", affil:"Asan Medical Center · University of Ulsan College of Medicine", initials:"YK", link:"https://scholar.google.com/citations?hl=ko&user=OxMvWi0AAAAJ", orcid:"0000-0002-3610-486X" },
    { name:"Tae Joon Jun, PhD", ko:"전태준", role:"Director / Assistant Professor", affil:"Asan Medical Center · University of Ulsan College of Medicine", initials:"TJ", link:"https://scholar.google.co.kr/citations?user=-a2slUgAAAAJ&hl=ko", orcid:"0000-0002-6808-5149" },
  ],
  research: [
    { name:"Gaeun Kee", ko:"기가은", role:"Lab Representative · Senior DS", initials:"GK", orcid:"0000-0002-2377-3503" },
    { name:"Yunha Kim", ko:"김윤하", role:"Senior Data Scientist", initials:"YK", orcid:"0000-0001-6713-1900" },
    { name:"Heejung Choi", ko:"최희정", role:"Senior Data Scientist", initials:"HC", link:"https://scholar.google.co.kr/citations?hl=ko&user=7rXrAecAAAAJ", orcid:"0000-0003-2265-1819" },
    { name:"Jiahn Seo", ko:"서지안", role:"Senior Data Scientist", initials:"JS", link:"https://scholar.google.co.kr/citations?hl=ko&user=ZUgh6qAAAAAJ", orcid:"0000-0002-3589-1347" },
    { name:"Boeun Choi", ko:"최보은", role:"Senior Data Scientist", initials:"BC", orcid:"0009-0004-6623-0324" },
    { name:"Jihun Yoon", ko:"윤지훈", role:"Senior Data Scientist", initials:"JY", orcid:"0009-0008-2928-6707" },
    { name:"Byeolhee Kim", ko:"김별희", role:"Senior Data Scientist", initials:"BK", orcid:"0009-0008-1462-8348" },
    { name:"Soyoung Ko", ko:"고소영", role:"Associate Data Scientist", initials:"SK", orcid:"0009-0003-6268-1534" },
    { name:"Hayeon Kim", ko:"김하연", role:"Associate Data Scientist", initials:"HK", orcid:"0009-0004-2591-4543" },
    { name:"Yoobin Park", ko:"박유빈", role:"Associate Data Scientist", initials:"YP", orcid:"0009-0005-1160-4592" },
    { name:"Heejun Kang", ko:"강희준", role:"Senior Data Analyst", initials:"HK", orcid:"0000-0002-0396-2112" },
    { name:"Imjin Ahn", ko:"안임진", role:"Senior Data Scientist", initials:"IA", link:"https://scholar.google.co.kr/citations?hl=ko&user=wJRtMy0AAAAJ", orcid:"0000-0003-3929-6390" },
    { name:"Minkyoung Kim", ko:"김민경", role:"Senior Data Scientist", initials:"MK", link:"https://scholar.google.co.kr/citations?hl=ko&user=4I9UJ7YAAAAJ", orcid:"0000-0003-4923-5321" },
    { name:"Jiye Han", ko:"한지예", role:"Senior Data Scientist", initials:"JH", link:"https://scholar.google.co.kr/citations?hl=ko&user=7VoLlfAAAAAJ", orcid:"0000-0002-1366-8275" },
    { name:"Byeong-Don Min", ko:"민병돈", role:"Senior Data Scientist", initials:"BM" },
  ],
  admin: [
    { name:"Mijeong Kim", ko:"김미정", role:"Administrative Officer" },
    { name:"Hyejun Park", ko:"박혜준", role:"Administrative Officer" },
    { name:"Yujung Hong", ko:"홍유정", role:"Administrative Officer" },
    { name:"Yunyeong Choi", ko:"최윤영", role:"Administrative Officer" },
    { name:"Jinsun Lee", ko:"이진선", role:"Administrative Officer" },
    { name:"Suyeon Kim", ko:"김수연", role:"IRB Administrator" },
  ],
  alumni: [
    { name:"Jung-sun Yoo", ko:"유정선", next:"Princeton Neuroscience Institute, Postdoc", link:"https://scholar.google.co.kr/citations?hl=ko&user=RfaVfPcAAAAJ" },
    { name:"Yeon-uk Jeong", ko:"정연욱", next:"LG AI Research" },
    { name:"Seung-ju Cho", ko:"조승주", next:"Samsung", link:"https://scholar.google.co.kr/citations?hl=ko&user=p3f0510AAAAJ" },
    { name:"Ha-na Cho", ko:"조하나", next:"UC Irvine, PhD Student", link:"https://scholar.google.co.kr/citations?user=CQ5FA_EAAAAJ&hl=ko" },
    { name:"Hansle Gwon", ko:"권한슬", next:"INMED DATA Corp.", link:"https://scholar.google.co.kr/citations?user=TXMeTHYAAAAJ&hl=ko", orcid:"0000-0001-6019-4466" },
    { name:"Seo Hyun Park", ko:"박서현", next:"Carnegie Mellon Univ, MS", link:"https://scholar.google.co.kr/citations?user=MPa_9FMAAAAJ&hl=ko" },
    { name:"Su Yang", ko:"양수", next:"Kyungpook National Univ, Asst. Prof.", link:"https://scholar.google.co.kr/citations?view_op=list_works&hl=en&user=4wDB-wIAAAAJ" },
    { name:"Hyoje Jung", ko:"정효제", next:"Human Consulting Group", link:"https://scholar.google.co.kr/citations?user=_rcjve4AAAAJ&hl=ko", orcid:"0009-0003-2552-6527" },
  ],
};

const PAGES = [
  ['home','Home'],['team','Team'],['publications','Publications'],['courses','Courses'],['conferences','Conferences'],['contact','Contact']
];
const PAGE_IDS = PAGES.map(p=>p[0]);
const LEGACY = { top:'home', people:'team' };

function readRoute(){
  try {
    let h = (window.location.hash || '').replace(/^#\/?/, '').toLowerCase();
    h = LEGACY[h] || h;
    return PAGE_IDS.includes(h) ? h : 'home';
  } catch(e){ return 'home'; }
}

const RouteCtx = React.createContext({ page:'home', go:()=>{} });

function useRouter(){
  const [page, setPage] = useState(readRoute);
  useEffect(()=>{
    const h = ()=> setPage(readRoute());
    window.addEventListener('hashchange', h);
    window.addEventListener('popstate', h);
    return ()=>{ window.removeEventListener('hashchange', h); window.removeEventListener('popstate', h); };
  },[]);
  useEffect(()=>{
    const label = (PAGES.find(p=>p[0]===page) || PAGES[0])[1];
    document.title = (page==='home' ? '' : label + ' — ') + SITE_TITLE;
  },[page]);
  const go = (id)=>{
    setPage(id);
    try { window.history.pushState(null, '', '#/' + id); } catch(e){}
    window.scrollTo(0, 0);
  };
  return { page, go };
}

function PageLink({ to, children, ...rest }){
  const { go } = React.useContext(RouteCtx);
  return (
    <a href={'#/' + to} onClick={e=>{
      if(e.metaKey || e.ctrlKey || e.shiftKey || e.button===1) return;
      e.preventDefault(); go(to);
    }} {...rest}>{children}</a>
  );
}

function Nav(){
  const { page } = React.useContext(RouteCtx);
  const [scrolled, setScrolled] = useState(false);
  useEffect(()=>{
    const h = ()=> setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', h); return ()=>window.removeEventListener('scroll', h);
  },[]);
  return (
    <nav aria-label="Main" style={{
      position:'fixed', top:0, left:0, right:0, zIndex: 100,
      background: scrolled ? 'rgba(255,255,255,0.9)' : 'transparent',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      borderBottom: scrolled ? '1px solid var(--line)' : '1px solid transparent',
      transition:'all 0.3s ease'
    }}>
      <div className="container nav-inner" style={{display:'flex', alignItems:'center', justifyContent:'space-between', minHeight: 68}}>
        <PageLink to="home" aria-label="CHILab home" style={{display:'flex', alignItems:'center', gap:12}}>
          <LogoMark/>
          <div style={{display:'flex', flexDirection:'column', lineHeight:1}}>
            <span className="serif" style={{fontSize:20, letterSpacing:'-0.02em'}}>CHILab</span>
            <span className="mono" style={{fontSize:9, color:'var(--muted)', marginTop:2}}>EST. 2020</span>
          </div>
        </PageLink>
        <div className="nav-links" style={{display:'flex', alignItems:'center'}}>
          {PAGES.map(([id,label])=>(
            <PageLink key={id} to={id} className="uppercase nav-link"
              aria-current={page===id ? 'page' : undefined}
              style={{
                padding:'6px 0',
                borderBottom: page===id ? '2px solid var(--accent)' : '2px solid transparent',
                color: page===id ? 'var(--ink)' : 'var(--muted)'
              }}>{label}</PageLink>
          ))}
        </div>
      </div>
    </nav>
  );
}

function PageHead({ kicker, right }){
  return (
    <div className="page-head" style={{display:'grid', gridTemplateColumns:'5fr 2fr', gap:48, marginBottom:40}}>
      <div className="uppercase" style={{color:'var(--muted)'}}>{kicker}</div>
      <div className="mono" style={{fontSize:10, color:'var(--muted)', textAlign:'right'}}>{right}</div>
    </div>
  );
}

function PageTitle({ children }){
  return (
    <h1 className="serif" style={{fontSize:'clamp(36px, 4.4vw, 64px)', letterSpacing:'-0.03em', lineHeight:1, fontWeight:500, marginBottom:8}}>
      {children}<span style={{color:'var(--accent-2)'}}>.</span>
    </h1>
  );
}

// Dot field: each dot is a record; size and color follow a signal that rises
// across the field, with three marked points on top.
function HomeGraphic(){
  const COLS = 19, ROWS = 19, STEP = 18, PAD = 14;
  const W = PAD*2 + STEP*(COLS-1), H = PAD*2 + STEP*(ROWS-1);
  const X = c => PAD + c*STEP, Y = r => PAD + r*STEP;
  // deterministic pseudo-random in [0,1)
  const rnd = (a,b) => { const t = Math.sin(a*127.1 + b*311.7) * 43758.5453; return t - Math.floor(t); };
  // ridge: rises from bottom-left to top-right with a gentle wave
  const ridge = c => (ROWS-3.5) - (ROWS-7) * (c/(COLS-1)) + 1.6*Math.sin(c/(COLS-1) * Math.PI * 2.2);
  const dots = [];
  for(let r=0; r<ROWS; r++) for(let c=0; c<COLS; c++){
    const d = Math.abs(r - ridge(c));
    const n = rnd(c, r);
    const width = 1.5 + 2.6 * (0.5 + 0.5*Math.sin(c/(COLS-1) * Math.PI * 1.6 + 0.4));
    const v = Math.exp(-Math.pow(d/width, 2)) * (0.78 + 0.22*n);
    const fill = v > 0.62 ? 'var(--accent)' : v > 0.3 ? 'var(--accent-soft)' : v > 0.1 ? '#A9CFCB' : '#C9D2D2';
    dots.push(<circle key={r+'-'+c} cx={X(c)} cy={Y(r)} r={1.1 + 0.9*n + 4.4*v} fill={fill} opacity={v > 0.1 ? 1 : 0.45 + 0.55*n}/>);
  }
  const marks = [3, 10, 16].map((c,i)=>{
    const x = X(c), y = Y(Math.round(ridge(c)));
    return (
      <g key={'m'+i}>
        <circle cx={x} cy={y} r={11} fill="none" stroke="var(--accent-2)" strokeWidth="1.2"/>
        <circle cx={x} cy={y} r={3.6} fill="var(--accent-2)"/>
      </g>
    );
  });
  return (
    <svg className="home-graphic" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">{dots}{marks}</svg>
  );
}

// Logo mark: a small cut of the same dot field.
function LogoMark({ size = 28 }){
  const N = 5, STEP = 5, PAD = 2;
  const dots = [];
  for(let r=0; r<N; r++) for(let c=0; c<N; c++){
    const d = Math.abs(r - (N-1-c));
    const mark = d === 0 && c === 3;
    dots.push(
      <circle key={r+'-'+c} cx={PAD + c*STEP} cy={PAD + r*STEP}
        r={d === 0 ? 2.1 : d === 1 ? 1.4 : 0.8}
        fill={mark ? 'var(--accent-2)' : d === 0 ? 'var(--accent)' : d === 1 ? 'var(--accent-soft)' : '#B4C0C0'}/>
    );
  }
  return <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">{dots}</svg>;
}

function Hero(){
  return (
    <section id="home" style={{paddingTop: 120, paddingBottom: 120, position:'relative', flex:1, display:'flex', alignItems:'center'}}>
      <div className="container" style={{width:'100%'}}>
        <div className="home-layout">
        <div style={{position:'relative'}}>
          <div style={{color:'var(--muted)', marginBottom:28}}>
            <div className="uppercase">Computational Health Informatics Laboratory</div>
            <div lang="ko" style={{fontSize:14, marginTop:6}}>전산정보의학연구실</div>
          </div>
          <h1 className="serif" style={{
            fontSize:'clamp(48px, 7vw, 108px)', lineHeight:0.95, letterSpacing:'-0.035em',
            fontWeight:500
          }}>
            Advancing <span style={{color:'var(--accent)'}}>care</span><br/>
            through computation<span style={{color:'var(--accent-2)'}}>.</span>
          </h1>
          <p style={{marginTop:36, fontSize:15, lineHeight:1.6, color:'var(--muted)'}}>
            Department of Information Medicine, Asan Medical Center, University of Ulsan College of Medicine
            <br/>
            <span lang="ko">서울아산병원 정보의학과 · 울산대학교 의과대학</span>
          </p>
        </div>
        <HomeGraphic/>
        </div>
      </div>
    </section>
  );
}

// A member's links: Google Scholar (`link`) first, then ORCID (`orcid`).
function memberLinks(p){
  const out = [];
  if(p.link) out.push(['Google Scholar', p.link]);
  if(p.orcid) out.push(['ORCID', 'https://orcid.org/' + p.orcid]);
  return out;
}

// Only the link labels are clickable; the card itself is not.
function CardGrid({ people, large }){
  return (
    <div className={large ? 'grid-cards' : 'grid-4'} style={{display:'grid', gridTemplateColumns: large ? '1fr 1fr' : 'repeat(4, 1fr)', gap:1, background:'var(--line)', border:'1px solid var(--line)'}}>
      {people.map((p,i)=>{
        const links = memberLinks(p);
        return (
          <div key={i} className="card"
               style={{background:'var(--paper)', padding: large ? '40px 36px 24px' : '24px 20px 16px', position:'relative', minHeight: large ? 220 : 180, display:'flex', flexDirection:'column'}}>
            <div className="mono" style={{fontSize:10, opacity:0.8, marginBottom: large ? 36 : 28}}>
              #{String(i+1).padStart(3,'0')}
            </div>
            <div className="serif" style={{fontSize: large ? 32 : 22, letterSpacing:'-0.01em', lineHeight: large ? 1.1 : 1.15, marginBottom: large ? 10 : 8}}>
              {p.name}
              {p.ko && <span lang="ko" style={{fontSize: large ? 16 : 13, letterSpacing:0, marginLeft: large ? 12 : 8, color:'var(--muted)', whiteSpace:'nowrap'}}>{p.ko}</span>}
            </div>
            <div style={{fontSize: large ? 12 : 11, opacity:0.85}}>{p.role}</div>
            {links.length > 0 && (
              <div className="mono" style={{marginTop:'auto', paddingTop:20, display:'flex', flexWrap:'wrap', gap:'4px 16px', fontSize:10, letterSpacing:'0.04em'}}>
                {links.map(([label, url], k)=>(
                  <a key={label} href={url} target="_blank" rel="noopener noreferrer"
                     className="card-link"
                     aria-label={`${p.name} — ${label} (opens in a new tab)`}>
                    {label} ↗
                  </a>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function AlumniList(){
  return (
    <div>
      {PEOPLE.alumni.map((p,i)=>(
        <div key={i} className="alumni-row" style={{
          display:'grid', gridTemplateColumns:'80px minmax(0, 1fr) minmax(0, 1.4fr) 250px', gap:24,
          padding:'22px 0', borderBottom:'1px solid var(--line)',
          alignItems:'baseline'
        }}>
          <div className="mono" style={{fontSize:11, color:'var(--muted)'}}>#{String(i+1).padStart(3,'0')}</div>
          <div className="serif" style={{fontSize:26, letterSpacing:'-0.01em'}}>{p.name}{p.ko && <span lang="ko" style={{fontSize:14, letterSpacing:0, marginLeft:10, color:'var(--muted)', whiteSpace:'nowrap'}}>{p.ko}</span>}</div>
          <div style={{fontSize:13, color:'var(--muted)'}}>{p.next}</div>
          <div className="mono" style={{fontSize:10, display:'flex', flexWrap:'wrap', justifyContent:'flex-end', gap:'4px 16px', alignItems:'baseline'}}>
            {memberLinks(p).map(([label, url])=>(
              <a key={label} className="row-link" href={url} target="_blank" rel="noopener noreferrer"
                 aria-label={`${p.name} — ${label} (opens in a new tab)`}>{label} ↗</a>
            ))}
            <span style={{color:'var(--muted)'}}>ALUMNUS</span>
          </div>
        </div>
      ))}
    </div>
  );
}

// showAll: every group one after another, used for the static page.
function People({ showAll }){
  const [tab, setTab] = useState('director');
  const tabs = [
    ['director', 'Directors', PEOPLE.director.length],
    ['research', 'Researchers', PEOPLE.research.length],
    ['admin', 'Administrative', PEOPLE.admin.length],
    ['alumni', 'Alumni', PEOPLE.alumni.length],
  ];

  return (
    <section id="team" style={{padding:'140px 0 120px', background:'var(--paper-2)', flex:1}}>
      <div className="container">
        <PageHead kicker="The people of CHILab"/>
        <PageTitle>Team</PageTitle>

        {showAll && tabs.map(([id, label])=>(
          <div key={id} style={{marginTop:48}}>
            <h2 className="serif" style={{fontSize:28, letterSpacing:'-0.02em', fontWeight:500, marginBottom:20}}>{label}</h2>
            {id==='alumni' ? <AlumniList/> : <CardGrid people={PEOPLE[id]} large={id==='director'}/>}
          </div>
        ))}

        {!showAll && <>
        <div style={{display:'flex', flexWrap:'wrap', gap:4, marginBottom:40, borderBottom:'1px solid var(--line)', marginTop:40}}>
          {tabs.map(([id, label, count])=>(
            <button key={id} onClick={()=>setTab(id)} style={{
              padding:'16px 20px 16px 0', marginRight: 28,
              borderBottom: tab===id ? '2px solid var(--accent)' : '2px solid transparent',
              marginBottom: -1, fontSize: 14, fontWeight: tab===id?500:400,
              opacity: tab===id ? 1 : 0.72
            }}>
              {label} <span className="mono" style={{fontSize:10, marginLeft:4, color:'var(--muted)'}}>({count.toString().padStart(2,'0')})</span>
            </button>
          ))}
        </div>

        {tab==='director' && <CardGrid people={PEOPLE.director} large/>}
        {tab==='research' && <CardGrid people={PEOPLE.research}/>}
        {tab==='admin' && <CardGrid people={PEOPLE.admin}/>}

        {tab==='alumni' && <AlumniList/>}
        </>}
      </div>
    </section>
  );
}

function Publications(){
  const [year, setYear] = useState('all');
  const [tag, setTag] = useState('all');
  const [q, setQ] = useState('');
  const pre = PRELOADED && PRELOADED.publications;
  const [pubs, setPubs] = useState(pre ? pre.items.filter(p => Number(p.year) >= 2020) : []);
  const [meta, setMeta] = useState(pre ? { updated_at: pre.updated_at, source: pre.source } : { updated_at: null, source: null });
  const [loading, setLoading] = useState(!pre);

  useEffect(() => {
    fetch('data/publications.json', { cache: 'no-cache' })
      .then(r => r.json())
      .then(data => {
        const MIN_YEAR = 2020;
        const items = (data.items || []).filter(p => Number(p.year) >= MIN_YEAR);
        setPubs(items);
        setMeta({ updated_at: data.updated_at, source: data.source });
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to load publications.json', err);
        setLoading(false);
      });
  }, []);

  const years = ['all', ...Array.from(new Set(pubs.map(p=>p.year))).sort((a,b)=>b-a)];
  const tags = ['all', ...Array.from(new Set(pubs.map(p=>p.tag).filter(Boolean)))];

  const filtered = useMemo(()=>{
    return pubs.filter(p=>{
      if(year!=='all' && p.year!==year) return false;
      if(tag!=='all' && p.tag!==tag) return false;
      if(q && !(p.title.toLowerCase().includes(q.toLowerCase()) || (p.authors||'').toLowerCase().includes(q.toLowerCase()))) return false;
      return true;
    });
  }, [pubs, year, tag, q]);

  const grouped = useMemo(()=>{
    const g = {};
    filtered.forEach(p=>{ (g[p.year] = g[p.year] || []).push(p); });
    return g;
  }, [filtered]);

  return (
    <section id="publications" style={{padding:'140px 0 120px', flex:1}}>
      <div className="container">
        <PageHead
          kicker={meta.source === 'google_scholar' ? 'Auto-synced · Google Scholar' : 'Selected · since 2020'}
          right={meta.updated_at && <>LAST SYNC <span style={{color:'var(--accent)'}}>●</span> {meta.updated_at}</>}
        />

        <PageTitle>Publications</PageTitle>

        <div className="pub-controls" style={{marginTop:40, marginBottom:60}}>
          <div className="grid-2" style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:20}}>
            <div>
              <div className="mono" style={{fontSize:10, color:'var(--muted)', marginBottom:10}}>YEAR</div>
              <div style={{display:'flex', flexWrap:'wrap', gap:6}}>
                {years.map(y=>(
                  <button key={y} onClick={()=>setYear(y)} className="mono" style={{
                    fontSize:11, padding:'5px 10px',
                    border: year===y ? '1px solid var(--accent)' : '1px solid var(--line)',
                    borderRadius: 2,
                    background: year===y ? 'var(--accent)':'transparent',
                    color: year===y ? 'var(--paper)':'var(--ink)'
                  }}>{y==='all'?'ALL':y}</button>
                ))}
              </div>
            </div>
            <div>
              <label htmlFor="pub-search" className="mono" style={{display:'block', fontSize:10, color:'var(--muted)', marginBottom:10}}>SEARCH</label>
              <input id="pub-search" value={q} onChange={e=>setQ(e.target.value)} placeholder="title, author…"
                style={{width:'100%', border:'none', borderBottom:'1px solid var(--muted)', background:'transparent', padding:'6px 0', fontSize:13, outline:'none'}}/>
            </div>
          </div>
        </div>

        {loading && (
          <div style={{padding:'80px 0', textAlign:'center', color:'var(--muted)'}} className="mono">
            <span style={{fontSize:11}}>LOADING PUBLICATIONS…</span>
          </div>
        )}

        {!loading && Object.keys(grouped).length===0 && (
          <div style={{padding:'80px 0', textAlign:'center', color:'var(--muted)'}}>No matching publications.</div>
        )}

        {Object.keys(grouped).sort((a,b)=>b-a).map(y=>(
          <div key={y} style={{marginBottom:40}}>
            <div style={{display:'flex', alignItems:'baseline', gap:32, marginBottom:20, paddingBottom:16, borderBottom:'2px solid var(--accent)'}}>
              <span className="serif" style={{fontSize:44, letterSpacing:'-0.03em', lineHeight:0.9, fontWeight:500}}>{y}</span>
            </div>
            {grouped[y].map((p, i)=>(
              <article key={i} className="pub-row" style={{
                display:'grid', gridTemplateColumns:'60px 1fr 180px',
                gap:32, padding:'20px 0',
                borderBottom:'1px solid var(--line)',
                alignItems:'start'
              }}>
                <div className="mono" style={{fontSize:11, color:'var(--muted)'}}>
                  {String(i+1).padStart(2,'0')}
                </div>
                <div>
                  <div className="serif" style={{fontSize:22, lineHeight:1.25, letterSpacing:'-0.01em', marginBottom:7, textWrap:'pretty'}}>
                    {p.link ? (
                      <a href={p.link} target="_blank" rel="noopener" style={{borderBottom:'1px solid transparent', transition:'border-color 0.2s'}}
                         onMouseEnter={e=>e.currentTarget.style.borderBottomColor='var(--accent)'}
                         onMouseLeave={e=>e.currentTarget.style.borderBottomColor='transparent'}>
                        {p.title}
                      </a>
                    ) : p.title}
                  </div>
                  <div style={{fontSize:13, color:'var(--muted)', marginBottom:7, lineHeight:1.5}}>{p.authors}</div>
                  <div style={{display:'flex', gap:12, alignItems:'center'}}>
                    <span style={{fontSize:13}} className="serif">{p.venue}</span>
                  </div>
                </div>
                <div className="pub-actions" style={{display:'flex', flexDirection:'column', gap:6, alignItems:'flex-end'}}>
                  <button className="mono" style={{fontSize:10, color:'var(--muted)'}} onClick={()=>{
                    navigator.clipboard?.writeText(`@article{${(p.authors||'ref').split(',')[0].split(' ').pop().toLowerCase()}${p.year},\n  title={${p.title}},\n  author={${p.authors||''}},\n  journal={${p.venue||''}},\n  year={${p.year}}\n}`);
                  }}>COPY BIBTEX ⎘</button>
                  {p.link ? (
                    <a href={p.link} target="_blank" rel="noopener" className="mono" style={{fontSize:10, color:'var(--accent)'}}>READ →</a>
                  ) : (
                    <span className="mono" style={{fontSize:10, color:'var(--muted)', opacity:0.4}}>READ →</span>
                  )}
                </div>
              </article>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

// Add courses here, newest term first. Fields: term (e.g. "2026-2"), title, code, note (optional), link (optional).
const COURSES = [
  { term:"2026-2", title:"Computer Science for Understanding Artificial Intelligence", code:"WA6717", note:"Instructor: Tae Joon Jun" },
  { term:"2026-2", title:"Multimodal Biomedical AI", code:"WA6757", note:"Jointly offered" },
  { term:"2026-1", title:"Medical Information and Medicine", code:"WA3066", note:"Instructor: Young-Hak Kim" },
  { term:"2026-1", title:"Introduction to Machine Learning and Neural Networks", code:"WA6763", note:"Instructor: Tae Joon Jun" },
  { term:"2026-1", title:"Doctoral Research and Presentation Seminar", code:"WA6693", note:"Jointly offered" },
  { term:"2026-1", title:"Introduction to Translational Research", code:"WA5711", note:"Jointly offered" },
  { term:"2026-1", title:"Recent Updates in Biomedical AI", code:"WA6756", note:"Jointly offered" },
  { term:"2025-2", title:"Computer Science for Understanding Artificial Intelligence", code:"WA6717", note:"Instructor: Tae Joon Jun" },
  { term:"2025-1", title:"Medical Information and Medicine", code:"WA3066", note:"Instructor: Young-Hak Kim" },
];

function Courses(){
  const terms = Array.from(new Set(COURSES.map(c=>c.term)));
  return (
    <section id="courses" style={{padding:'140px 0 120px', flex:1}}>
      <div className="container">
        <PageHead kicker="Teaching"/>
        <PageTitle>Courses</PageTitle>

        {COURSES.length===0 && (
          <div style={{marginTop:40, padding:'72px 32px', border:'1px solid var(--line)', textAlign:'center'}}>
            <div className="serif" style={{fontSize:22, marginBottom:8}}>Course information will be posted soon.</div>
            <div style={{fontSize:13, color:'var(--muted)'}}>강의 정보는 준비 중입니다.</div>
          </div>
        )}

        {terms.map(term=>(
          <div key={term} style={{marginTop:40}}>
            <div style={{display:'flex', alignItems:'baseline', gap:32, marginBottom:4, paddingBottom:16, borderBottom:'2px solid var(--accent)'}}>
              <h2 className="serif" style={{fontSize:32, letterSpacing:'-0.03em', lineHeight:1, fontWeight:500}}>{term}</h2>
            </div>
            {COURSES.filter(c=>c.term===term).map((c,i)=>(
              <div key={i} className="alumni-row" style={{
                display:'grid', gridTemplateColumns:'80px 1fr 2fr auto', gap:24,
                padding:'22px 0', borderBottom:'1px solid var(--line)', alignItems:'baseline'
              }}>
                <div className="mono" style={{fontSize:11, color:'var(--muted)'}}>{String(i+1).padStart(2,'0')}</div>
                <div className="serif" style={{fontSize:22, letterSpacing:'-0.01em', lineHeight:1.25}}>{c.title}</div>
                <div style={{fontSize:13, color:'var(--muted)'}}>{[c.code, c.note].filter(Boolean).join(' · ')}</div>
                {c.link
                  ? <a href={c.link} target="_blank" rel="noopener noreferrer" className="mono" style={{fontSize:10, color:'var(--accent)'}}>VIEW →</a>
                  : <span/>}
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

// ---------- Conferences ----------
// data/conferences.json is rebuilt weekly by scripts/update_conferences.py.
const CONF_AREAS = [
  ['AI', ['ML','NLP','CV','Bio','Robot']],
  ['CS', ['Alg','Arch','CGI','DB','DM','HPC','Net','OS','PL','SE','Sec']],
];
const MONTH_NAMES = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const ymd = iso => iso.split('-').map(Number);
function fmtRange(start, end){
  const [y1,m1,d1] = ymd(start), [y2,m2,d2] = ymd(end || start);
  const mon = m => MONTH_NAMES[m-1].slice(0,3);
  if(y1!==y2) return `${mon(m1)} ${d1}, ${y1} – ${mon(m2)} ${d2}, ${y2}`;
  if(m1!==m2) return `${mon(m1)} ${d1} – ${mon(m2)} ${d2}, ${y2}`;
  if(d1===d2) return `${mon(m1)} ${d1}, ${y1}`;
  return `${mon(m1)} ${d1}–${d2}, ${y1}`;
}

function ConfRow({ c }){
  const n = c.next, a = c.announced || {};
  const link = (n && n.link) || a.link || (c.last && c.last.link) || '';
  const place = n ? n.place : a.place;
  const note = n ? n.note : a.note;
  return (
    <div className="conf-row" style={{padding:'10px 0', borderBottom:'1px solid var(--line)'}}>
      <div className="mono" style={{fontSize:12, color: n ? 'var(--ink)' : 'var(--muted)', paddingTop:3}}>
        {n ? fmtRange(n.start, n.end) : (a.year ? `${a.year} · dates TBA` : 'TBA')}
      </div>
      <div>
        <div className="serif" style={{fontSize:18, letterSpacing:'-0.01em', lineHeight:1.2}}>
          {link
            ? <a className="press-link" href={link} target="_blank" rel="noopener noreferrer" aria-label={`${c.acronym} — conference website (opens in a new tab)`}>{c.acronym}</a>
            : c.acronym}
        </div>
        <div style={{fontSize:12, color:'var(--muted)', marginTop:1, lineHeight:1.4}}>{c.name}</div>
        {note && <div style={{fontSize:12, color:'var(--accent)', marginTop:4}}>{note}</div>}
      </div>
      <div style={{fontSize:13.5, lineHeight:1.4, paddingTop:2}}>
        {place || <span style={{color:'var(--muted)'}}>{n ? 'Place TBA' : '—'}</span>}
        {!n && c.last && (
          <div style={{fontSize:12, color:'var(--muted)', marginTop:3}}>
            Last held {fmtRange(c.last.start, c.last.end)}{c.last.place ? ` · ${c.last.place}` : ''}
          </div>
        )}
      </div>
      <div className="mono conf-tags" style={{fontSize:10, display:'flex', gap:8, alignItems:'center', justifyContent:'flex-end', paddingTop:5}}>
        <span style={{color:'var(--muted)'}}>{c.area}</span>
      </div>
    </div>
  );
}

function Conferences(){
  const [items, setItems] = useState([]);
  const [updated, setUpdated] = useState(null);
  const [state, setState] = useState('loading');
  const [area, setArea] = useState('all');
  const [q, setQ] = useState('');

  useEffect(()=>{
    fetch('data/conferences.json', { cache: 'no-cache' })
      .then(r=>r.json())
      .then(d=>{
        // The data is rebuilt weekly; an edition that has ended since then is no longer "next".
        const t = new Date();
        const today = `${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,'0')}-${String(t.getDate()).padStart(2,'0')}`;
        const items = (d.items || []).map(c => (c.next && c.next.end < today) ? { ...c, last: c.next, next: null } : c);
        setItems(items); setUpdated(d.updated_at); setState('ready');
      })
      .catch(err=>{ console.error('Failed to load conferences.json', err); setState('error'); });
  },[]);

  const filtered = useMemo(()=>{
    const needle = q.trim().toLowerCase();
    return items.filter(c=>{
      if(area!=='all' && c.area!==area && c.field!==area) return false;
      if(needle){
        const hay = [c.acronym, c.name, c.next && c.next.place, c.announced && c.announced.place].filter(Boolean).join(' ').toLowerCase();
        if(!hay.includes(needle)) return false;
      }
      return true;
    });
  }, [items, area, q]);

  const groups = useMemo(()=>{
    const dated = filtered.filter(c=>c.next).sort((a,b)=> a.next.start.localeCompare(b.next.start) || a.acronym.localeCompare(b.acronym));
    const tba = filtered.filter(c=>!c.next).sort((a,b)=> a.acronym.localeCompare(b.acronym, undefined, {sensitivity:'base'}));
    const out = [];
    dated.forEach(c=>{
      const [y,m] = ymd(c.next.start);
      const label = `${MONTH_NAMES[m-1]} ${y}`;
      if(!out.length || out[out.length-1].label!==label) out.push({ label, rows: [] });
      out[out.length-1].rows.push(c);
    });
    if(tba.length) out.push({ label: 'To be announced', rows: tba });
    return out;
  }, [filtered]);

  return (
    <section id="conferences" style={{padding:'140px 0 120px', flex:1}}>
      <div className="container">
        <PageHead kicker={<a className="row-link" style={{color:'inherit'}} href="https://aisociety.kr/sub/sub_04_02.php" target="_blank" rel="noopener noreferrer" aria-label="KIISE 2024 top conference list (opens in a new tab)">KIISE 2024 top conference list ↗</a>}
                  right={updated && <>UPDATED <span style={{color:'var(--accent)'}}>●</span> {updated}</>}/>
        <PageTitle>Conferences</PageTitle>

        <div className="conf-controls" style={{marginTop:40, marginBottom:20}}>
          <div>
            <label htmlFor="conf-area" className="mono" style={{display:'block', fontSize:10, color:'var(--muted)', marginBottom:10}}>FIELD</label>
            <select id="conf-area" value={area} onChange={e=>setArea(e.target.value)} className="mono" style={{
              width:'100%', border:'none', borderBottom:'1px solid var(--muted)', background:'transparent',
              padding:'6px 0', fontSize:13, color:'var(--ink)', outline:'none', borderRadius:0
            }}>
              <option value="all">All fields</option>
              {CONF_AREAS.map(([f, areas])=>(
                <optgroup key={f} label={f}>
                  <option value={f}>All {f}</option>
                  {areas.map(a=><option key={a} value={a}>{a}</option>)}
                </optgroup>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="conf-search" className="mono" style={{display:'block', fontSize:10, color:'var(--muted)', marginBottom:10}}>SEARCH</label>
            <input id="conf-search" value={q} onChange={e=>setQ(e.target.value)} placeholder="Acronym, name or place"
              style={{width:'100%', border:'none', borderBottom:'1px solid var(--muted)', background:'transparent', padding:'6px 0', fontSize:15, outline:'none', fontFamily:'inherit'}}/>
          </div>
        </div>

        <p style={{fontSize:12.5, color:'var(--muted)', lineHeight:1.6, marginBottom:28}}>
          {state==='ready' && <>{filtered.length} of {items.length} conferences · </>}
          Dates are the main conference days; workshops and tutorials may fall outside them.
          Always confirm on the conference website.
        </p>

        {state==='loading' && <div className="mono" style={{fontSize:12, color:'var(--muted)', padding:'40px 0'}}>Loading…</div>}
        {state==='error' && <div style={{padding:'40px 0', color:'var(--muted)'}}>The conference list could not be loaded. Please try again later.</div>}
        {state==='ready' && groups.length===0 && (
          <div style={{padding:'60px 0', textAlign:'center', color:'var(--muted)'}} className="serif">No conferences match this filter.</div>
        )}

        {groups.map(g=>(
          <div key={g.label} style={{marginBottom:36}}>
            <h2 className="serif" style={{fontSize:28, letterSpacing:'-0.02em', lineHeight:1, fontWeight:500, paddingBottom:12, borderBottom:'2px solid var(--accent)'}}>{g.label}</h2>
            {g.rows.map(c=> <ConfRow key={c.acronym + c.tier} c={c}/>)}
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact(){
  return (
    <section id="contact" style={{padding:'140px 0 120px', background:'var(--paper-2)', color:'var(--ink)', flex:1}}>
      <div className="container">
        <PageHead kicker="Get in touch"/>
        <PageTitle>Contact</PageTitle>

        <div className="grid-2" style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:48, paddingTop:48}}>
          <div>
            <div className="mono" style={{fontSize:10, color:'var(--muted)', marginBottom:16}}>ADDRESS</div>
            <div className="serif" style={{fontSize:20, lineHeight:1.35}}>
              Asan Medical Center<br/>
              88 Olympic-ro 43-gil, Songpa-gu,<br/>
              Seoul 05505, Korea
            </div>
            <div className="serif" style={{fontSize:20, lineHeight:1.35, marginTop:20}}>
              University of Ulsan College of Medicine<br/>
              93 Daehak-ro, Nam-gu,<br/>
              Ulsan 44610, Korea
            </div>
          </div>
          <div>
            <div className="mono" style={{fontSize:10, color:'var(--muted)', marginBottom:16}}>EMAIL</div>
            <div className="serif" style={{fontSize:22, lineHeight:1.35}}>
              <a href="mailto:taejoon@chilab.kr" style={{borderBottom:'1px solid var(--accent)'}}>taejoon@chilab.kr</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer(){
  return (
    <footer style={{background:'var(--paper-2)', borderTop:'1px solid var(--line)'}}>
      <div className="container mono" style={{padding:'28px 40px', display:'flex', flexWrap:'wrap', gap:'8px 24px', justifyContent:'space-between', alignItems:'baseline'}}>
        <span style={{fontSize:11, color:'var(--muted)'}}>ⓒ CHILab 2020–2026. All rights reserved.</span>
        <span style={{fontSize:11, color:'var(--muted)'}}>Computational Health Informatics Laboratory</span>
        <button style={{fontSize:11, color:'var(--muted)'}} onClick={()=>window.scrollTo({top:0, behavior:'smooth'})}>Back to top ↑</button>
      </div>
    </footer>
  );
}

function App(){
  const router = useRouter();
  const { page } = router;
  // the static page content was hidden for deep links (see the script in <head>)
  useEffect(()=>{ document.documentElement.classList.remove('pre-hide'); },[]);
  return (
    <RouteCtx.Provider value={router}>
      <div style={{minHeight:'100vh', display:'flex', flexDirection:'column'}}>
        <Nav/>
        <main key={page} className="page" style={{flex:1, display:'flex', flexDirection:'column'}}>
          {page==='home' && <Hero/>}
          {page==='team' && <People/>}
          {page==='publications' && <Publications/>}
          {page==='courses' && <Courses/>}
          {page==='conferences' && <Conferences/>}
          {page==='contact' && <Contact/>}
        </main>
        <Footer/>
      </div>
    </RouteCtx.Provider>
  );
}

// What scripts/build.mjs writes into index.html: Home first, exactly as the app shows it,
// then the other pages below it. The app replaces this as soon as it starts.
// Conferences is left out: it is a long list that changes weekly and says nothing about the lab.
function StaticSite(){
  return (
    <RouteCtx.Provider value={{ page:'home', go:()=>{} }}>
      <div className="prerender" style={{minHeight:'100vh', display:'flex', flexDirection:'column'}}>
        <Nav/>
        <main style={{flex:1, display:'flex', flexDirection:'column'}}>
          <div style={{minHeight:'calc(100vh - 73px)', display:'flex', flexDirection:'column'}}><Hero/></div>
          <People showAll/>
          <Publications/>
          <Courses/>
          <Contact/>
        </main>
        <Footer/>
      </div>
    </RouteCtx.Provider>
  );
}

if (typeof document !== 'undefined') {
  ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
}
if (typeof module !== 'undefined') module.exports = { StaticSite };
