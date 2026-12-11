/* Company details now live in static/js/company.js (SITE) */
var CONTACT_EMAIL=SITE.email,CONTACT_PHONE=(SITE.phone||"").trim();
var PLAY_URL=SITE.playUrl||"#contact",APP_URL=SITE.appUrl||"#contact";
var IMG={0:"static/images/vovidya.jpg",1:"static/images/vovaidya.jpg",2:"static/images/vovyapar.jpg",3:"static/images/vovyavastha.jpg"};
var GALLERY1=["static/images/student.jpg","static/images/vovyapar.jpg","static/images/apps.jpg","static/images/vovidya.jpg","static/images/vovyavastha.jpg","static/images/vovaidya.jpg"];
var GALLERY2=["static/images/svc-cloud.jpg","static/images/svc-audit.jpg","static/images/svc-seo.jpg","static/images/svc-chatbots.jpg","static/images/svc-ivr.jpg","static/images/svc-integrations.jpg"];

var root=document.documentElement;
var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
var fine=matchMedia("(pointer:fine)").matches;

/* ======= PRODUCTS ======= */
var P=[
{n:"VOvidya",s:"Schools, colleges, coaching centres",t:"Admissions to results on one platform.",f:["Admissions with merit lists","OMR exam create, print, scan and mark","Online exams with timer and auto-submit","Student and teacher attendance (QR, GPS)","Live bus tracking and routes","Fees, receipts and bulk notifications","Library, timetable and holidays","Report cards and certificates"],b:["AI tutor","AI homework checker","AI chatbot helper","Mobile apps"]},
{n:"VoVaidya",s:"Hospitals and clinics",t:"Complete hospital management with a built-in queue system, MediQueue Pro.",f:["Token registration, call, recall and skip","Live TV display with voice in English and Telugu","Online and QR booking","Doctor dashboard: vitals, history, prescriptions","Pharmacy stock, invoices and payments","Token slips by WhatsApp, SMS and email","Doctor leave and holiday schedules","Patient records, audit logs and privacy controls"],b:["Receptionist app","Doctor app","Patient app"]},
{n:"VoVyapar",s:"Small businesses",t:"One app for billing, restaurants and service shops.",f:["GST invoices, quotes and returns data","Barcode billing and stock","Table and QR menu ordering","Kitchen display screen","Job cards and technician assignment","Customer status updates by WhatsApp","Payment links and reminders","Daily sales reports"],b:["Billing","DineFlow restaurants","FixFlow service shops","Mobile apps"]},
{n:"VoVyavastha",s:"Enterprises",t:"Run teams, customers and operations across many branches.",f:["Lead capture from web, calls and WhatsApp","Pipeline and follow-up reminders","Team assignment and targets","Call logs with IVR integration","Multiple branches and roles","Sales dashboards","Custom integrations and IVR","Security audit every quarter"],b:["CRM","AI assistant","Sales team app"]}
];
var tabs=document.getElementById("tabs"),panel=document.getElementById("panel");
function show(i){
 [].forEach.call(tabs.children,function(b,j){b.setAttribute("aria-selected",j==i);b.tabIndex=j==i?0:-1});
 var p=P[i];
 panel.innerHTML="<h3 class='gt'></h3><p class='tag'></p><div></div><ul></ul><a class='btn mag' href='#contact'>Book a demo <span class='arrow'>→</span></a>";
 panel.children[0].textContent=p.n;panel.children[1].textContent=p.t;
 p.b.forEach(function(x){var s=document.createElement("span");s.className="badge";s.textContent=x;panel.children[2].appendChild(s)});
 p.f.forEach(function(x){var l=document.createElement("li");l.textContent=x;panel.children[3].appendChild(l)});
 panel.setAttribute("aria-labelledby","tab"+i);
 if(IMG[i]){var im=document.createElement("img");im.src=IMG[i];im.alt=p.n+" product brochure";im.className="shot";im.loading="lazy";panel.insertBefore(im,panel.lastChild)}
 panel.classList.add("swap");void panel.offsetWidth;panel.classList.remove("swap");
 tr();bindMag(panel);
}
P.forEach(function(p,i){
 var b=document.createElement("button");b.id="tab"+i;b.setAttribute("role","tab");
 b.innerHTML=p.n+"<small>"+p.s+"</small>";
 b.onclick=function(){show(i)};
 b.onkeydown=function(e){var k=e.key,n;if(k=="ArrowDown"||k=="ArrowRight")n=(i+1)%P.length;if(k=="ArrowUp"||k=="ArrowLeft")n=(i+P.length-1)%P.length;if(n!=null){e.preventDefault();show(n);tabs.children[n].focus()}};
 tabs.appendChild(b);
});



/* ======= THEME (neon / light) ======= */
var themeBtn=document.getElementById("theme");
function syncTheme(){var n=root.dataset.theme!=="light";themeBtn.setAttribute("aria-pressed",n);themeBtn.title=n?"Switch to light theme":"Switch to neon theme"}
themeBtn.onclick=function(){root.dataset.theme=root.dataset.theme==="light"?"neon":"light";try{localStorage.setItem("vng-theme",root.dataset.theme)}catch(e){}syncTheme()};
syncTheme();

