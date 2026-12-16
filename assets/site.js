{

const $=id=>document.getElementById(id)||document.createElement(id==='q'?'input':'div');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const lst=a=>a.map(([b,s,e])=>`<li>${e?`<em>${esc(e)}</em>`:''}<b>${esc(b)}</b>${s?`<span>${esc(s)}</span>`:''}</li>`).join('');

$('today').textContent=new Date().toLocaleDateString('en-GB',{weekday:'short',day:'2-digit',month:'short',year:'numeric'});

$('sdg').innerHTML=[[4,'#c5192d','EDUCATION'],[7,'#e0a800','ENERGY'],[9,'#fd6925','INDUSTRY'],[12,'#bf8b2e','PRODUCTION'],[13,'#3f7e44','CLIMATE']]
 .map(([n,c,t])=>`<span style="background:${c}" title="SDG ${n}">${n}<i>${t}</i></span>`).join('');

const T=[['Paper','Review on microalgal biodiesel production accepted in Thermal Science and Applications'],['Industry','Quest Global LEAP session for students, 25 Nov 2026'],['Paper','Nanocomposites 12(1): carbon fibre / graphene epoxy nanocomposite'],['Service','Reviewer, IEEE NMITCON 2026'],['Patent','ML-integrated IoT system for smart waste segregation published, No. 202541115856'],['Award','Batch topper, AICTE PG Certification in ITS for EVs, NIT Surathkal (CGPA 9.56)']];
const tk=T.map(([a,b])=>`<span><em>${esc(a)}</em>${esc(b)}</span>`).join('');
$('tick').innerHTML=tk+tk;

const H=[
 ['Research','RESEARCH · DEC 2026','Review accepted in Thermal Science and Applications','“Linking catalysis, fuel quality and process energy in microalgal biodiesel production: a systematic review”, with H. Harish, K. Rama Krishnaiah, Younus Pasha and A. Brahmaiah.','TSA'],
 ['Research','RESEARCH · 2026','Paper in Nanocomposites (Taylor & Francis)','Mechanical and tribological performance of bi-directional carbon fiber / graphene reinforced epoxy nanocomposite, 12(1), 81–106.','NC'],
 ['Research','RESEARCH · 2026','Paper in Journal of Alloys and Metallurgical Systems','Impact of hot rolling on copper-based metal matrix composites reinforced with titanium carbide.','JA'],
 ['Service','INDUSTRY CONNECT · 25 NOV 2026','Quest Global LEAP Session for mechanical students','Expert lecture by industry, reaching 23 students.','QG'],
 ['Service','INDUSTRY CONNECT · 04 NOV 2026','Industrial visit to Sri Chamundeswari Sugars Ltd, Mandya','22 students visited the Sakthi Group plant at K.M. Doddi.','IV'],
 ['Service','SERVICE · OCT 2026','Reviewer for IEEE NMITCON 2026','4th IEEE International Conference on Networks, Multimedia and Information Technology, with IEEE Bangalore Section.','RV'],
 ['Awards','PATENT · 12 DEC 2025','Patent published: ML-integrated IoT system for smart waste segregation','Indian Patent Application No. 202541115856, Patent Office Journal 50/2025.','IP'],
 ['Awards','AWARD & RECOGNITION · DEC 2025','Highest CGPA (9.56) in the batch at NIT Surathkal','Six-month AICTE-sponsored PG Certification (QIP) in Intelligent Transport Systems for Electric Vehicles.','9.56'],
 ['Service','ORGANISED · 4–6 DEC 2025','Workshop on Research Methodology','Coordinator, three-day workshop at NMIT.','RM'],
 ['Service','ORGANISED · 22–26 JUL 2025','FDP & Workshop: Fusion 360 for Next-Gen Engineering Skill Development','Coordinator, five-day programme at NMIT.','F360'],
 ['Research','RESEARCH · JUN 2025','Paper in CT&F – Ciencia, Tecnología y Futuro','Injection parameter optimization for efficient biodiesel blends in compression ignition engine.','CT']
];
let hf='All';
const cats=['All','Research','Awards','Service'];
$('hf').innerHTML=cats.map(c=>`<button data-c="${c}" aria-pressed="${c==='All'}">${c}<b>${c==='All'?H.length:H.filter(h=>h[0]===c).length}</b></button>`).join('');
const car=$('car');
const drawH=()=>{const r=H.filter(h=>hf==='All'||h[0]===hf);car.innerHTML=r.map(([c,l,t,p,a])=>`<div class="slide"><div class="av">${esc(a)}</div><div><small>${esc(l)}</small><h4>${esc(t)}</h4><p>${esc(p)}</p></div></div>`).join('');car.scrollTo({left:0});pos()};
const n=()=>car.children.length;
const idx=()=>Math.round(car.scrollLeft/Math.max(1,car.clientWidth));
const pos=()=>{$('pos').textContent=`${idx()+1} of ${n()}`};
const go=d=>{const i=Math.min(n()-1,Math.max(0,idx()+d));car.children[i]?.scrollIntoView({behavior:'smooth',block:'nearest',inline:'start'})};
car.addEventListener('scroll',()=>{clearTimeout(car._t);car._t=setTimeout(pos,80)});
$('prev').addEventListener('click',()=>go(-1));$('next').addEventListener('click',()=>go(1));
car.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')go(-1);if(e.key==='ArrowRight')go(1)});
$('hf').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;hf=b.dataset.c;$('hf').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));drawH()});
drawH();

