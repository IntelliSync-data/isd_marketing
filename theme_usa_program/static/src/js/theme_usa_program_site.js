/** @odoo-module **/

// USA Program site scripts for Odoo 18. One bundle is served to every page,
// so each page's script only starts when that page's markup is present.

window.USA_UNIVERSITIES = [
  {
    id: "ucf",
    name: "University of Central Florida (UCF)",
    city: "Orlando",
    state: "Florida",
    region: "South",
    type: "Public",
    level: "Undergraduate Graduate",
    levelLabel: "Undergraduate & Graduate",
    tier: "Tier 1 · Cost-Optimized",
    ranking: "#12 Most Innovative · #58 Public",
    fields: "Engineering · Computer Science · Hospitality · Business",
    tuition: "$13,825",
    housing: "$10,338",
    meal: "$4,250",
    insurance: "$2,500",
    other: "$3,174",
    total: "$34,087",
    img: "/theme_usa_program_site/static/src/img/universities/ucf-hero.jpg"
  },
  {
    id: "utsa",
    name: "UT San Antonio (UTSA)",
    city: "San Antonio",
    state: "Texas",
    region: "Southwest",
    type: "Public",
    level: "Undergraduate Graduate",
    levelLabel: "Undergraduate & Graduate",
    tier: "Tier 1 · Cost-Optimized",
    ranking: "#22 Innovative",
    fields: "Cybersecurity · Engineering · Business · Data Science",
    tuition: "$18,692",
    housing: "$11,500",
    meal: "$4,250",
    insurance: "$2,500",
    other: "$3,600",
    total: "$40,542",
    img: "/theme_usa_program_site/static/src/img/universities/utsa-hero.jpg"
  },
  {
    id: "mst",
    name: "Missouri S&T",
    city: "Rolla",
    state: "Missouri",
    region: "Midwest",
    type: "Public",
    level: "Undergraduate Graduate",
    levelLabel: "Undergraduate & Graduate",
    tier: "Tier 1 · Cost-Optimized",
    ranking: "#191 National",
    fields: "Engineering · Computing · Materials Science · STEM",
    tuition: "$19,844",
    housing: "$11,792 (incl. meal)",
    meal: "Included in housing",
    insurance: "$2,500",
    other: "$6,123",
    total: "$40,259",
    img: "/theme_usa_program_site/static/src/img/universities/mst-hero.jpg"
  },
  {
    id: "uis",
    name: "University of Illinois Springfield (UIS)",
    city: "Springfield",
    state: "Illinois",
    region: "Midwest",
    type: "Public",
    level: "Undergraduate Graduate",
    levelLabel: "Undergraduate & Graduate",
    tier: "Tier 1 · Cost-Optimized",
    ranking: "#10 Public",
    fields: "Computer Science · Public Affairs · Business · Data Analytics",
    tuition: "$19,995",
    housing: "$8,728",
    meal: "$2,970",
    insurance: "$2,500",
    other: "$3,000",
    total: "$37,193",
    img: "/theme_usa_program_site/static/src/img/universities/uis-hero.jpg"
  },
  {
    id: "fiu",
    name: "Florida International University (FIU)",
    city: "Miami",
    state: "Florida",
    region: "South",
    type: "Public",
    level: "Undergraduate Graduate",
    levelLabel: "Undergraduate & Graduate",
    tier: "Tier 1 · Cost-Optimized",
    ranking: "#100 National (Global First Year)",
    fields: "International Business · Hospitality · Engineering · Computing",
    tuition: "$21,642",
    housing: "$9,500 ($8.3k–$14.6k)",
    meal: "$3,682",
    insurance: "$2,500",
    other: "$3,612",
    total: "$40,936",
    img: "/theme_usa_program_site/static/src/img/universities/fiu-hero.jpg"
  },
  {
    id: "uwyo",
    name: "University of Wyoming",
    city: "Laramie",
    state: "Wyoming",
    region: "West",
    type: "Public",
    level: "Undergraduate Graduate",
    levelLabel: "Undergraduate & Graduate",
    tier: "Tier 1 · Cost-Optimized",
    ranking: "#137 Public",
    fields: "Energy · Engineering · Agriculture · Business",
    tuition: "$22,470",
    housing: "$6,710",
    meal: "$6,960",
    insurance: "$2,100",
    other: "$3,320",
    total: "$41,560",
    img: "/theme_usa_program_site/static/src/img/universities/uwyo-hero.jpg"
  },
  {
    id: "lsu",
    name: "Louisiana State University (LSU)",
    city: "Baton Rouge",
    state: "Louisiana",
    region: "South",
    type: "Public",
    level: "Undergraduate Graduate",
    levelLabel: "Undergraduate & Graduate",
    tier: "Tier 1 · Cost-Optimized",
    ranking: "#202 National",
    fields: "Engineering · Business · Mass Communication · Science",
    tuition: "$25,000",
    housing: "$10,760",
    meal: "$5,101",
    insurance: "$2,500",
    other: "$4,400",
    total: "$47,761",
    img: "/theme_usa_program_site/static/src/img/universities/lsu-hero.jpg"
  },
  {
    id: "unr",
    name: "University of Nevada, Reno",
    city: "Reno",
    state: "Nevada",
    region: "West",
    type: "Public",
    level: "Undergraduate Graduate",
    levelLabel: "Undergraduate & Graduate",
    tier: "Tier 2 · Top 100 & Engineering",
    ranking: "#219 National",
    fields: "Engineering · Mining · Business · Journalism",
    tuition: "$29,572",
    housing: "$7,200",
    meal: "$5,928",
    insurance: "$3,400",
    other: "$1,954",
    total: "$48,054",
    img: "/theme_usa_program_site/static/src/img/universities/unr-hero.jpg"
  },
  {
    id: "uic",
    name: "University of Illinois Chicago (UIC)",
    city: "Chicago",
    state: "Illinois",
    region: "Midwest",
    type: "Public",
    level: "Undergraduate Graduate",
    levelLabel: "Undergraduate & Graduate",
    tier: "Tier 2 · Top 100 & Engineering",
    ranking: "#43 Public",
    fields: "Engineering · Computer Science · Business · Health Sciences",
    tuition: "$32,942",
    housing: "$17,135",
    meal: "$2,660",
    insurance: "$2,500",
    other: "$4,416",
    total: "$59,653",
    img: "/theme_usa_program_site/static/src/img/universities/uic-hero.jpg"
  },
  {
    id: "utah",
    name: "University of Utah",
    city: "Salt Lake City",
    state: "Utah",
    region: "West",
    type: "Public",
    level: "Undergraduate Graduate",
    levelLabel: "Undergraduate & Graduate",
    tier: "Tier 2 · Top 100 & Engineering",
    ranking: "#179 National",
    fields: "Engineering · Game Design · Health · Business",
    tuition: "$34,090",
    housing: "$11,400",
    meal: "$6,000",
    insurance: "$2,100",
    other: "$2,168",
    total: "$55,758",
    img: "/theme_usa_program_site/static/src/img/universities/utah-hero.jpg"
  },
  {
    id: "auburn",
    name: "Auburn University",
    city: "Auburn",
    state: "Alabama",
    region: "South",
    type: "Public",
    level: "Undergraduate Graduate",
    levelLabel: "Undergraduate & Graduate",
    tier: "Tier 2 · Top 100 & Engineering",
    ranking: "#100 National",
    fields: "Engineering · Business · Architecture · Agriculture",
    tuition: "$35,592",
    housing: "$13,760",
    meal: "$4,100",
    insurance: "$2,500",
    other: "$2,264",
    total: "$58,216",
    img: "/theme_usa_program_site/static/src/img/universities/auburn-hero.jpg"
  },
  {
    id: "umb",
    name: "UMass Boston",
    city: "Boston",
    state: "Massachusetts",
    region: "Northeast",
    type: "Public",
    level: "Undergraduate Graduate",
    levelLabel: "Undergraduate & Graduate",
    tier: "Tier 2 · Top 100 & Engineering",
    ranking: "#82 Engineering",
    fields: "Engineering · Computer Science · Nursing · Management",
    tuition: "$39,586",
    housing: "$19,272",
    meal: "$6,915",
    insurance: "$3,492",
    other: "$2,834",
    total: "$72,099",
    img: "/theme_usa_program_site/static/src/img/universities/umb-hero.jpg"
  },
  {
    id: "acla",
    name: "American Collegiate LA (UCLA Extension)",
    city: "Los Angeles",
    state: "California",
    region: "West",
    type: "Public",
    level: "Undergraduate",
    levelLabel: "Undergraduate Transfer Pathway",
    tier: "Tier 2 · Transfer Pathway",
    ranking: "1-yr Transfer to Top 100",
    fields: "Business · Economics · Arts · STEM Transfer",
    tuition: "$42,000",
    housing: "$22,000",
    meal: "$6,650",
    insurance: "$2,500",
    other: "$3,600",
    total: "$76,750",
    img: "/theme_usa_program_site/static/src/img/universities/acla-hero.jpg"
  },
  {
    id: "adelphi",
    name: "Adelphi University",
    city: "Garden City",
    state: "New York",
    region: "Northeast",
    type: "Private",
    level: "Undergraduate Graduate",
    levelLabel: "Undergraduate & Graduate",
    tier: "Tier 3 · Top National & Best Value",
    ranking: "#191 National",
    fields: "Business · Nursing · Psychology · Computer Science",
    tuition: "$49,252",
    housing: "$13,994",
    meal: "$7,290",
    insurance: "$2,500",
    other: "$1,700",
    total: "$74,736",
    img: "/theme_usa_program_site/static/src/img/universities/adelphi-hero.jpg"
  },
  {
    id: "dayton",
    name: "University of Dayton",
    city: "Dayton",
    state: "Ohio",
    region: "Midwest",
    type: "Private",
    level: "Undergraduate Graduate",
    levelLabel: "Undergraduate & Graduate",
    tier: "Tier 3 · Top National & Best Value",
    ranking: "#42 Best Value",
    fields: "Engineering · Business · Education · Sciences",
    tuition: "$53,260",
    housing: "$10,400",
    meal: "$7,085",
    insurance: "$2,500",
    other: "$2,174",
    total: "$75,419",
    img: "/theme_usa_program_site/static/src/img/universities/dayton-hero.jpg"
  },
  {
    id: "gonzaga",
    name: "Gonzaga University",
    city: "Spokane",
    state: "Washington",
    region: "West",
    type: "Private",
    level: "Undergraduate Graduate",
    levelLabel: "Undergraduate & Graduate",
    tier: "Tier 3 · Top National & Best Value",
    ranking: "#90 National",
    fields: "Business · Engineering · Nursing · Humanities",
    tuition: "$58,390",
    housing: "$8,345",
    meal: "$7,730",
    insurance: "$2,100",
    other: "$1,465",
    total: "$78,030",
    img: "/theme_usa_program_site/static/src/img/universities/gonzaga-hero.jpg"
  },
  {
    id: "seattle",
    name: "Seattle University",
    city: "Seattle",
    state: "Washington",
    region: "West",
    type: "Private",
    level: "Undergraduate Graduate",
    levelLabel: "Undergraduate & Graduate",
    tier: "Tier 3 · Top National & Best Value",
    ranking: "#88 Best Value",
    fields: "Computer Science · Business · Law · Engineering",
    tuition: "$59,400",
    housing: "$15,702",
    meal: "$5,730",
    insurance: "$2,100",
    other: "$4,323",
    total: "$87,255",
    img: "/theme_usa_program_site/static/src/img/universities/seattle-hero.jpg"
  },
  {
    id: "acdc",
    name: "American Collegiate DC (American Univ.)",
    city: "Washington, D.C.",
    state: "District of Columbia",
    region: "Northeast",
    type: "Private",
    level: "Undergraduate",
    levelLabel: "Undergraduate Transfer Pathway",
    tier: "Tier 3 · Collegiate DC Pathway",
    ranking: "1-yr Transfer to Top US/World",
    fields: "International Relations · Business · Policy · Economics",
    tuition: "$61,378",
    housing: "$23,340",
    meal: "$6,320",
    insurance: "$2,500",
    other: "$2,312",
    total: "$95,850",
    img: "/theme_usa_program_site/static/src/img/universities/acdc-hero.jpg"
  },
  {
    id: "au",
    name: "American University",
    city: "Washington, D.C.",
    state: "District of Columbia",
    region: "Northeast",
    type: "Private",
    level: "Undergraduate Graduate",
    levelLabel: "Undergraduate & Graduate",
    tier: "Tier 3 · Top National & Best Value",
    ranking: "#95 National",
    fields: "International Service · Public Affairs · Business · Media",
    tuition: "$62,680",
    housing: "$22,300",
    meal: "$6,584",
    insurance: "$2,759",
    other: "$1,111",
    total: "$95,434",
    img: "/theme_usa_program_site/static/src/img/universities/au-hero.jpg"
  },
  {
    id: "depaul",
    name: "DePaul University",
    city: "Chicago",
    state: "Illinois",
    region: "Midwest",
    type: "Private",
    level: "Undergraduate Graduate",
    levelLabel: "Undergraduate & Graduate",
    tier: "Partner Network · Midwest",
    ranking: "Midwest Partner University",
    fields: "Business · Computing · Film & Media · Communication",
    tuition: "Confirm with advisor",
    housing: "Confirm with advisor",
    meal: "Confirm with advisor",
    insurance: "Confirm with advisor",
    other: "Confirm with advisor",
    total: "Contact for estimate",
    img: "/theme_usa_program_site/static/src/img/student-studying.jpg"
  }
];