/* ======= MENU ======= */
var nav=document.getElementById("nav"),mb=document.getElementById("menu");
mb.onclick=function(){var o=nav.classList.toggle("open");mb.setAttribute("aria-expanded",o);mb.textContent=o?"✕":"☰"};
nav.onclick=function(){nav.classList.remove("open");mb.setAttribute("aria-expanded",false);mb.textContent="☰"};

/* ======= CONTACT ======= */
document.getElementById("f").onsubmit=function(e){
 e.preventDefault();var f=e.target;
 var body="Name: "+f.n.value+"\nContact: "+f.c.value+"\nInterested in: "+f.i.value+"\n\n"+f.m.value;
 document.getElementById("ok").style.display="block";
 location.href="mailto:"+CONTACT_EMAIL+"?subject="+encodeURIComponent("VOnextGen enquiry: "+f.i.value)+"&body="+encodeURIComponent(body);
};
document.getElementById("gp").href=PLAY_URL;document.getElementById("as").href=APP_URL;
(function(){var mail="mailto:"+CONTACT_EMAIL,tel=CONTACT_PHONE?"tel:"+CONTACT_PHONE.replace(/[^+\d]/g,""):"",phT=CONTACT_PHONE||"[phone number – to be added]";
function link(a,href){if(href)a.href=href;else{a.removeAttribute("href");a.classList.add("todo")}}
var p=document.getElementById("tph"),m=document.getElementById("tem");p.textContent="📞 "+phT;link(p,tel);m.textContent="✉️ "+CONTACT_EMAIL;m.href=mail;
link(document.getElementById("cph"),tel);document.getElementById("cphT").textContent=phT;document.getElementById("cem").href=mail;document.getElementById("cemT").textContent=CONTACT_EMAIL})();

/* ======= MARQUEES ======= */
(function(){var t=document.getElementById("ticker");t.innerHTML+=t.innerHTML;
function fill(id,list,alt){var el=document.getElementById(id),f=document.createDocumentFragment();for(var k=0;k<2;k++)list.concat(list).forEach(function(u){var i=new Image();i.alt=k===0?alt:"";i.src=u;i.loading="lazy";f.appendChild(i)});el.appendChild(f)}
fill("mq1",GALLERY1,"Product photo");fill("mq2",GALLERY2,"Service overview")})();

/* ======= LIGHTBOX ======= */
(function(){var lb=document.getElementById("lb"),im=lb.querySelector("img");
function open(src,alt){im.src=src;im.alt=alt||"";if(lb.showModal)lb.showModal();else window.open(src)}
document.addEventListener("click",function(e){var t=e.target;
 if(t.matches(".card figure img,.card figure"))t=t.querySelector?t.querySelector("img")||t:t;
 if(t.tagName==="IMG"&&(t.closest(".card figure")||t.closest(".mq")||t.classList.contains("shot")))open(t.src,t.alt);
});
lb.querySelector("button").onclick=function(){lb.close()};
lb.addEventListener("click",function(e){if(e.target===lb)lb.close()})})();

/* ======= COUNTERS ======= */
(function(){var els=document.querySelectorAll(".stat b");
function fmt(e,v){var d=+e.dataset.d||0;e.textContent=(d?v.toFixed(d):Math.round(v).toLocaleString("en-IN"))+(e.dataset.s||"")}
els.forEach(function(e){fmt(e,+e.dataset.n)});
if(reduce||!("IntersectionObserver" in window))return;
var io=new IntersectionObserver(function(en){en.forEach(function(x){if(!x.isIntersecting)return;io.unobserve(x.target);var e=x.target,t=+e.dataset.n,s=null;function f(ts){s=s||ts;var p=Math.min((ts-s)/1600,1);fmt(e,t*(1-Math.pow(1-p,4)));if(p<1)requestAnimationFrame(f)}requestAnimationFrame(f)})},{threshold:.4});
els.forEach(function(e){fmt(e,0);io.observe(e)})})();

/* ======= SCROLL REVEAL ======= */
(function(){if(reduce||!("IntersectionObserver" in window))return;
var io=new IntersectionObserver(function(en){en.forEach(function(x){if(!x.isIntersecting)return;var e=x.target;io.unobserve(e);e.classList.add("in");setTimeout(function(){e.classList.remove("rv","in");e.style.removeProperty("--d")},1800)})},{threshold:.12});
document.querySelectorAll(".head,.stat,.quote,.prod,.card,.plan,.steps li,.su .it,.cloud>div,form,.apps,.mq,.contact .info,footer .fbox").forEach(function(e){var n=[].indexOf.call(e.parentElement.children,e);e.style.setProperty("--d",(n%4)*.1+"s");e.classList.add("rv");io.observe(e)})})();