$('st').innerHTML=[
 ['Publications','25','journal & conference papers',''],['Citations','121','h-index 5 · i10-index 3','g'],['Patents published','2','2021 and 2025',''],['Funded projects guided','5','KSCST 38th–44th series, TEQIP-II','g'],
 ['Ph.D. scholars','1','Nitte (Deemed to be University)',''],['Programmes organised','2','FDP & workshop, 2025','g'],['Teaching experience','14+','years at NMIT since 2012',''],['Industry connect','2','AY 2026-27 · 45 students','g']
].map(([a,b,c,g])=>`<div class="st ${g}"><span>${esc(a)}</span><strong>${esc(b)}</strong><small>${esc(c)}</small></div>`).join('');

const fig={
 blade:`<svg viewBox="0 0 300 140" aria-hidden="true"><path d="M10 35 C90 25 170 20 290 45" stroke="#d9a21b" stroke-width="2" fill="none"/><path d="M10 115 C100 125 180 115 290 95" stroke="#fd6925" stroke-width="2" fill="none"/><path d="M60 90 C80 50 150 40 210 50 C245 57 260 70 255 80 C215 75 170 83 140 100 C110 117 75 117 60 90Z" fill="#d79aa2" stroke="#fff"/><g fill="#7b1e2b" stroke="#f3c969"><circle cx="90" cy="87" r="5"/><circle cx="120" cy="75" r="6"/><circle cx="155" cy="65" r="6"/><circle cx="190" cy="61" r="5"/></g></svg>`,
 fuel:`<svg viewBox="0 0 300 140" aria-hidden="true"><g fill="#d9a21b"><rect x="40" y="90" width="26" height="38"/><rect x="80" y="66" width="26" height="62"/><rect x="120" y="50" width="26" height="78"/><rect x="160" y="58" width="26" height="70"/></g><path d="M40 55 C90 36 140 28 250 40" stroke="#f4d3d6" stroke-width="2.5" fill="none"/><circle cx="235" cy="90" r="24" fill="none" stroke="#fff" stroke-width="3"/><path d="M235 90 l13 -13" stroke="#fd6925" stroke-width="3"/></svg>`,
 flow:`<svg viewBox="0 0 300 140" aria-hidden="true"><g stroke="#f4d3d6" fill="none" stroke-width="1.6"><path d="M10 30 C90 30 120 22 290 30"/><path d="M10 50 C90 50 120 42 290 50"/><path d="M10 90 C90 90 120 98 290 90"/><path d="M10 110 C90 110 120 118 290 110"/></g><path d="M80 70 C120 55 190 57 230 70 C190 77 120 81 80 70Z" fill="#d79aa2" stroke="#fff"/><path d="M150 65 C180 61 210 65 290 59" stroke="#d9a21b" stroke-width="2" stroke-dasharray="4 4" fill="none"/></svg>`,
 comp:`<svg viewBox="0 0 300 140" aria-hidden="true"><g stroke="#f4d3d6" stroke-width="1.2">${Array.from({length:9},(_,i)=>`<line x1="${50+i*25}" y1="25" x2="${50+i*25}" y2="115"/>`).join('')}${Array.from({length:5},(_,i)=>`<line x1="40" y1="${30+i*20}" x2="260" y2="${30+i*20}"/>`).join('')}</g><g fill="#d9a21b">${[[70,48],[130,72],[190,40],[160,100],[230,86],[95,92]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5"/>`).join('')}</g></svg>`
};
$('rh').innerHTML=[
 ['blade','Cooling gas turbine blades','Conjugate heat transfer in radially cooled nozzle guide vanes, rib-turbulated passages, film cooling and thermal barrier coatings, from the Ph.D. at VTU to current projects.'],
 ['fuel','Cleaner fuels for diesel engines','Injection timing, opening pressure and blend ratio for methyl-ester and microalgal biodiesels, optimised with Taguchi, RSM and ANN.'],
 ['flow','Transition and turbulence in CFD','Transition models in the RANS3D URANS code (CSIR–NAL), validated on flat plates and the SD7003 aerofoil; wing, cascade and compressor studies.'],
 ['comp','Composites and tribology','Nano-reinforced polymer and metal matrix composites: wear, corrosion, moisture absorption and hot-rolling behaviour.']
].map(([k,t,p])=>`<article>${fig[k]}<div><h3>${esc(t)}</h3><p>${esc(p)}</p></div></article>`).join('');

const P=[
 ['j',2026,'Linking catalysis, fuel quality and process energy in microalgal biodiesel production: a systematic review','H. Harish, K. Rama Krishnaiah, Younus Pasha, G. L. Arun Kumar, A. Brahmaiah','Thermal Science and Applications (in press)'],
 ['j',2026,'Mechanical and tribological performance of bi-directional carbon fiber/graphene reinforced epoxy nanocomposite','H. Jagadeesh, P. Sampathkumaran, R. R. N. Sailaja, C. Shravankumar et al., incl. G. L. Arun Kumar','Nanocomposites 12(1), 81–106'],
 ['j',2026,'Impact of hot rolling on the mechanical characteristics and microstructure of copper-based metal matrix composites reinforced with titanium carbide','S. Harish, R. Keshavamurthy, K. Kumar, G. L. Arun Kumar et al.','J. of Alloys and Metallurgical Systems, 100252'],
 ['j',2025,'Effect of injection parameters on compression ignition engines: a review of methyl ester oil applications','H. Harish et al., incl. G. L. Arun Kumar','European J. of Sustainable Development Research','https://doi.org/10.29333/ejosdr/17495'],
 ['j',2025,'Injection parameter optimization for efficient biodiesel blends in compression ignition engine','H. Harish et al., incl. G. L. Arun Kumar','CT&F – Ciencia, Tecnología y Futuro 15(1), 31–46','https://doi.org/10.29047/01225383.1390'],
 ['j',2025,'Production optimization of castor oil biodiesel using RSM and ANN','G. L. Arun Kumar','Indian J. of Environmental Protection 45(7)'],
 ['j',2024,'Impact of thermal barrier coatings on temperature distribution of high-pressure gas turbine rotor blades: a computational study','K. Amith Shetty, M. P. Bharath, K. Ganesh, N. Kapilan, G. L. Arun Kumar, S. Sadashiva Prabhu','Cogent Engineering 11(1), 2416486'],
 ['j',2024,'Influence of carbon nano fibres on friction and wear characteristics of polymer composites synthesized by fused deposition modelling','N. H. Kumar, H. Adarsha, R. Keshavamurthy, G. L. Arun Kumar','J. Inst. Eng. India: Series D'],
 ['c',2024,'Computational algorithm to generate NACA series profile for aircraft wing design','G. L. Arun Kumar, P. B. Shetty, C. A. Somiah, S. Rao','IEEE NMITCON 2024'],
 ['j',2023,'Production optimisation of mixed oil (rubber seed oil–fish oil) feedstock using RSM and ANN','H. V. Srikanth, B. A. Praveena, G. L. Arun Kumar et al.','Int. J. of Ambient Energy 44(1), 2336–2346'],
 ['j',2023,'Influence of injection timing, injector opening pressure and blend percentage on engine performance and emissions (Taguchi and RSM, CAOME)','G. L. Arun Kumar','J. of Mines, Metals and Fuels 70(10A), 442–450'],
 ['c',2022,'Conjugate heat transfer analysis of stationary rib turbulated system in nozzle guide vane','G. L. Arun Kumar, P. B. Shetty, M. Acharya et al.','AIP Conference Proceedings 2615, 040009'],
 ['j',2022,'Effect of nano particles on dry sliding wear and corrosion behaviour of Al-Mg/Al₂O₃ composites','G. L. Arun Kumar','Surface Topography: Metrology and Properties'],
 ['j',2022,'Numerical investigation on aerodynamic and structural performance of centrifugal compressor','G. L. Arun Kumar','Gradiva Review Journal 8(7)'],
 ['c',2021,'Moisture absorption and mechanical properties of natural/glass fibre reinforced polymer hybrid composites','G. L. Arun Kumar et al.','Materials Today: Proceedings'],
 ['j',2021,'Industry 4.0 indium gallium nitride diode laser engraver','G. L. Arun Kumar et al.','IJRAME 9(7)'],
 ['j',2020,'Combustion, performance and emission characteristics of dairy-washed milk scum biodiesel in a dual cylinder CI engine','H. V. Srikanth, J. Venkatesh, S. Godiganur, B. Manne, S. Bharath Kumar et al., incl. G. L. Arun Kumar','Energy Sources, Part A, vol. 42'],
 ['j',2020,'Conjugate heat transfer analysis of a radially cooled nozzle guide vane in an aero gas turbine engine','G. L. Arun Kumar, B. P. Shetty, R. K. Mishra','Int. J. of Turbo & Jet-Engines'],
 ['j',2020,'Conjugate heat transfer and flow field for flat plate with film cooling technique','G. L. Arun Kumar, B. P. Shetty, Madhusudhan','GIS Science Journal 7(8)'],
 ['c',2020,'Numerical investigation for heat transfer of radially cooled gas turbine vane (Best Paper Award)','G. L. Arun Kumar, B. P. Shetty, S. Majumdar','22nd ISTE State-Level Faculty Convention'],
 ['j',2019,'Fabrication and experimentation of diffuser augmented wind turbine','S. Borkar, K. Muthu, G. L. Arun Kumar, K. Ashok Kumar','IJRTE 8(2)'],
 ['j',2016,'Numerical simulation of fluid flow and heat transfer around turbine blades','B. J. Shashidhar, G. L. Arun Kumar','IRJET 3(12)'],
 ['c',2016,'Investigations of aerodynamic and thermal performance of gas turbine cascade','G. L. Arun Kumar, A. Muthuvel, B. P. Shetty, K. Shivashakthi Balan','ICRIET-2016, GIET Gunupur'],
 ['j',2014,'Thermodynamic analysis of Organic Rankine Cycle using different working fluids','G. L. Arun Kumar, Jayaram Bhat','IJLTEMAS 3(7), 261–265'],
 ['c',2013,'Numerical simulation of laminar flow and heat transfer around a circular cylinder','G. L. Arun Kumar, S. Majumdar','National Conference, SDMIT Ujire']
];
let pf='all';
$('pf').innerHTML=[['all','All',P.length],['j','Journals',P.filter(p=>p[0]==='j').length],['c','Conferences',P.filter(p=>p[0]==='c').length]].map(([k,l,c])=>`<button data-k="${k}" aria-pressed="${k==='all'}">${l}<b>${c}</b></button>`).join('');
const drawP=()=>{const q=$('q').value.trim().toLowerCase();
 const r=P.filter(p=>(pf==='all'||p[0]===pf)&&(!q||p.join(' ').toLowerCase().includes(q)));
 $('pubs').innerHTML=r.length?r.map(([k,y,t,a,v,u])=>`<tr><td class="y">${y}</td><td><div class="t">${u?`<a href="${esc(u)}">${esc(t)}</a>`:esc(t)}</div><div class="a">${esc(a).replace(/G\. L\. Arun Kumar/g,'<b>G. L. Arun Kumar</b>')}</div></td><td>${esc(v)}</td><td><span class="pill ${k==='j'?'pj':'pc'}">${k==='j'?'Journal':'Conference'}</span></td><td><button class="cp" data-c="${esc(`${a}, "${t}," ${v}, ${y}.`)}">Copy citation</button></td></tr>`).join(''):'<tr><td></td><td>No publications match.</td></tr>'};
$('pf').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;pf=b.dataset.k;$('pf').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));drawP()});
$('q').addEventListener('input',drawP);
$('pubs').addEventListener('click',async e=>{const b=e.target.closest('.cp');if(!b)return;try{await navigator.clipboard.writeText(b.dataset.c);b.textContent='Copied'}catch{b.textContent='Copy failed'}setTimeout(()=>b.textContent='Copy citation',1600)});
drawP();

$('proj').innerHTML=[
 ['2025','Machine Learning Integrated IoT System for Smart Waste Segregation and Recycling','Indian Patent App. No. 202541115856 · Journal 50/2025','Patent','pp'],
 ['2021','IoT-Based Automated System for Freeway Framework','Indian Patent App. No. 202141039583 A','Patent','pp'],
 ['2026','Bamboo-based bottles and containers from processed bamboo dust','VGST Grants for Research Excellence · VRN/003673/25-26 · submitted','Proposal','pc'],
 ['2021–22','Thermal radiation for electronic cooling on PCB','KSCST 44th series · guide','Funded','pj'],
 ['2019–20','Thermal barrier coated gas turbine blades','KSCST 43rd series · guide','Funded','pj'],
 ['2018–19','Spherical dimpled and pin fin surfaces – heat transfer','KSCST 42nd series · guide','Funded','pj'],
 ['2016–17','Drag study on NACA airfoil','TEQIP-II · guide','Funded','pj'],
 ['2014–15','Turbine cascade cooling','KSCST 38th series · guide','Funded','pj'],
 ['—','Modelling and simulation of transitional flows; turbulent flow past a low-aspect-ratio wing','Involved in research using RANS3D, CSIR–NAL in-house CFD code','Research','pc']
].map(([y,t,d,k,c])=>`<tr><td class="y">${esc(y)}</td><td class="t" style="font-weight:700">${esc(t)}</td><td>${esc(d)}</td><td><span class="pill ${c}">${esc(k)}</span></td></tr>`).join('');

$('courses').innerHTML=lst([
 ['Heat Transfer','UG core · taught through NMIT’s T² Lab approach'],
 ['Fundamentals of Static Equipment Design and Reliability','22MEE568 · UG elective'],
 ['CFD Laboratory','Lab in-charge 2021–23'],
 ['Flow Measurement & Fluid Machinery Laboratory','Lab in-charge 2012–18']
]);
$('sup').innerHTML=lst([
 ['Doctoral scholar, Nitte (Deemed to be University)','Additive manufacturing: processes, design and materials · registered 2025','Ph.D.'],
 ['Five funded student projects','KSCST and TEQIP-II, 2014–2022','UG'],
 ['“Auto Bin”, Best Project at Anveshana 2015','State-level competition','UG'],
 ['14 mentees in 2025–26','13 passed, all with first class or distinction','Mentoring']
]);
$('talks').innerHTML=lst([
 ['Workshop on Research Methodology','NMIT · 4–6 Dec 2025 · Coordinator','Organised'],
 ['FDP & Workshop: Fusion 360 for Next-Gen Engineering Skill Development','NMIT · 22–26 Jul 2025 · Coordinator','Organised'],
 ['Guest lecture: Computational Fluid Dynamics','R K College of Engineering, Vijayawada · Mar 2023','Talk'],
 ['Invited webinars on CFD in gas turbine cooling','Sai Vidya IT, SJCIT, Perumal Manimekalai CE · 2021','Talk']
]);
$('roles').innerHTML=lst([
 ['Deputy Head of the Department','Mechanical Engineering','2025 – present'],
 ['Faculty Development Cell Coordinator','Institution','2023 – present'],
 ['NBA Core Team (Criteria 4 & 5) · SAR files P16, P17','Accreditation','ongoing'],
 ['NAAC Criterion 7 Coordinator','Accreditation','ongoing'],
 ['T² Lab (Transformative Teaching Lab) member','Interdisciplinary teaching','2026'],
 ['Board of Examiners Member Secretary','Examinations','2018 – 2022']
]);
$('svc').innerHTML=lst([
 ['Reviewer, IEEE NMITCON 2026','4th Int. Conf. on Networks, Multimedia and IT'],
 ['Question paper setter & SEE examiner','NMIT (VTU autonomous) and Nitte (Deemed to be University), 2026'],
 ['External question paper setter','REVA University · Fluid Mechanics and Machines, 2026'],
 ['Technical Programme Committee','ERCAM 2019, 2023, 2024']
]);
$('awards').innerHTML=lst([
 ['Highest CGPA in batch (9.56)','AICTE PG Certification, NIT Surathkal, 2025'],
 ['Dr. Sarvepalli Radhakrishnan Award','Navaparva Foundation, 2022'],
 ['Best Paper Award','22nd ISTE State-Level Faculty Convention, 2020'],
 ['Best Project Award (as guide)','Anveshana State-Level Competition, 2015']
]);
$('edu').innerHTML=lst([
 ['Ph.D., Mechanical Engineering','VTU, Belagavi · gas turbine blade cooling','2021'],
 ['PG Certification (QIP), ITS for Electric Vehicles','NIT Surathkal · AICTE-sponsored · CGPA 9.56','2025'],
 ['M.Tech, Thermal Power Engineering','NMIT, Bengaluru · 75.13%','2012'],
 ['B.E., Mechanical Engineering','SJCIT, Chikkaballapur · 65.23%','2009']
]);
$('exp').innerHTML=lst([
 ['Associate Professor, Mechanical Engineering','NMIT · Deputy HoD since 2025–26 · Ph.D. guide, Nitte (Deemed to be University)','2023 – present'],
 ['Assistant Professor, Mechanical Engineering','NMIT · CFD and Fluid Machinery Lab in-charge · KSCST project guide','2012 – 2023']
]);
$('cert').innerHTML=lst([
 ['NPTEL – Effective Engineering Teaching in Practice','Jan–Apr 2026'],
 ['NPTEL – CFD for Incompressible Flows','Jan–Apr 2024'],
 ['NPTEL – Accreditation and Outcome-Based Learning','Aug–Oct 2023'],
 ['IGNOU-STRIDE FDP – AI in Education and Research','Sep 2026']
]);
const PHOTO='data:image/jpeg;base64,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';
document.querySelectorAll('img[data-photo]').forEach(i=>i.src=PHOTO);
const pg=document.body.dataset.page;document.querySelectorAll('nav .scroll a').forEach(a=>{if(a.dataset.p===pg)a.setAttribute('aria-current','page')});

}