function initUsaProgramSite() {
// Shared: mobile menu toggle for the site header.
const appHeader = document.querySelector('.app-header');
const menuBtn = appHeader && appHeader.querySelector('.app-menu-btn');
if (menuBtn) {
  const setOpen = open => { appHeader.classList.toggle('open', open); menuBtn.setAttribute('aria-expanded', open); };
  menuBtn.addEventListener('click', () => setOpen(!appHeader.classList.contains('open')));
  appHeader.querySelectorAll('.app-nav a').forEach(a => a.addEventListener('click', () => setOpen(false)));
}

// University pages: underline the section tab currently in view.
const tabLinks = [...document.querySelectorAll('.tabs a[href^="#"]')];
const tabFor = id => tabLinks.find(a => a.getAttribute('href') === '#' + id);
if (tabLinks.length && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    tabLinks.forEach(a => a.classList.remove('is-active'));
    const a = tabFor(e.target.id);
    // Scroll only the tab bar sideways; scrollIntoView would also move the page.
    if (a) { a.classList.add('is-active'); const bar = a.closest('.tabs'); if (bar.scrollWidth > bar.clientWidth) bar.scrollLeft = a.offsetLeft - 16; }
  }), { rootMargin: '-140px 0px -60% 0px' });
  tabLinks.forEach(a => { const s = document.getElementById(a.getAttribute('href').slice(1)); if (s) io.observe(s); });
}