/* steps line + terminal typing when in view */
(function(){var st=document.getElementById("steps"),tm=document.getElementById("term"),lines=tm.querySelectorAll(".ln");
function run(){lines.forEach(function(l,i){setTimeout(function(){l.classList.add("on")},reduce?0:i*550)})}
if(!("IntersectionObserver" in window)){st.style.setProperty("--line-p",1);run();return}
new IntersectionObserver(function(en,o){en.forEach(function(x){if(!x.isIntersecting)return;o.unobserve(x.target);if(x.target===st)st.style.setProperty("--line-p",1);else run()})},{threshold:.35}).observe(st);
new IntersectionObserver(function(en,o){en.forEach(function(x){if(x.isIntersecting){o.disconnect();run()}})},{threshold:.35}).observe(tm)})();

/* ======= SCROLL: progress, header, back-to-top, active nav ======= */
(function(){var pr=document.getElementById("progress"),hdr=document.getElementById("hdr"),tb=document.getElementById("top-btn"),ticking=false;
function upd(){var h=document.documentElement,max=h.scrollHeight-h.clientHeight,p=max>0?h.scrollTop/max:0;
 pr.style.transform="scaleX("+p+")";hdr.classList.toggle("scrolled",h.scrollTop>30);tb.classList.toggle("show",h.scrollTop>600);tb.style.setProperty("--dash",145-145*p);ticking=false}
addEventListener("scroll",function(){if(!ticking){ticking=true;requestAnimationFrame(upd)}},{passive:true});upd();
tb.onclick=function(){scrollTo({top:0,behavior:reduce?"auto":"smooth"})};
var links={};nav.querySelectorAll("a").forEach(function(a){links[a.getAttribute("href").slice(1)]=a});
if("IntersectionObserver" in window){var io=new IntersectionObserver(function(en){en.forEach(function(x){var a=links[x.target.id];if(a&&x.isIntersecting){nav.querySelectorAll("a.on").forEach(function(o){o.classList.remove("on")});a.classList.add("on")}})},{rootMargin:"-45% 0px -50% 0px"});
Object.keys(links).forEach(function(id){var s=document.getElementById(id);if(s)io.observe(s)})}})();


/* ======= HERO FEATURE SHOWCASE ======= */
(function(){var stage=document.getElementById("stage"),ring=document.getElementById("fxRing"),btns=[].slice.call(ring.querySelectorAll(".fi")),
scs=[].slice.call(stage.querySelectorAll(".sc")),caps=[].slice.call(document.getElementById("fxCap").children),
url=document.getElementById("fxUrl"),num=document.getElementById("fxN"),lk=document.getElementById("lk"),N=btns.length,cur=0,pos=[];
btns.forEach(function(b,i){var a=-Math.PI/2+i*2*Math.PI/N,x=50+43*Math.cos(a),y=50+44*Math.sin(a);pos.push([x,y]);b.style.left=x+"%";b.style.top=y+"%";
 b.addEventListener("click",function(){go(i)});
 b.addEventListener("animationend",function(e){if(e.pseudoElement==="::after"&&b.classList.contains("on"))go(cur+1)})});
function go(i){i=(i+N)%N;var same=i===cur;cur=i;
 scs.forEach(function(s,j){if(j===i&&!same){s.classList.remove("on");void s.offsetWidth}s.classList.toggle("on",j===i)});
 caps.forEach(function(c,j){c.classList.toggle("on",j===i)});
 btns.forEach(function(b,j){var on=j===i;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on);if(on){b.classList.toggle("again")}});
 url.textContent=scs[i].dataset.url;num.textContent=(i<9?"0":"")+(i+1);
 lk.setAttribute("x2",pos[i][0]);lk.setAttribute("y2",pos[i][1]);
 var g=document.getElementById("lkg");g.setAttribute("x2",pos[i][0]);g.setAttribute("y2",pos[i][1]);
}
lk.setAttribute("x2",pos[0][0]);lk.setAttribute("y2",pos[0][1]);
var hov=false,foc=false,vis=true;function sync(){stage.classList.toggle("paused",hov||foc||!vis||document.hidden)}
stage.addEventListener("pointerenter",function(e){if(e.pointerType==="mouse"){hov=true;sync()}});
stage.addEventListener("pointerleave",function(){hov=false;sync()});
stage.addEventListener("focusin",function(){foc=true;sync()});stage.addEventListener("focusout",function(){foc=false;sync()});
document.addEventListener("visibilitychange",sync);
if("IntersectionObserver" in window)new IntersectionObserver(function(en){vis=en[0].isIntersecting;sync()},{threshold:.2}).observe(stage);
})();
/* ======= POINTER EFFECTS: spotlight, tilt, magnetic, hero parallax ======= */
var bindMag=function(){};
(function(){if(reduce||!fine)return;
var bg=document.querySelector(".bg");
document.addEventListener("pointermove",function(e){bg.style.setProperty("--cx",e.clientX+"px");bg.style.setProperty("--cy",e.clientY+"px");
 var g=e.target.closest&&e.target.closest(".glass");if(g){var r=g.getBoundingClientRect();g.style.setProperty("--mx",(e.clientX-r.left)+"px");g.style.setProperty("--my",(e.clientY-r.top)+"px")}},{passive:true});
document.querySelectorAll(".tilt").forEach(function(c){
 c.addEventListener("pointermove",function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform="perspective(900px) rotateX("+(-y*7)+"deg) rotateY("+(x*7)+"deg) translateY(-6px)"});
 c.addEventListener("pointerleave",function(){c.style.transform=""});
});
bindMag=function(scope){(scope||document).querySelectorAll(".mag").forEach(function(b){if(b._mag)return;b._mag=1;
 b.addEventListener("pointermove",function(e){var r=b.getBoundingClientRect();b.style.setProperty("--bx",(e.clientX-r.left-r.width/2)*.25+"px");b.style.setProperty("--by",(e.clientY-r.top-r.height/2)*.35+"px")});
 b.addEventListener("pointerleave",function(){b.style.setProperty("--bx","0px");b.style.setProperty("--by","0px")})})};
bindMag();
var stage=document.getElementById("stage"),scene=document.getElementById("scene"),lys=stage.querySelectorAll(".ly");
document.querySelector(".hero").addEventListener("pointermove",function(e){var r=stage.getBoundingClientRect(),x=Math.max(-1,Math.min(1,(e.clientX-r.left)/r.width-.5)),y=Math.max(-1,Math.min(1,(e.clientY-r.top)/r.height-.5));
 scene.style.transform="rotateY("+(x*10)+"deg) rotateX("+(-y*10)+"deg)";
 lys.forEach(function(p){var d=+p.dataset.depth;p.style.setProperty("--px",(x*d)+"px");p.style.setProperty("--py",(y*d)+"px")})});
document.querySelector(".hero").addEventListener("pointerleave",function(){scene.style.transform="";lys.forEach(function(p){p.style.setProperty("--px","0px");p.style.setProperty("--py","0px")})});
})();