// If an image file is missing, show a brand gradient instead of a broken-image icon.
const fallbackImg = img => { if (img.dataset.fallback) return; img.dataset.fallback = '1'; img.style.background = 'linear-gradient(135deg,#1b4473,#8fb4d1)'; img.src = 'data:image/gif;base64,R0lGODlhAQABAAAAACw='; };
document.addEventListener('error', e => { if (e.target.tagName === 'IMG' && e.target.closest('.usp, .app-header, .app-footer')) fallbackImg(e.target); }, true);
document.querySelectorAll('.usp img, .app-header img, .app-footer img').forEach(img => { if (img.complete && !img.naturalWidth) fallbackImg(img); });

// One country list (Vietnam first) for select[data-country] and for the dial-code picker on input[type=tel].
if (document.querySelector('select[data-country], .field input[type=tel]')) {
  const names = new Intl.DisplayNames(['en'], { type: 'region' });
  const list = ('AF93 AL355 DZ213 AD376 AO244 AG1 AR54 AM374 AU61 AT43 AZ994 BS1 BH973 BD880 BB1 BY375 BE32 BZ501 BJ229 BT975 BO591 BA387 BW267 BR55 BN673 BG359 BF226 BI257 ' +
    'KH855 CM237 CA1 CV238 CF236 TD235 CL56 CN86 CO57 KM269 CG242 CD243 CR506 CI225 HR385 CU53 CY357 CZ420 DK45 DJ253 DM1 DO1 EC593 EG20 SV503 GQ240 ER291 EE372 SZ268 ET251 ' +
    'FJ679 FI358 FR33 GA241 GM220 GE995 DE49 GH233 GR30 GD1 GT502 GN224 GW245 GY592 HT509 HN504 HK852 HU36 IS354 IN91 ID62 IR98 IQ964 IE353 IL972 IT39 JM1 JP81 JO962 ' +
    'KZ7 KE254 KI686 KP850 KR82 KW965 KG996 LA856 LV371 LB961 LS266 LR231 LY218 LI423 LT370 LU352 MO853 MG261 MW265 MY60 MV960 ML223 MT356 MH692 MR222 MU230 MX52 FM691 ' +
    'MD373 MC377 MN976 ME382 MA212 MZ258 MM95 NA264 NR674 NP977 NL31 NZ64 NI505 NE227 NG234 MK389 NO47 OM968 PK92 PW680 PS970 PA507 PG675 PY595 PE51 PH63 PL48 PT351 PR1 QA974 ' +
    'RO40 RU7 RW250 KN1 LC1 VC1 WS685 SM378 ST239 SA966 SN221 RS381 SC248 SL232 SG65 SK421 SI386 SB677 SO252 ZA27 SS211 ES34 LK94 SD249 SR597 SE46 CH41 SY963 ' +
    'TW886 TJ992 TZ255 TH66 TL670 TG228 TO676 TT1 TN216 TR90 TM993 TV688 UG256 UA380 AE971 GB44 US1 UY598 UZ998 VU678 VA39 VE58 VN84 YE967 ZM260 ZW263')
    .split(' ').map(s => [names.of(s.slice(0, 2)), '+' + s.slice(2)])
    .sort((a, b) => (b[0] === 'Vietnam') - (a[0] === 'Vietnam') || a[0].localeCompare(b[0], 'en'));
  document.querySelectorAll('.field input[type=tel]').forEach(input => {
  input.parentElement.querySelector('.phone-code')?.remove(); // idempotent: Odoo's Builder saves injected markup
  const wrap = document.createElement('span');
  wrap.className = 'phone-code';
  wrap.innerHTML = '<span></span><select aria-label="Country code" name="phone_code" autocomplete="tel-country-code"></select>';
  const [label, select] = wrap.children;
  select.append(...list.map(([name, code]) => new Option(`${name} (${code})`, code)));
  const show = () => label.textContent = select.value;
  select.addEventListener('change', show);
  input.form?.addEventListener('reset', () => setTimeout(show));
  show();
  input.before(wrap);
  input.parentElement.classList.add('has-phone-code');
  });
  document.querySelectorAll('select[data-country]').forEach(country => {
    country.length = 1; // keep the placeholder, drop options the Builder may have saved
    country.append(...list.map(([name]) => new Option(name)));
    country.addEventListener('change', () => {
      const code = country.form?.querySelector('select[name=phone_code]');
      const hit = list.find(([name]) => name === country.value);
      if (!code || !hit) return;
      code.value = hit[1];
      code.dispatchEvent(new Event('change'));
    });
  });
}

document.querySelectorAll('.app-nav a').forEach(a => {
  if (a.getAttribute('href') === location.pathname) {
    a.setAttribute('aria-current', 'page');
    const top = a.closest('.has-sub');
    (top ? top.querySelector(':scope > a') : a).classList.add('active');
  }
});

// ---------- index
if (document.querySelector('.usp-index #unilist')) {
const fmtYr=v=>v&&v.startsWith('$')?v+'/yr':v;
function renderUniversities(items){
 const list=document.getElementById('unilist');
 if(!list)return;
 const slice=(items||[]).slice(0,6);
 if(!slice.length){
  list.innerHTML='<p style="grid-column:1/-1;text-align:center;color:var(--usp-muted);padding:24px 0">No matching universities found. <a href="/choose#university-search" style="color:var(--usp-blue);font-weight:700">Browse all 20 universities →</a></p>';
  return;
 }
 list.innerHTML=slice.map(u=>`
  <article class="uni" data-name="${(u.name+' '+u.city+' '+u.state).toLowerCase()}" data-region="${u.region}" data-type="${u.type}" data-level="${u.level}">
   <img src="${u.img}" alt="${u.name}" loading="lazy">
   <div class="uni-body">
    <span class="usp-badge">${u.ranking}</span>
    <h3>${u.name}</h3>
    <p>${u.city}, ${u.state} · ${u.region}</p>
    <small>${u.levelLabel} · ${u.type} · Tuition: ${fmtYr(u.tuition)} (Est. Total: ${u.total})</small>
    <a class="link" href="/universities/${u.id}">Explore profile →</a>
   </div>
  </article>`).join('');
}
function filterUniversities(){
 if(!window.USA_UNIVERSITIES)return;
 const q=document.getElementById('uniSearch').value.toLowerCase().trim();
 const level=document.getElementById('uniLevel').value;
 const region=document.getElementById('uniRegion').value;
 const type=document.getElementById('uniType').value;
 const filtered=window.USA_UNIVERSITIES.filter(u=>{
  const text=(u.name+' '+u.city+' '+u.state).toLowerCase();
  return text.includes(q)&&(!level||u.level.includes(level))&&(!region||u.region===region)&&(!type||u.type===type);
 });
 renderUniversities(filtered);
}
function send(e){
 e.preventDefault();
 const t=document.getElementById('toast');
 t.style.display='block';
 setTimeout(()=>t.style.display='none',4000);
 e.target.reset();
}
if(window.USA_UNIVERSITIES)renderUniversities(window.USA_UNIVERSITIES);

Object.assign(window, { filterUniversities, send });
}