/* ======= TELUGU TRANSLATION ======= */
var TE={"Products": "ఉత్పత్తులు", "Services": "సేవలు", "Pricing": "ధరలు", "Cloud hosting": "క్లౌడ్ హోస్టింగ్", "Contact": "సంప్రదించండి", "Book a demo": "డెమో బుక్ చేయండి", "Software that runs your school, hospital, restaurant and business.": "మీ పాఠశాల, ఆసుపత్రి, రెస్టారెంట్ మరియు వ్యాపారాన్ని నడిపే సాఫ్ట్‌వేర్.", "VOnextGen builds ready-to-use SaaS products with mobile apps, then hosts, secures and grows them for you on AWS, Azure and DigitalOcean.": "VOnextGen మొబైల్ యాప్‌లతో సిద్ధంగా ఉపయోగించగల SaaS ఉత్పత్తులను తయారుచేసి, AWS, Azure, DigitalOcean లో హోస్ట్ చేసి, భద్రపరచి, అభివృద్ధి చేస్తుంది.", "See our products": "మా ఉత్పత్తులను చూడండి", "Products built for real operations": "నిజమైన కార్యకలాపాల కోసం రూపొందించిన ఉత్పత్తులు", "Every product runs on the web and on mobile, with role-based access for staff, managers and customers.": "ప్రతి ఉత్పత్తి వెబ్ మరియు మొబైల్‌లో పనిచేస్తుంది; సిబ్బంది, మేనేజర్లు, కస్టమర్ల కోసం పాత్ర ఆధారిత ప్రాప్యత ఉంటుంది.", "Get the mobile apps": "మొబైల్ యాప్‌లను పొందండి", "Services for companies that already have software": "ఇప్పటికే సాఫ్ట్‌వేర్ ఉన్న కంపెనీల కోసం సేవలు", "Bring your own apps and websites. We deploy, protect, test and improve them.": "మీ యాప్‌లు, వెబ్‌సైట్లు తీసుకురండి. మేము వాటిని డిప్లాయ్ చేసి, రక్షించి, పరీక్షించి, మెరుగుపరుస్తాము.", "Cloud deployment": "క్లౌడ్ డిప్లాయ్‌మెంట్", "Cyber security audit": "సైబర్ సెక్యూరిటీ ఆడిట్", "AI chatbots": "AI చాట్‌బాట్‌లు", "IVR and voice": "IVR మరియు వాయిస్", "Custom integrations": "కస్టమ్ ఇంటిగ్రేషన్లు", "Host your app with security built in": "భద్రతతో మీ యాప్‌ను హోస్ట్ చేయండి", "Plans that fit your size": "మీ పరిమాణానికి తగిన ప్లాన్‌లు", "Final price depends on users, branches and modules. Tell us your setup and we will send a clear quote.": "తుది ధర వినియోగదారులు, బ్రాంచ్‌లు, మాడ్యూల్స్‌పై ఆధారపడి ఉంటుంది. మీ అవసరాలు చెబితే స్పష్టమైన కోట్ పంపుతాము.", "Starter": "స్టార్టర్", "Growth": "గ్రోత్", "Enterprise": "ఎంటర్‌ప్రైజ్", "One school, clinic or outlet": "ఒక పాఠశాల, క్లినిక్ లేదా అవుట్‌లెట్", "Several branches or departments": "అనేక బ్రాంచ్‌లు లేదా విభాగాలు", "Large groups and custom needs": "పెద్ద గ్రూపులు, ప్రత్యేక అవసరాలు", "Price on request": "ధర అభ్యర్థనపై", "Get a quote": "కోట్ పొందండి", "How we work with you": "మేము మీతో ఎలా పని చేస్తాము", "From first call to a live system in four steps.": "మొదటి కాల్ నుండి లైవ్ సిస్టమ్ వరకు నాలుగు దశలలో.", "Understand": "అర్థం చేసుకోవడం", "Set up": "సెటప్", "Train and launch": "శిక్షణ మరియు లాంచ్", "Support": "సపోర్ట్", "Tell us what you need": "మీకు ఏం కావాలో చెప్పండి", "Your name": "మీ పేరు", "Phone or email": "ఫోన్ లేదా ఇమెయిల్", "I am interested in": "నా ఆసక్తి", "Message": "సందేశం", "Send request": "అభ్యర్థన పంపండి"},orig=new Map();
Object.assign(TE,{"School ERP + AI tutor":"స్కూల్ ERP + AI ట్యూటర్","Hospital & queue management":"ఆసుపత్రి మరియు క్యూ నిర్వహణ","Android & iOS apps":"Android మరియు iOS యాప్‌లు",
"Schools, colleges, coaching centres":"పాఠశాలలు, కళాశాలలు, కోచింగ్ సెంటర్లు","Hospitals and clinics":"ఆసుపత్రులు, క్లినిక్‌లు","Restaurant management":"రెస్టారెంట్ నిర్వహణ","Service and repair businesses":"సర్వీస్, రిపేర్ వ్యాపారాలు","Shops, distributors, service firms":"దుకాణాలు, డిస్ట్రిబ్యూటర్లు, సర్వీస్ సంస్థలు","Sales and support teams":"సేల్స్, సపోర్ట్ బృందాలు",
"Admissions to results on one platform.":"అడ్మిషన్ల నుండి ఫలితాల వరకు ఒకే ప్లాట్‌ఫామ్‌లో.","Complete hospital management with a built-in queue system, MediQueue Pro.":"MediQueue Pro క్యూ సిస్టమ్‌తో కూడిన సంపూర్ణ ఆసుపత్రి నిర్వహణ.","Restaurant management: orders, tables, kitchen and billing in sync.":"రెస్టారెంట్ నిర్వహణ: ఆర్డర్లు, టేబుళ్లు, కిచెన్, బిల్లింగ్ ఒకే లయలో.","Track every job from first call to delivery.":"మొదటి కాల్ నుండి డెలివరీ వరకు ప్రతి జాబ్‌ను ట్రాక్ చేయండి.","Fast GST-ready invoices and payments.":"వేగవంతమైన GST సిద్ధ ఇన్వాయిస్‌లు మరియు చెల్లింపులు.","Never lose a lead or forget a follow-up.":"ఏ లీడ్‌నూ కోల్పోకండి, ఫాలో-అప్‌ను మర్చిపోకండి.",
"Admissions with merit lists":"మెరిట్ జాబితాలతో అడ్మిషన్లు","OMR exam create, print, scan and mark":"OMR పరీక్షల రూపకల్పన, ప్రింట్, స్కాన్, మార్కింగ్","Online exams with timer and auto-submit":"టైమర్, ఆటో-సబ్మిట్‌తో ఆన్‌లైన్ పరీక్షలు","Student and teacher attendance (QR, GPS)":"విద్యార్థులు, ఉపాధ్యాయుల హాజరు (QR, GPS)","Live bus tracking and routes":"లైవ్ బస్ ట్రాకింగ్, రూట్లు","Fees, receipts and bulk notifications":"ఫీజులు, రసీదులు, బల్క్ నోటిఫికేషన్లు","Library, timetable and holidays":"లైబ్రరీ, టైమ్‌టేబుల్, సెలవులు","Report cards and certificates":"రిపోర్ట్ కార్డులు, సర్టిఫికెట్లు",
"AI tutor":"AI ట్యూటర్","AI homework checker":"AI హోమ్‌వర్క్ చెకర్","AI chatbot helper":"AI చాట్‌బాట్ సహాయకుడు","Mobile apps":"మొబైల్ యాప్‌లు",
"Token registration, call, recall and skip":"టోకెన్ నమోదు, కాల్, రీకాల్, స్కిప్","Live TV display with voice in English and Telugu":"ఇంగ్లీష్, తెలుగు వాయిస్‌తో లైవ్ TV డిస్‌ప్లే","Online and QR booking":"ఆన్‌లైన్ మరియు QR బుకింగ్","Doctor dashboard: vitals, history, prescriptions":"డాక్టర్ డ్యాష్‌బోర్డ్: వైటల్స్, చరిత్ర, ప్రిస్క్రిప్షన్లు","Pharmacy stock, invoices and payments":"ఫార్మసీ స్టాక్, ఇన్వాయిస్‌లు, చెల్లింపులు","Token slips by WhatsApp, SMS and email":"WhatsApp, SMS, ఇమెయిల్ ద్వారా టోకెన్ స్లిప్పులు","Doctor leave and holiday schedules":"డాక్టర్ సెలవులు, హాలిడే షెడ్యూల్","Patient records, audit logs and privacy controls":"రోగి రికార్డులు, ఆడిట్ లాగ్‌లు, గోప్యతా నియంత్రణలు",
"Receptionist app":"రిసెప్షనిస్ట్ యాప్","Doctor app":"డాక్టర్ యాప్","Patient app":"రోగి యాప్",
"Table and QR menu ordering":"టేబుల్, QR మెనూ ఆర్డరింగ్","Kitchen display screen":"కిచెన్ డిస్‌ప్లే స్క్రీన్","Inventory and recipe costing":"ఇన్వెంటరీ, రెసిపీ ఖర్చు లెక్కింపు","Staff shifts and roles":"సిబ్బంది షిఫ్టులు, పాత్రలు","Online order and delivery integration":"ఆన్‌లైన్ ఆర్డర్, డెలివరీ ఇంటిగ్రేషన్","Daily sales reports":"రోజువారీ సేల్స్ నివేదికలు","Waiter app":"వెయిటర్ యాప్","Owner app":"యజమాని యాప్",
"Job cards and technician assignment":"జాబ్ కార్డులు, టెక్నీషియన్ కేటాయింపు","Customer status updates by WhatsApp":"WhatsApp ద్వారా కస్టమర్ స్టేటస్ అప్‌డేట్లు","Spare parts and stock":"స్పేర్ పార్ట్స్, స్టాక్","Quotes, invoices and payments":"కోట్‌లు, ఇన్వాయిస్‌లు, చెల్లింపులు","Warranty and service reminders":"వారంటీ, సర్వీస్ రిమైండర్లు","Performance reports":"పనితీరు నివేదికలు","Technician app":"టెక్నీషియన్ యాప్","Customer tracking":"కస్టమర్ ట్రాకింగ్",
"GST invoices, quotes and returns data":"GST ఇన్వాయిస్‌లు, కోట్‌లు, రిటర్న్స్ డేటా","Barcode billing and stock":"బార్‌కోడ్ బిల్లింగ్, స్టాక్","Multiple branches and users":"అనేక బ్రాంచ్‌లు, వినియోగదారులు","Payment links and reminders":"పేమెంట్ లింక్‌లు, రిమైండర్లు","Expense and profit reports":"ఖర్చు, లాభం నివేదికలు","Export to Excel and PDF":"Excel, PDF కు ఎగుమతి","Mobile billing app":"మొబైల్ బిల్లింగ్ యాప్",
"Lead capture from web, calls and WhatsApp":"వెబ్, కాల్స్, WhatsApp నుండి లీడ్ సేకరణ","Pipeline and follow-up reminders":"పైప్‌లైన్, ఫాలో-అప్ రిమైండర్లు","Team assignment and targets":"బృంద కేటాయింపు, లక్ష్యాలు","Call logs with IVR integration":"IVR ఇంటిగ్రేషన్‌తో కాల్ లాగ్‌లు","Customer history and notes":"కస్టమర్ చరిత్ర, నోట్స్","Sales dashboards":"సేల్స్ డ్యాష్‌బోర్డ్‌లు","Sales team app":"సేల్స్ టీమ్ యాప్","AI assistant":"AI సహాయకుడు",
"Launch web apps on AWS, Azure or DigitalOcean droplets with CI/CD, backups, monitoring and scaling.":"CI/CD, బ్యాకప్‌లు, మానిటరింగ్, స్కేలింగ్‌తో AWS, Azure లేదా DigitalOcean డ్రాప్లెట్లపై వెబ్ యాప్‌లను ప్రారంభించండి.","Vulnerability scans, penetration testing and a written report with fixes ranked by risk.":"వల్నరబిలిటీ స్కాన్లు, పెనెట్రేషన్ టెస్టింగ్, ముప్పు ఆధారంగా పరిష్కారాలతో లిఖిత నివేదిక.","Technical SEO, page speed, content structure and local search so customers find you.":"కస్టమర్లు మిమ్మల్ని కనుగొనేలా టెక్నికల్ SEO, పేజీ వేగం, కంటెంట్ నిర్మాణం, లోకల్ సెర్చ్.","Chatbots trained on your documents that answer customers and staff on web and WhatsApp.":"మీ పత్రాలపై శిక్షణ పొందిన చాట్‌బాట్‌లు వెబ్ మరియు WhatsApp లో కస్టమర్లు, సిబ్బందికి జవాబిస్తాయి.","Call menus, missed-call follow-up and voice announcements in English, Telugu and other languages.":"కాల్ మెనూలు, మిస్డ్ కాల్ ఫాలో-అప్, ఇంగ్లీష్, తెలుగు సహా ఇతర భాషల్లో వాయిస్ ప్రకటనలు.","Connect payments, SMS, WhatsApp, email and your existing systems to one workflow.":"పేమెంట్లు, SMS, WhatsApp, ఇమెయిల్, మీ ప్రస్తుత సిస్టమ్‌లను ఒకే వర్క్‌ఫ్లోకు కలపండి.",
"We take your code from repository to production and keep it patched, monitored and backed up.":"మీ కోడ్‌ను రిపాజిటరీ నుండి ప్రొడక్షన్ వరకు తీసుకెళ్లి, ప్యాచ్ చేసి, పర్యవేక్షించి, బ్యాకప్ చేస్తాము.","Firewall rules, SSL certificates and DDoS protection configured on day one":"మొదటి రోజే ఫైర్‌వాల్ నియమాలు, SSL సర్టిఫికెట్లు, DDoS రక్షణ","Daily backups and one-click rollback":"రోజువారీ బ్యాకప్‌లు, ఒక్క క్లిక్‌తో రోల్‌బ్యాక్","Uptime and error alerts to your phone":"అప్‌టైమ్, ఎర్రర్ అలర్ట్‌లు మీ ఫోన్‌కు","Security audit before go-live and every quarter after":"లైవ్‌కు ముందు, ఆ తర్వాత ప్రతి త్రైమాసికం సెక్యూరిటీ ఆడిట్",
"One product with web and mobile app":"వెబ్, మొబైల్ యాప్‌తో ఒక ఉత్పత్తి","One branch":"ఒక బ్రాంచ్","Data import and staff training":"డేటా దిగుమతి, సిబ్బంది శిక్షణ","Email support":"ఇమెయిల్ సపోర్ట్","Everything in Starter":"స్టార్టర్‌లోని అన్నీ","Multiple branches and roles":"అనేక బ్రాంచ్‌లు, పాత్రలు","SMS and WhatsApp messages":"SMS, WhatsApp సందేశాలు","AI chatbot and cloud hosting included":"AI చాట్‌బాట్, క్లౌడ్ హోస్టింగ్ కలిపి","Priority support":"ప్రాధాన్య సపోర్ట్","Everything in Growth":"గ్రోత్‌లోని అన్నీ","Custom integrations and IVR":"కస్టమ్ ఇంటిగ్రేషన్లు, IVR","Security audit every quarter":"ప్రతి త్రైమాసికం సెక్యూరిటీ ఆడిట్","Dedicated account manager":"ప్రత్యేక అకౌంట్ మేనేజర్","Service-level agreement":"సర్వీస్ లెవల్ ఒప్పందం",
"VOnextGen. Next-Gen Software for Every Sector.":"VOnextGen. ప్రతి రంగానికి నెక్స్ట్-జెన్ సాఫ్ట్‌వేర్.","Hyderabad, India":"హైదరాబాద్, భారతదేశం"});
Object.assign(TE,{"📍 Hyderabad, Telangana, India":"📍 హైదరాబాద్, తెలంగాణ, భారతదేశం","Founder":"వ్యవస్థాపకుడు","Co-Founder":"సహ వ్యవస్థాపకుడు"});
Object.assign(TE,{"Small businesses":"చిన్న వ్యాపారాలు","Enterprises":"పెద్ద సంస్థలు","One app for billing, restaurants and service shops.":"బిల్లింగ్, రెస్టారెంట్లు, సర్వీస్ దుకాణాల కోసం ఒకే యాప్.","Run teams, customers and operations across many branches.":"అనేక బ్రాంచ్‌లలో బృందాలు, కస్టమర్లు, కార్యకలాపాలను ఒకే చోట నిర్వహించండి.","Billing":"బిల్లింగ్","DineFlow restaurants":"DineFlow రెస్టారెంట్లు","FixFlow service shops":"FixFlow సర్వీస్ దుకాణాలు","CRM":"CRM"});
Object.assign(TE,{"Our products in action":"మా ఉత్పత్తులు ఆచరణలో"});
Object.assign(TE,{"Customers who trust us":"మమ్మల్ని నమ్మే కస్టమర్లు","Happy customers":"సంతృప్త కస్టమర్లు","Daily active users":"రోజువారీ క్రియాశీల వినియోగదారులు","Uptime":"అప్‌టైమ్","Average rating":"సగటు రేటింగ్"});
Object.assign(TE,{"Building a startup?":"స్టార్టప్ నిర్మిస్తున్నారా?","See how we help you launch":"మేము మీ లాంచ్‌కు ఎలా సహాయపడతామో చూడండి","For startups":"స్టార్టప్‌ల కోసం","Your technical team for the early stage":"ప్రారంభ దశలో మీ టెక్నికల్ బృందం","Build, launch, secure and grow your product without hiring a full engineering and DevOps team.":"డెవలప్‌మెంట్, డెవ్ఐప్స్ పూర్తి బృందాన్ని నియమించకుండానే మీ ఉత్పత్తిని నిర్మించండి, లాంచ్ చేయండి, భద్రపరచండి, అభివృద్ధి చేయండి.","Talk to us about your startup":"మీ స్టార్టప్ గురించి మాతో మాట్లాడండి","Build your first version":"మీ మొదటి వెర్షన్‌ను నిర్మించండి","Launch on the cloud":"క్లౌడ్‌లో లాంచ్ చేయండి","Pass security checks":"సెక్యూరిటీ తనిఖీలు పూర్తి చేయండి","Be found online":"ఆన్‌లైన్‌లో కనిపించండి","Add AI and voice":"AI మరియు వాయిస్ జోడించండి","Stay supported":"సపోర్ట్ కొనసాగించండి","Startup launch support":"స్టార్టప్ లాంచ్ సపోర్ట్"});
Object.assign(TE,{"Next-Gen Software for Every Sector":"ప్రతి రంగానికి నెక్స్ట్-జెన్ సాఫ్ట్‌వేర్","Showcase":"ప్రదర్శన","Trusted":"విశ్వసనీయం","Our process":"మా ప్రక్రియ","Most popular":"అత్యంత ప్రజాదరణ","Neon":"నియాన్","Light":"లైట్","Principal, school customer":"ప్రిన్సిపాల్, పాఠశాల కస్టమర్","Administrator, clinic customer":"అడ్మినిస్ట్రేటర్, క్లినిక్ కస్టమర్","Founder, startup customer":"వ్యవస్థాపకుడు, స్టార్టప్ కస్టమర్","AI tutor":"AI ట్యూటర్","Homework checked ✓":"హోమ్‌వర్క్ తనిఖీ పూర్తి ✓","Live queue":"లైవ్ క్యూ","Now serving":"ఇప్పుడు సేవలో","Fees collected":"వసూలైన ఫీజులు","School ERP with AI tutor":"AI ట్యూటర్‌తో స్కూల్ ERP","Billing, restaurants & service shops":"బిల్లింగ్, రెస్టారెంట్లు, సర్వీస్ దుకాణాలు","Enterprise CRM across branches":"అన్ని బ్రాంచ్‌లలో ఎంటర్‌ప్రైజ్ CRM","Scans, pen-tests & a risk-ranked report":"స్కాన్లు, పెన్-టెస్టులు, ముప్పు ఆధారిత నివేదిక","Rank higher and get found locally":"ఉన్నత ర్యాంక్ పొంది స్థానికంగా కనిపించండి","Instant answers on web & WhatsApp":"వెబ్, WhatsApp లో తక్షణ సమాధానాలు","Call menus in English, Telugu & more":"ఇంగ్లీష్, తెలుగు మరిన్ని భాషల్లో కాల్ మెనూలు","Payments, SMS, WhatsApp & email in one flow":"పేమెంట్లు, SMS, WhatsApp, ఇమెయిల్ ఒకే ఫ్లోలో","Build, launch, secure & grow":"నిర్మించండి, లాంచ్ చేయండి, భద్రపరచండి, పెంచండి","Everything VOnextGen offers":"VOnextGen అందించే అన్నీ","Privacy Policy":"గోప్యతా విధానం","Terms of Service":"సేవా నిబంధనలు","Refund & Cancellation":"రీఫండ్ & రద్దు","We use your details only to reply to this request.":"ఈ అభ్యర్థనకు జవాబు ఇవ్వడానికి మాత్రమే మీ వివరాలను ఉపయోగిస్తాము.","Read our Privacy Policy":"మా గోప్యతా విధానం చదవండి","Registered office:":"రిజిస్టర్డ్ కార్యాలయం:","Enterprise SaaS products, cloud hosting, security, SEO, AI chatbots and IVR, built and run from Hyderabad.":"ఎంటర్‌ప్రైజ్ SaaS ఉత్పత్తులు, క్లౌడ్ హోస్టింగ్, సెక్యూరిటీ, SEO, AI చాట్‌బాట్‌లు, IVR — హైదరాబాద్ నుండి నిర్మించి నిర్వహిస్తాము."});
function tr(){
 if(typeof TE==="undefined"||!orig)return;
 var te=root.lang==="te",w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n,k;
 while(n=w.nextNode()){k=orig.has(n)?orig.get(n):n.nodeValue.trim();if(!TE[k])continue;if(!orig.has(n))orig.set(n,k);n.nodeValue=te?TE[k]:k}
}
document.getElementById("lang").onclick=function(){var te=root.lang!=="te";root.lang=te?"te":"en";this.textContent=te?"EN":"తెలుగు";tr()};

show(0);

/* ======= LOADER ======= */
(function(){var l=document.getElementById("loader");function done(){l.classList.add("done");setTimeout(function(){l.remove()},650)}
if(reduce)return done();setTimeout(done,700)})();

/* ===== HEADER FIT: step down the header layout until everything fits ===== */
(function(){
 var bar=document.querySelector(".nav");if(!bar)return;
 var lv=["fit1","fit2","fit3"],raf=0;
 function over(){return bar.scrollWidth>bar.clientWidth+1}
 function fit(){
  raf=0;lv.forEach(function(c){bar.classList.remove(c)});
  for(var i=0;i<lv.length&&over();i++)bar.classList.add(lv[i]);
 }
 function later(){if(!raf)raf=requestAnimationFrame(fit)}
 addEventListener("resize",later);
 var lg=document.getElementById("lang");if(lg)lg.addEventListener("click",function(){setTimeout(fit,0)});
 if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);
 fit();
})();