// ---------- choose
if (document.querySelector('.usp-choose #cards')) {
const fmtYr=v=>v&&v.startsWith('$')?v+'/yr':v;
const priceYr=v=>v.startsWith('$')?v+'<small> /yr</small>':`<span>${v}</span>`;
const keyFields=s=>{const f=s.split(' · '),rest=f.slice(2);return f.slice(0,2).map(x=>`<span>${x}</span>`).join('')+(rest.length?`<span class="more" title="${rest.join(', ')}">+${rest.length} more</span>`:'')};
// DePaul has no logo in the source PDF, so it gets a text tile.
const schoolLogo=u=>u.id==='depaul'
 ?'<div class="uni-logo text">DEPAUL</div>'
 :`<div class="uni-logo"><img src="/theme_usa_program_site/static/src/img/universities/logos/${u.id}.png" alt="${u.name} logo"></div>`;
let compareIds=[];
function renderChooseUniversities(){
 const cards=document.getElementById('cards');
 if(!cards||!window.USA_UNIVERSITIES)return;
 cards.innerHTML=window.USA_UNIVERSITIES.map(u=>`
  <article class="uni" data-id="${u.id}" data-name="${u.name}" data-state="${u.state} ${u.city}" data-region="${u.region}" data-level="${u.level}" data-type="${u.type}">
   <div class="photo"><img src="${u.img}" alt="${u.name}" loading="lazy"><span class="label">${u.ranking}</span></div>
   ${schoolLogo(u)}
   <div class="uni-body">
    <h3>${u.name}</h3>
    <p class="location">${u.city}, ${u.state} · ${u.region}</p>
    <div class="meta"><span class="pill">${u.type}</span><span class="pill">${u.levelLabel}</span></div>
    <div class="price"><div>Tuition<b>${priceYr(u.tuition)}</b></div><div>Est. total<b>${priceYr(u.total)}</b></div></div>
    <div class="kf-label">Key fields</div><div class="kf">${keyFields(u.fields)}</div>
    <div class="card-actions"><a class="textlink" href="/universities/${u.id}">View University Profile →</a><label class="compare"><input type="checkbox" value="${u.id}" ${compareIds.includes(u.id)?'checked':''} onchange="toggleCompare('${u.id}',this)"> Compare</label></div>
   </div>
  </article>`).join('');
}
function toggleCompare(id,cb){
 if(cb.checked){
  if(compareIds.length>=3){
   cb.checked=false;
   alert('You can compare up to 3 universities at a time.');
   return;
  }
  if(!compareIds.includes(id))compareIds.push(id);
 }else{
  compareIds=compareIds.filter(x=>x!==id);
 }
 renderCompareTable();
}
function renderCompareTable(){
 const table=document.querySelector('.comparebox table');
 if(!table||!window.USA_UNIVERSITIES)return;
 const picked=compareIds.map(id=>window.USA_UNIVERSITIES.find(u=>u.id===id)).filter(Boolean);
 const cols=[picked[0]||null,picked[1]||null,picked[2]||null];
 const cell=(u,fn,placeholder)=>u?fn(u):`<span style="color:#8a99ad">${placeholder}</span>`;
 table.innerHTML=`
  <thead><tr>
   <th>What to compare</th>
   <th>${cols[0]?cols[0].name:'University A'}</th>
   <th>${cols[1]?cols[1].name:'University B'}</th>
   <th>${cols[2]?cols[2].name:'University C'}</th>
  </tr></thead>
  <tbody>
   <tr><td>Location</td>${cols.map(u=>`<td>${cell(u,x=>`${x.city}, ${x.state} · ${x.region}`,'City & State')}</td>`).join('')}</tr>
   <tr><td>Institution type</td>${cols.map(u=>`<td>${cell(u,x=>x.type,'Public / Private')}</td>`).join('')}</tr>
   <tr><td>Study level</td>${cols.map(u=>`<td>${cell(u,x=>x.levelLabel,'Undergraduate / Graduate')}</td>`).join('')}</tr>
   <tr><td>Key fields</td>${cols.map(u=>`<td>${cell(u,x=>x.fields,'Program availability')}</td>`).join('')}</tr>
   <tr><td>Tuition</td>${cols.map(u=>`<td>${cell(u,x=>fmtYr(x.tuition),'Verify with university')}</td>`).join('')}</tr>
   <tr><td>Estimated annual cost</td>${cols.map(u=>`<td>${cell(u,x=>fmtYr(x.total),'Verify with university')}</td>`).join('')}</tr>
   <tr><td>Recognition / Pathway</td>${cols.map(u=>`<td>${cell(u,x=>x.ranking,'Ranking / Pathway')}</td>`).join('')}</tr>
   <tr><td>University profile</td>${cols.map(u=>`<td>${cell(u,x=>`<a class="textlink" href="/universities/${x.id}">View profile →</a>`,'Select above')}</td>`).join('')}</tr>
  </tbody>`;
}
function filterUniversities(){
 const q=document.getElementById('search').value.toLowerCase().trim();
 const level=document.getElementById('level').value;
 const region=document.getElementById('region').value;
 const type=document.getElementById('type').value;
 let visible=0;
 document.querySelectorAll('.uni').forEach(card=>{
  const matchText=(card.dataset.name+' '+card.dataset.state).toLowerCase().includes(q);
  const matchLevel=!level||card.dataset.level.includes(level);
  const matchRegion=!region||card.dataset.region===region;
  const matchType=!type||card.dataset.type===type;
  const show=matchText&&matchLevel&&matchRegion&&matchType;
  card.style.display=show?'':'none';
  if(show)visible++;
 });
 document.getElementById('count').textContent='Showing '+visible+' partner universit'+(visible===1?'y':'ies');
}
renderChooseUniversities();
renderCompareTable();
filterUniversities();
document.querySelectorAll('#search,#level,#region,#type').forEach(el=>el.addEventListener('change',filterUniversities));
document.getElementById('search').addEventListener('input',filterUniversities);

Object.assign(window, { filterUniversities, toggleCompare });
}

if (document.querySelector('.usp-find-scholarships #results, .usp-check-eligibility #eligibilityForm')) {
// Shared by find-scholarships.html and check-eligibility.html. Load after universities-data.js.
// SAMPLE DATA: the source PDF/DOCX has no scholarship info. University facts (name, state, level, cost) are real
// (universities-data.js); award names, amounts, deadlines and GPA below are placeholders. Replace with official data.
// [name, field, type, amount, period, deadline, status, level, gpa]
const sampleAwards = {
 ucf:["International Student Excellence Award","Business","Merit-based",15000,"per year","March 15, 2027","Open","Undergraduate","3.5"],
 utsa:["Graduate Merit Scholarship","Computer Science","Merit-based",12000,"per year","March 30, 2027","Open","Graduate","Program-specific"],
 mst:["Engineering Excellence Award","Engineering","Merit-based",9000,"per year","April 15, 2027","Open","Undergraduate","3.4"],
 uis:["Graduate Data & Computing Scholarship","Computer Science","Merit-based",6000,"per year","March 1, 2027","Open","Graduate","Program-specific"],
 fiu:["International Transfer Award","Computer Science","Merit-based",5000,"per year","May 10, 2027","Upcoming","Undergraduate","Varies by applicant"],
 uwyo:["International Student Tuition Award","Engineering","Merit-based",8000,"per year","May 1, 2027","Upcoming","Undergraduate","3.2"],
 lsu:["International Student Tuition Grant","Business","Need-based",7000,"per year","June 15, 2027","Upcoming","Undergraduate","Varies by applicant"],
 unr:["Global Engineering Scholarship","Engineering","Merit-based",11000,"per year","April 20, 2027","Open","Undergraduate","3.4"],
 uic:["International Merit Scholarship","Computer Science","Merit-based",9500,"per year","February 15, 2027","Open","Graduate","Program-specific"],
 utah:["Global Academic Achievement Scholarship","Engineering","Merit-based",10000,"per year","April 1, 2027","Open","Undergraduate","3.3"],
 auburn:["International Student Support Grant","Business","Need-based",4000,"per year","June 1, 2027","Upcoming","Undergraduate","Varies by applicant"],
 umb:["Global Scholars Award","Computer Science","Merit-based",6500,"per year","March 20, 2027","Open","Undergraduate","3.2"],
 acla:["Pathway Transfer Scholarship","Business","Departmental",3000,"per year","May 30, 2027","Upcoming","Undergraduate","Varies by applicant"],
 adelphi:["Graduate Business Scholarship","Business","Departmental",14000,"per year","March 10, 2027","Open","Graduate","Program-specific"],
 dayton:["International Education Award","Education","Merit-based",10500,"per year","April 5, 2027","Open","Graduate","Program-specific"],
 gonzaga:["Global Leaders Scholarship","Business","Merit-based",18000,"per year","February 20, 2027","Open","Undergraduate","3.6"],
 seattle:["International Technology Scholarship","Computer Science","Merit-based",16000,"per year","March 25, 2027","Open","Graduate","Program-specific"],
 acdc:["Transfer Pathway Grant","Arts & Humanities","Need-based",2500,"per year","June 10, 2027","Upcoming","Undergraduate","Varies by applicant"],
 au:["International Service Scholarship","Arts & Humanities","Merit-based",17000,"per year","February 28, 2027","Open","Undergraduate","3.5"],
 depaul:["Graduate Global Scholars Award","Business","Departmental",22000,"total award","February 1, 2027","Open","Graduate","Program-specific"]
};
const visualLabels = ["CAMPUS & STUDENT LIFE","ACADEMIC EXCELLENCE","STUDENT OPPORTUNITIES","GRADUATE STUDIES","LEARNING & DISCOVERY","GLOBAL SCHOLARS"];
const scholarships = window.USA_UNIVERSITIES.map((u,i)=>{
 const [name,field,type,amount,period,deadline,status,level,gpa] = sampleAwards[u.id];
 const grad = level==="Graduate";
 return {id:i+1,uni:u.id,name,university:u.name,location:u.state,level:u.level==="Undergraduate"?"Undergraduate":level,field,type,amount,amountText:"Up to $"+amount.toLocaleString("en-US"),period,deadline,status,
  gpa:gpa.match(/^\d/)?gpa+" (illustrative)":gpa,english:"As required by the university",coverage:"Tuition support",
  renewal:grad?"Program-specific conditions":"Subject to university renewal criteria",
  img:u.img,mark:u.id.toUpperCase(),label:visualLabels[i%visualLabels.length]};
});



// ---------- find-scholarships
if (document.querySelector('.usp-find-scholarships #results')) {
// DePaul has no logo in the source PDF, so it keeps the text mark.
const schoolMark = s => s.uni==="depaul"
 ? `<span class="card-image-mark">${s.mark}</span>`
 : `<span class="card-image-mark has-logo"><img src="/theme_usa_program_site/static/src/img/universities/logos/${s.uni}.png" alt="${s.university} logo"></span>`;
const $ = id => document.getElementById(id);
let selected = [];
const filters = ["universityFilter","locationFilter","levelFilter","fieldFilter","typeFilter","amountFilter","deadlineFilter"];
function populateOptions(id, values){const el=$(id); values.forEach(v=>{const o=document.createElement("option");o.value=v;o.textContent=v;el.appendChild(o);});}
populateOptions("universityFilter",[...new Set(scholarships.map(s=>s.university))]);
populateOptions("locationFilter",[...new Set(scholarships.map(s=>s.location))]);
function filteredData(){
 const q=$("searchInput").value.trim().toLowerCase();
 let data=scholarships.filter(s=>{
  const matchesQ=!q||`${s.name} ${s.university} ${s.location}`.toLowerCase().includes(q);
  const checks=[["universityFilter",s.university],["locationFilter",s.location],["levelFilter",s.level],["fieldFilter",s.field],["typeFilter",s.type],["deadlineFilter",s.status]];
  const matches=checks.every(([id,val])=>!$(id).value||$(id).value===val);
  const a=$("amountFilter").value;let amountOk=true;
  if(a==="5000") amountOk=s.amount<5000;
  if(a==="10000") amountOk=s.amount>=5000&&s.amount<=10000;
  if(a==="20000") amountOk=s.amount>10000&&s.amount<=20000;
  if(a==="20001") amountOk=s.amount>20000;
  return matchesQ&&matches&&amountOk;
 });
 const sort=$("sortSelect").value;
 if(sort==="high")data.sort((a,b)=>b.amount-a.amount);
 if(sort==="low")data.sort((a,b)=>a.amount-b.amount);
 if(sort==="name")data.sort((a,b)=>a.name.localeCompare(b.name));
 return data;
}
function render(){
 const data=filteredData();$("resultCount").textContent=data.length;
 $("results").innerHTML=data.length?data.map(s=>`
  <article class="usp-card">
   <div class="card-image">
    <img src="${s.img}" alt="Illustrative university campus and student life" loading="lazy" onerror="this.style.display='none';this.parentElement.style.background='linear-gradient(135deg,#244b75,#8fb4d1)'">
    ${schoolMark(s)}
    <span class="card-image-label">${s.label}</span>
   </div>
   <div class="card-top"><span class="usp-badge">${s.type}</span><span class="status ${s.status==="Upcoming"?"upcoming":""}">${s.status}</span></div>
   <h3>${s.name}</h3><div class="uni">${s.university} · ${s.location}</div>
   <div class="amount">${s.amountText}<small> / ${s.period}</small></div>
   <div class="card-meta">
    <div><span class="meta-label">STUDY LEVEL</span><span class="meta-value">${s.level}</span></div>
    <div><span class="meta-label">ACADEMIC FIELD</span><span class="meta-value">${s.field}</span></div>
    <div><span class="meta-label">APPLICATION DEADLINE</span><span class="meta-value">${s.deadline}</span></div>
    <div><span class="meta-label">ELIGIBILITY</span><span class="meta-value">${s.gpa}</span></div>
   </div>
   <div class="card-bottom"><a class="text-link" href="/universities/${s.uni}#scholarships">View Details →</a>
   <label class="compare-check"><input type="checkbox" ${selected.includes(s.id)?"checked":""} onchange="toggleCompare(${s.id},this.checked)"> Compare</label></div>
  </article>`).join(""):`<div class="empty"><strong>No scholarships found.</strong><br>Try changing or clearing your filters.</div>`;
 updateCompareBar();
}
function toggleCompare(id,checked){
 if(checked){if(selected.length>=3){alert("You can compare up to 3 scholarships at a time.");render();return;}selected.push(id);}
 else selected=selected.filter(x=>x!==id);
 updateCompareBar();
}
function updateCompareBar(){
 $("compareBar").style.display=selected.length?"block":"none";
 $("compareCount").textContent=`${selected.length} scholarship${selected.length===1?"":"s"} selected`;
 $("openCompare").disabled=selected.length<2;
 $("openCompare").style.opacity=selected.length<2?".55":"1";
 $("openCompare").style.cursor=selected.length<2?"not-allowed":"pointer";
}
function openCompare(){
 if(selected.length<2)return;
 const rows=selected.map(id=>scholarships.find(s=>s.id===id));
 const fields=[["University",s=>s.university],["Location",s=>s.location],["Award Amount",s=>`${s.amountText} / ${s.period}`],["Study Level",s=>s.level],["Academic Field",s=>s.field],["Scholarship Type",s=>s.type],["Eligibility / GPA",s=>s.gpa],["English Requirement",s=>s.english],["Coverage",s=>s.coverage],["Application Deadline",s=>s.deadline],["Status",s=>s.status],["Renewal Conditions",s=>s.renewal]];
 let table='<table class="compare-table"><thead><tr><th>Comparison</th>'+rows.map(s=>`<th>${s.name}</th>`).join("")+'</tr></thead><tbody>';
 fields.forEach(([label,fn])=>{table+=`<tr><th class="table-label">${label}</th>`+rows.map(s=>`<td>${fn(s)}</td>`).join("")+'</tr>';});
 table+='</tbody></table><p class="disclaimer">Comparison uses sample data for demonstration. Confirm current award values and requirements with each university’s official scholarship page.</p>';
 $("compareTable").innerHTML=table;$("compareModal").style.display="flex";document.body.style.overflow="hidden";
}
function closeCompare(){$("compareModal").style.display="none";document.body.style.overflow="";}
filters.forEach(id=>$(id).addEventListener("change",render));
$("searchInput").addEventListener("input",render);$("sortSelect").addEventListener("change",render);
$("resetBtn").addEventListener("click",()=>{$("searchInput").value="";filters.forEach(id=>$(id).value="");$("sortSelect").value="featured";render();});
$("clearCompare").addEventListener("click",()=>{selected=[];render();});
$("openCompare").addEventListener("click",openCompare);
$("closeModal").addEventListener("click",closeCompare);
$("compareModal").addEventListener("click",e=>{if(e.target===$("compareModal"))closeCompare();});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeCompare();});
render();

Object.assign(window, { toggleCompare });
}


// ---------- check-eligibility
if (document.querySelector('.usp-check-eligibility #eligibilityForm')) {
// An award with no numeric GPA ("Program-specific", "Varies by applicant") has no GPA cut-off.
const awards=scholarships.map(s=>({...s,uni:s.university,state:s.location,minGpa:parseFloat(s.gpa)||0}));
const $=id=>document.getElementById(id);
function normalizeGpa(value,scale){return Number(value)/Number(scale)*4}
function amountMatches(amount,choice){if(!choice)return true;if(choice==="5000")return amount<5000;if(choice==="10000")return amount>=5000&&amount<=10000;if(choice==="20000")return amount>10000&&amount<=20000;if(choice==="20001")return amount>20000;return true}
function makeCard(a,category){return `<article class="match-card"><div><h4>${a.name}</h4><div class="uni">${a.uni} · ${a.state}</div><div class="match-meta"><span><b>Award:</b> Up to $${a.amount.toLocaleString()}</span><span><b>Level:</b> ${a.level}</span><span><b>GPA:</b> ${a.gpa}</span><span><b>Deadline:</b> ${a.deadline}</span><span><b>Coverage:</b> ${a.coverage}</span></div>${category==="review"?'<div class="hint">Some criteria or profile details need further confirmation.</div>':''}</div><div class="match-actions"><a class="linkbtn" href="/scholarships/find-scholarships">View Scholarship →</a></div></article>`}
const addOptions=(id,values)=>values.forEach(v=>$(id).add(new Option(v,v)));
addOptions("state",[...new Set(awards.map(a=>a.state))].sort());
addOptions("university",awards.map(a=>a.uni).sort());
$("eligibilityForm").addEventListener("submit",e=>{
 e.preventDefault();
 const education=$("education").value,level=$("level").value,major=$("major").value,state=$("state").value,uni=$("university").value,type=$("type").value,award=$("award").value;
 const gpa=normalizeGpa($("gpa").value,$("scale").value);
 const english=$("test").value;
 let potential=[],review=[],no=[];
 awards.forEach(a=>{
  let hardFail=(a.level!==level)||(state&&a.state!==state)||(uni&&a.uni!==uni)||(type&&a.type!==type)||!amountMatches(a.amount,award);
  if(hardFail){no.push(a);return}
  let fieldMatch=major==="Undecided / Other"||a.field===major;
  let gpaMatch=gpa>=a.minGpa;
  if(!gpaMatch){no.push(a);return}
  if(!fieldMatch||!english||english==="None"){review.push(a);return}
  potential.push(a);
 });
 $("matchTotal").textContent=potential.length;$("reviewTotal").textContent=review.length;$("noTotal").textContent=no.length;
 $("matches").innerHTML=potential.length?potential.map(a=>makeCard(a,"match")).join(""):'<div class="match-card"><div><h4>No potential matches in this demo dataset yet</h4><div class="uni">Try broadening your preferences or review the other opportunities below.</div></div></div>';
 $("review").innerHTML=review.length?review.map(a=>makeCard(a,"review")).join(""):'<div class="match-card"><div><h4>No additional-information matches</h4><div class="uni">All remaining sample opportunities were assessed using the information provided.</div></div></div>';
 $("notMatched").innerHTML=no.length?no.map(a=>makeCard(a,"no")).join(""):'<div class="match-card"><div><h4>No criteria-not-matched opportunities</h4><div class="uni">Good news: none of the sample opportunities were excluded by the selected criteria.</div></div></div>';
 $("noGroup").style.display=no.length?"block":"none";
 $("checker").style.display="none";$("resultsSection").style.display="block";window.scrollTo({top:0,behavior:"smooth"});
});
$("clearBtn").addEventListener("click",()=>{$("eligibilityForm").reset();});
$("editBtn").addEventListener("click",()=>{$("resultsSection").style.display="none";$("checker").style.display="block";window.scrollTo({top:0,behavior:"smooth"});});

}

}

// ---------- plan-application
if (document.querySelector('.usp-plan-application #taskRows')) {
const KEY="usaProgramScholarshipPlan";
const el=id=>document.getElementById(id);
const fields={scholarship:"scholarshipName",university:"universityName",deadline:"deadline",intake:"intake"};
const checks=[...document.querySelectorAll(".taskcheck")];
let tasks=[];let nextId=1;
function save(){
 const data={checks:checks.map(c=>c.checked),tasks};
 for(const k in fields)data[k]=el(fields[k]).value;
 try{localStorage.setItem(KEY,JSON.stringify(data));return true}catch(e){return false}
}
function showProgress(done,total,noun,text,percent,fill){const pct=total?Math.round(done/total*100):0;el(text).textContent=`${done} of ${total} ${noun} completed`;el(percent).textContent=pct+"%";el(fill).style.width=pct+"%";}
function updateChecklist(){showProgress(checks.filter(c=>c.checked).length,checks.length,"items","progressText","progressPercent","progressFill");}
function updateTaskProgress(){el("emptyNote").style.display=tasks.length?"none":"block";showProgress(tasks.filter(t=>t.done||t.status==="Completed").length,tasks.length,"tasks","taskProgress","taskPercent","taskFill");}
function renderTasks(){el("taskRows").innerHTML=tasks.map(t=>`<tr data-id="${t.id}" class="${t.done?"done":""}"><td><input type="checkbox" ${t.done?"checked":""} onchange="toggleTask(${t.id},this.checked)" aria-label="Mark task complete"></td><td><input type="text" value="${escapeHtml(t.name)}" oninput="editTask(${t.id},'name',this.value)" aria-label="Task name"></td><td><input type="date" value="${t.date}" onchange="editTask(${t.id},'date',this.value)" aria-label="Due date"></td><td><select onchange="editTask(${t.id},'status',this.value)"><option ${t.status==="Not Started"?"selected":""}>Not Started</option><option ${t.status==="In Progress"?"selected":""}>In Progress</option><option ${t.status==="Completed"?"selected":""}>Completed</option></select></td><td><button class="secondary" style="padding:6px 9px" onclick="removeTask(${t.id})">Remove</button></td></tr>`).join("");updateTaskProgress();}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
// Updates the row in place: re-rendering the table here drops focus and swallows the user's next click.
function syncRow(t){const row=document.querySelector(`#taskRows tr[data-id="${t.id}"]`);row.classList.toggle("done",t.done);row.querySelector('input[type="checkbox"]').checked=t.done;row.querySelector("select").value=t.status;updateTaskProgress();save();}
function toggleTask(id,v){const t=tasks.find(x=>x.id===id);if(t){t.done=v;t.status=v?"Completed":(t.status==="Completed"?"In Progress":t.status);syncRow(t);}}
function editTask(id,key,value){const t=tasks.find(x=>x.id===id);if(!t)return;t[key]=value;if(key==="status")t.done=value==="Completed";syncRow(t);}
function removeTask(id){tasks=tasks.filter(t=>t.id!==id);renderTasks();save();}
el("addTask").addEventListener("click",()=>{tasks.push({id:nextId++,name:"New application task",date:"",status:"Not Started",done:false});renderTasks();save();});
el("savePlan").addEventListener("click",()=>{alert(save()?"Your plan has been saved in this browser.":"Your browser is blocking saving, so the plan could not be saved.");});
el("clearPlan").addEventListener("click",()=>{if(confirm("Clear all tasks from this planner?")){tasks=[];renderTasks();save();}});
try{const saved=JSON.parse(localStorage.getItem(KEY)||"null");if(saved){for(const k in fields)el(fields[k]).value=saved[k]||"";checks.forEach((c,i)=>c.checked=!!(saved.checks||[])[i]);tasks=saved.tasks||[];nextId=Math.max(0,...tasks.map(t=>t.id))+1;}}catch(e){}
checks.forEach(c=>c.addEventListener("change",()=>{updateChecklist();save();}));
Object.values(fields).forEach(id=>{el(id).addEventListener("input",save);el(id).addEventListener("change",save);});
updateChecklist();renderTasks();

Object.assign(window, { toggleTask, editTask, removeTask });
}


// ---------- cte
if (document.querySelector('.usp-cte #courseSearch')) {
const filters=[...document.querySelectorAll('.filter')], courses=[...document.querySelectorAll('.course')], search=document.getElementById('courseSearch'), empty=document.getElementById('emptyState');
let active='all';
function update(){const q=search.value.trim().toLowerCase();let shown=0;courses.forEach(c=>{const okCat=active==='all'||c.dataset.cat===active;const okText=c.innerText.toLowerCase().includes(q);c.style.display=okCat&&okText?'':'none';if(okCat&&okText)shown++});empty.style.display=shown?'none':'block'}
filters.forEach(b=>b.addEventListener('click',()=>{filters.forEach(x=>x.classList.remove('active'));b.classList.add('active');active=b.dataset.filter;update()}));search.addEventListener('input',update);

}


// ---------- global-contacts
if (document.querySelector('.usp-global-contacts #countryGrid')) {
function filterCountries(){
 const q=document.getElementById('search').value.toLowerCase().trim();
 const t=document.getElementById('type').value;
 let count=0;
 document.querySelectorAll('.country').forEach(c=>{
  const ok=c.dataset.name.includes(q)&&(!t||c.dataset.type===t);
  c.style.display=ok?'flex':'none';
  if(ok)count++;
 });
 document.getElementById('empty').style.display=count?'none':'block';
}
function sendForm(e){
 e.preventDefault();
 const toast=document.getElementById('toast');
 toast.style.display='block';
 setTimeout(()=>toast.style.display='none',4200);
 e.target.reset();
}

Object.assign(window, { filterCountries, sendForm });
}


// ---------- matching-results
if (document.querySelector('.usp-matching-results')) {
function toggleSave(button){button.classList.toggle('saved');button.textContent=button.classList.contains('saved')?'♥ Saved':'♡ Save'}

Object.assign(window, { toggleSave });
}

}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initUsaProgramSite);
} else {
  initUsaProgramSite();
}
