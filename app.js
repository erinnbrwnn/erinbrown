const experienceText = value => safe(value).replace(/\*\*(.*?)\*\*/g,"<strong>$1</strong>");
const nav = [["Home","/"],["About","/about/"],["Selected Work","/work/"],["Creative Design","/creative/"],["Strategic Concepts","/concepts/"],["Résumé","/resume/"],["Contact","/contact/"]];
const path = location.pathname.replace(/index\.html$/, "");
const page = document.body.dataset.page;
const main = document.querySelector("main");
const menu = document.querySelector("nav");
const safe = value => String(value ?? "").replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[char]);
const button = (label, href, kind = "") => '<a class="button '+kind+'" href="'+safe(href)+'">'+safe(label)+'</a>';
const link = project => "/work/"+project.id+"/";
const note = message => '<p class="pending">Development placeholder · '+safe(message)+'</p>';
const caption = (label) => '<p class="eyebrow">'+safe(label)+'</p>';
const heading = (label,title,description="") => '<header class="page-head wrap">'+caption(label)+'<h1>'+safe(title)+'</h1>'+(description?'<p class="lede">'+safe(description)+'</p>':'')+'</header>';
const img = (asset,eager=false) => '<img src="'+safe(asset.src)+'" alt="'+safe(asset.alt)+'" loading="'+(eager?'eager':'lazy')+'" decoding="async">';
const metric = id => {
  const item = metrics[id];
  return '<div class="metric"><div class="figure">'+safe(item.value)+'</div><p>'+safe(item.label)+'</p><small>'+safe([item.note,item.period].filter(Boolean).join(" · "))+'</small></div>';
};
const grid = ids => '<div class="metrics">'+ids.map(metric).join("")+'</div>';
const photoButton = (asset,eager=false) => '<button class="photo-button" type="button" data-image="'+safe(asset.src)+'" data-caption="'+safe(asset.alt)+'" aria-label="Enlarge '+safe(asset.alt)+'">'+img(asset,eager)+'</button>';
const impactSection = (impact, headingTag = "h2") => {
  if (!impact) return "";
  return '<section class="event-impact"><'+headingTag+'>Business Impact &amp; Results</'+headingTag+'>'+
    '<p class="fine">Provisional figures are estimates pending verification of historical results.</p>'+
    '<div class="metrics event-impact-grid">'+impact.items.map(([value,label])=>
      '<div class="metric"><div class="figure'+(value==="PaperCity Magazine"?' figure-publication':'')+'">'+safe(value)+'</div><p>'+safe(label)+'</p></div>'
    ).join("")+'</div>'+(impact.attribution?'<p class="fine">'+safe(impact.attribution)+'</p>':'')+'</section>';
};
const gallery = (assets,title,description,impact) => '<section class="wrap section"><h2>'+safe(title)+'</h2>'+(description?'<p>'+safe(description)+'</p>':'')+impactSection(impact,"h3")+'<div class="gallery">'+assets.map(asset=>'<figure>'+photoButton(asset)+(description?'':'<figcaption>'+safe(asset.alt)+'</figcaption>')+'</figure>').join("")+'</div></section>';
const film = asset => '<div class="film-layout"><video controls playsinline preload="none" poster="'+safe(asset.poster)+'" aria-label="'+safe(asset.title)+' event film"><source src="'+safe(asset.src)+'" type="video/mp4"></video><div><h3>'+safe(asset.title)+'</h3><p>'+safe(asset.description)+'</p>'+button("Read case study","/work/best-dressed/","outline")+'</div></div>';
const card = project => {
  const asset = project.deck ? slides[0] : (project.cardImage ?? project.cover ?? project.photos?.[0]);
  const outcome = project.metrics?.[0] && metrics[project.metrics[0]];
  return '<article class="project-card"><a class="card-image" tabindex="-1" aria-hidden="true" href="'+link(project)+'">'+(asset?img(asset):'<span>Project imagery pending</span>')+'</a>'+caption(project.category)+'<h3><a href="'+link(project)+'">'+safe(project.short || project.title)+'</a></h3>'+(page==="work"?'':'<p>'+safe(project.overview)+'</p>')+(outcome?'<div class="card-result">'+safe(outcome.value+" · "+outcome.label)+'</div>':'')+'<a class="text-link" href="'+link(project)+'" aria-label="Explore '+safe(project.title)+'">Explore project</a></article>';
};
const cards = list => '<div class="cards">'+list.map(card).join("")+'</div>';
const contactLinks = () => '<div class="contact-links">'+(profile.email ? button("Professional email","mailto:"+profile.email,"outline") : note("Professional email pending."))+(profile.linkedin ? button("LinkedIn",profile.linkedin,"outline") : note("LinkedIn URL pending."))+(profile.resume ? '<a class="button outline" download href="'+safe(profile.resume)+'">Download Résumé</a>' : button("View Résumé","/resume/","outline"))+'</div>';
const skills = () => '<ul class="skills">'+profile.competencies.map(item=>'<li>'+safe(item)+'</li>').join("")+'</ul>';
const education = () => '<ul class="education">'+profile.education.map(item=>'<li><strong>'+safe(item)+'</strong><span>Lamar University</span></li>').join("")+'</ul>';
const work = () => heading("Portfolio","Selected Work","Luxury retail marketing across fashion, beauty, philanthropy and private client experiences.")+
 '<section class="wrap section work-list"><div class="filter-row" role="group" aria-label="Filter projects">'+filters.map((name,i)=>'<button type="button" class="filter" data-filter="'+i+'" aria-pressed="'+(i===0)+'">'+safe(name)+'</button>').join("")+'</div><p class="sr-only" id="count" role="status"></p><div id="filtered">'+workCards(0)+'</div></section>'+
 '<section class="wrap section"><h2>Performance Measurement Methodology</h2><p class="lede">Sales metrics reflect applicable event-day transactions, organic retail traffic, extended selling periods, and post-event purchases. Confirmed event guest counts exclude general store traffic. Provisional performance figures are identified as estimates.</p></section>';
function workCards(filter){
  const items = projects.filter(project=>filter===0 || project.tags.includes(filter));
  const creative = filter===7 || filter===0 ? [{id:"creative",title:"The Creative Edit",category:"Creative Design",overview:"Invitations and promotional materials designed to drive awareness and attendance.",photos:collateral}] : [];
  return cards(items)+creative.map(item=>'<article class="creative-link">'+caption(item.category)+'<h3>'+item.title+'</h3><p>'+item.overview+'</p>'+button("Browse creative design","/creative/","outline")+'</article>').join("");
}

const pages = {
  home: () => '<section class="hero"><div class="hero-art"><video id="hero-video" playsinline muted loop preload="none" poster="'+video.poster+'" aria-hidden="true"></video></div><div class="hero-content">'+caption("Marketing & Brand Experience")+'<h1>ERIN BROWN</h1><p class="hero-line">MARKETING. STRATEGY. EXPERIENCE.</p><p class="hero-tag">Creating Experiences. Building Connections. Driving Impact.</p><p class="hero-specialties">Brand Marketing <span>|</span> Experiential Marketing <span>|</span> Strategic Communications <span>|</span> Brand Partnerships</p><div class="actions">'+button("Explore Selected Work","/work/")+button("View Résumé","/resume/","ghost")+'</div></div><div class="hero-credit"><a href="/work/best-dressed/">Houston Chronicle Best Dressed</a><button type="button" id="motion-toggle" aria-label="Play background video">Play film</button></div></section>'+
    '<section class="wrap section intro split">'+caption("Professional Introduction")+'<div><h2>Strategy, creativity<br>and consumer engagement.</h2><p>'+safe(profile.intro)+'</p><p>'+safe(profile.approach)+'</p><a class="text-link" href="/about/">About Erin</a></div></section>'+
    '<section class="impact-band"><div class="wrap section"><h2>Impact in Numbers</h2>'+grid(["career","activations","budget","guests","beauty","years"])+'<h3 class="impact-sub">Philanthropic impact</h3>'+grid(["march","iccc"])+'<p class="fine">Revenue and fundraising figures reflect collective outcomes across supported initiatives.</p></div></section>'+
    '<section class="wrap section"><div class="section-head"><h2>Selected Work</h2>'+button("View all projects","/work/","outline")+'</div>'+cards([projects[0],projects[9],projects[10]])+'</section>'+
    '<section class="dark"><div class="wrap section"><h2>Selected Work in Motion</h2><p class="lede">Experiences Beyond the Still Frame.</p>'+film(video)+'</div></section>'+
    '<section class="wrap section"><h2>Selected Partnerships</h2><p>Collaborations supported through my work at Neiman Marcus.</p><div class="partners">'+Object.entries(partnerships).map(([type,names])=>'<div>'+caption(type)+'<ul>'+names.map(name=>'<li>'+safe(name)+'</li>').join("")+'</ul></div>').join("")+'</div></section>'+
    '<section class="cream"><div class="wrap section"><h2>Strategy Meets Impact</h2>'+["Commercial performance","Philanthropic impact","Event scale & operations"].map(type=>'<h3 class="impact-sub">'+type+'</h3>'+grid(Object.keys(metrics).filter(key=>metrics[key].type===type))).join("")+'</div></section>',
  about: () => heading("About","Erin Brown","Marketing, brand experience and strategic communications.")+
    '<section class="wrap section split about">'+(profile.headshot?img({src:profile.headshot,alt:"Professional portrait of Erin Brown"}):'<div class="portrait-placeholder">Professional headshot pending</div>')+
    '<div><h2>Experience at Neiman Marcus</h2><p>'+safe(profile.intro)+'</p><p>My work at Neiman Marcus Houston and Hudson Yards spans luxury marketing, brand partnerships, experiential programs and strategic communications.</p><p>'+safe(profile.approach)+'</p><h3>Education</h3>'+education()+'</div></section>'+
    '<section class="cream"><div class="wrap section"><h2>Core Competencies</h2>'+skills()+'</div></section>',
  work,
  creative: () => heading("Creative Design","The Creative Edit","Original Design. Visual Storytelling. Brand Communication.")+
    '<section class="wrap section split">'+caption("Marketing Collateral")+'<div><h2>Designing for awareness and attendance.</h2><p>Designed event invitations and promotional materials to drive awareness and attendance for upcoming events.</p><p>Selected work spans digital invitations, promotional graphics and branded event communications.</p></div></section>'+
    '<section class="wrap section"><h2>Selected Designs</h2>'+(collateral.length?'<div class="gallery">'+collateral.map(asset=>'<figure>'+photoButton(asset)+'<figcaption><strong>'+safe(asset.title)+'</strong>'+[asset.objective,asset.audience,asset.contribution].filter(Boolean).map(detail=>'<p>'+safe(detail)+'</p>').join("")+'</figcaption></figure>').join("")+'</div>':note("Original invitation and collateral files pending."))+'</section>',
  concepts: () => {
    const project = projects.find(({id})=>id==="david-yurman");
    return heading("Strategic Concepts","Strategy before execution.","Executive-level work samples spanning concept development, audience strategy, planning and measurement.")+
      '<section class="wrap section">'+cards([project])+'</section>'+
      gallery(project.photos,project.galleryTitle,project.galleryDescription);
  },
  resume: () => heading("Résumé","Erin Brown","Marketing & Brand Experience")+
    '<section class="wrap section resume">'+(profile.resume?'<a class="button" download href="'+safe(profile.resume)+'">Download Résumé</a>':note("Résumé PDF pending."))+
    '<h2>Professional Summary</h2><p>'+safe(profile.intro)+'</p><h2>Work Experience</h2>'+workExperience.map(({title,employer,dates,summary,bullets,image,sideImage})=>
      '<article class="resume-role'+(sideImage?' resume-role-with-side-photo':'')+'"><div><h3>'+safe(title)+'</h3><p class="resume-role-meta">'+safe(employer)+' · '+safe(dates)+'</p>'+(image?'<figure class="resume-role-photo">'+photoButton(image)+'</figure>':'')+(summary?'<p>'+experienceText(summary)+'</p>':'')+'<ul>'+bullets.map(bullet=>'<li>'+experienceText(bullet)+'</li>').join("")+'</ul></div>'+(sideImage?'<figure class="resume-role-side-photo">'+photoButton(sideImage)+'</figure>':'')+'</article>'
    ).join("")+
    (profile.career.length?'<ul>'+profile.career.map(item=>'<li><strong>'+safe(item.title)+'</strong> '+safe(item.period)+'<p>'+safe(item.description)+'</p></li>').join("")+'</ul>':note("Job titles and dates pending résumé review."))+
    '<h2>Education</h2>'+education()+'<h2>Professional Accomplishments</h2>'+grid(["career","activations","march"])+'<h2>Core Competencies</h2>'+skills()+
    '<h2>Technical Tools</h2><dl class="technical-tools">'+profile.technicalSkills.map(([category,tools])=>'<div><dt>'+safe(category)+'</dt><dd>'+safe(tools)+'</dd></div>').join("")+'</dl>'+'</section>',
  contact: () => heading("Contact","Let's create something meaningful.","I welcome opportunities to collaborate with forward-thinking brands and organizations that value strategic storytelling, meaningful consumer experiences and creative excellence.")+
    '<section class="wrap section split"><div><h2>Get in touch</h2>'+contactLinks()+'</div><form id="contact-form">'+
    ['Name','Email','Company','Subject','Message'].map(label=>'<label>'+label+(label==="Message"?'<textarea name="message" rows="6" required></textarea>':'<input name="'+label.toLowerCase()+'" '+(label==="Email"?'type="email" ':'')+(label==="Company"?'':'required')+'>')+'</label>').join("")+
    '<button class="button" type="submit">Send message</button><p id="form-status" role="status">'+(profile.formEndpoint || profile.email?'':'Message delivery pending configuration.')+'</p></form></section>',
  case: () => {
    const project = projects.find(item=>item.id===document.body.dataset.project);
    const related = projects.filter(item=>item!==project).sort((a,b)=>b.tags.filter(tag=>project.tags.includes(tag)).length-a.tags.filter(tag=>project.tags.includes(tag)).length).slice(0,2);
    const cover = project.cover ?? (project.deck ? undefined : project.photos?.[0]);
    return heading(project.category,project.title,project.deck?"Proposed experiential marketing concept · Strategic work sample":"")+
    (cover?'<div class="case-cover">'+photoButton(cover,true)+'</div>':'')+
    (project.deck?deck():'')+
    '<section class="wrap section split"><h2>Project Overview</h2><div><p class="lede">'+safe(project.overview)+'</p>'+(project.pressUrl?'<a class="text-link" href="'+safe(project.pressUrl)+'">'+safe(project.pressLabel ?? "Read the Houston Chronicle article")+'</a>':'')+'</div></section>'+
    (eventImpact[project.id]?'<div class="impact-band"><div class="wrap section">'+impactSection(eventImpact[project.id])+'</div></div>':project.metrics || project.results?'<section class="impact-band"><div class="wrap section"><h2>'+(project.deck?"Proposed Measurement":"Results & Impact")+'</h2>'+(project.metrics?grid(project.metrics):'<p>'+safe(project.results)+'</p>')+'</div></section>':'')+
    '<section class="wrap section details">'+[["Marketing Objective","objective"],["My Role","role"],["Strategic Approach","strategy"],["Creative Direction","creative"],["Execution","execution"],["Partnerships","partners"]].filter(([,key])=>project[key]).map(([label,key])=>'<div><h3>'+label+'</h3><p>'+safe(project[key])+'</p></div>').join("")+'</section>'+
    (project.video?'<section class="dark"><div class="wrap section"><h2>In Motion</h2>'+film(project.video)+'</div></section>':'')+
    (project.photos?gallery(project.photos,project.galleryTitle,project.galleryDescription,eventImpact[project.id==="influencer"?"purple":project.id==="beauty"?"aerin":""]):(project.deck || cover || project.eventVideos)?'':'<section class="wrap section">'+note("Original project media pending.")+'</section>')+
    (project.eventVideos?'<section class="cream"><div class="wrap section"><h2>Event Videos</h2><div class="event-videos">'+project.eventVideos.map(({slug,title,category,description,article})=>{
      const path = '/media/influencer/'+safe(slug);
      const impact = slug === project.id ? undefined : eventImpact[slug];
      return '<figure'+(impact?' class="event-video-with-impact"':'')+'><video controls playsinline preload="none" poster="'+path+'.webp" aria-label="'+safe(title)+'"><source src="'+path+'.mp4" type="video/mp4"></video><figcaption><h3>'+safe(title)+'</h3><p>'+safe(category)+'</p>'+(description?'<p>'+safe(description)+'</p>':'')+(article?'<a class="text-link" href="'+safe(article)+'">Read the PaperCity article</a>':'')+impactSection(impact,"h4")+'</figcaption></figure>';
    }).join("")+'</div></div></section>':'')+
    '<section class="wrap section"><h2>Related Projects</h2>'+cards(related)+'</section>';
  }
};
function deck(){
  return '<section class="deck-shell"><div class="wrap section"><div id="deck" aria-label="David Yurman presentation"><div class="deck-image" id="deck-image"></div><div class="deck-toolbar"><button type="button" id="prev-slide">Previous</button><span id="slide-status" role="status"></span><button type="button" id="next-slide">Next</button><button type="button" id="fullscreen">Full screen</button></div><div class="deck-thumbs">'+slides.map((asset,i)=>'<button type="button" data-slide="'+i+'" aria-label="Slide '+(i+1)+', '+safe(asset.alt)+'">'+img(asset)+'</button>').join("")+'</div></div>'+(profile.approvedDeckPdf?'<a class="button ghost" download href="'+safe(profile.approvedDeckPdf)+'">Download PDF</a>':'')+'</div></section>';
}

menu.innerHTML=nav.map(([label,url])=>'<a '+((url==="/" ? path===url : path.startsWith(url))?'aria-current="page" ':'')+'href="'+url+'">'+label+'</a>').join("");
main.innerHTML=pages[page]();
document.querySelector("footer").innerHTML='<div class="wrap footer"><div><a class="brand" href="/">ERIN BROWN</a><p>Marketing & Brand Experience</p></div><div>'+button("Get in touch","/contact/","ghost")+'</div></div>';
const menuButton = document.querySelector("#menu-toggle");
menuButton.onclick=()=> {
  const open=menuButton.getAttribute("aria-expanded")==="false";
  menuButton.setAttribute("aria-expanded",String(open));
  menuButton.textContent=open?"Close":"Menu";
  menu.classList.toggle("open",open);
};
document.addEventListener("keydown",event=>{
  if(event.key==="Escape" && menuButton.getAttribute("aria-expanded")==="true"){menuButton.click();menuButton.focus();}
});

const dialog=document.querySelector("dialog");
let opener;
main.addEventListener("click",event=>{
  const trigger=event.target.closest("[data-image]");
  if(trigger){
    opener=trigger;
    dialog.querySelector("img").src=trigger.dataset.image;
    dialog.querySelector("img").alt=trigger.dataset.caption;
    dialog.querySelector("figcaption").textContent=trigger.dataset.caption;
    dialog.showModal();
    return;
  }
  const filter=event.target.closest("[data-filter]");
  if(filter){
    const index=Number(filter.dataset.filter);
    main.querySelectorAll("[data-filter]").forEach(item=>item.setAttribute("aria-pressed",String(item===filter)));
    document.querySelector("#filtered").innerHTML=workCards(index);
    document.querySelector("#count").textContent=document.querySelector("#filtered").children[0].children.length+" case studies displayed.";
  }
});
dialog.querySelector("button").onclick=()=>dialog.close();
dialog.onclick=event=>{if(event.target===dialog)dialog.close();};
dialog.addEventListener("close",()=>opener?.focus());

const deckNode=document.querySelector("#deck");
if(deckNode){
  let index=0;
  function showSlide(next){
    index=Math.min(slides.length-1,Math.max(0,next));
    document.querySelector("#deck-image").innerHTML=photoButton(slides[index],true);
    document.querySelector("#slide-status").textContent=(index+1)+" / "+slides.length;
    document.querySelector("#prev-slide").disabled=index===0;
    document.querySelector("#next-slide").disabled=index===slides.length-1;
    deckNode.querySelectorAll("[data-slide]").forEach((button,i)=>button.setAttribute("aria-pressed",String(i===index)));
  }
  document.querySelector("#prev-slide").onclick=()=>showSlide(index-1);
  document.querySelector("#next-slide").onclick=()=>showSlide(index+1);
  deckNode.querySelectorAll("[data-slide]").forEach(button=>button.onclick=()=>showSlide(Number(button.dataset.slide)));
  deckNode.addEventListener("keydown",event=>{
    if(event.key==="ArrowLeft" || event.key==="ArrowRight"){
      event.preventDefault();
      showSlide(index+(event.key==="ArrowRight"?1:-1));
    }
  });
  document.querySelector("#fullscreen").onclick=async event=>{
    try{
      if(document.fullscreenElement) await document.exitFullscreen();
      else await deckNode.requestFullscreen();
    }catch{
      deckNode.classList.toggle("fullscreen-fallback");
      event.target.textContent=deckNode.classList.contains("fullscreen-fallback")?"Exit full screen":"Full screen";
    }
  };
  document.addEventListener("fullscreenchange",()=>document.querySelector("#fullscreen").textContent=document.fullscreenElement?"Exit full screen":"Full screen");
  showSlide(0);
}

const hero=document.querySelector("#hero-video");
if(hero){
  const toggle=document.querySelector("#motion-toggle");
  const preference=matchMedia("(prefers-reduced-motion: reduce)");
  const play=()=>{
    if(!hero.getAttribute("src")) hero.src=video.hero;
    hero.muted=true;
    hero.play().catch(()=>{});
  };
  const update=()=>{
    toggle.textContent=hero.paused?"Play film":"Pause film";
    toggle.setAttribute("aria-label",hero.paused?"Play background video":"Pause background video");
  };
  toggle.onclick=()=>hero.paused?play():hero.pause();
  hero.onplay=hero.onpause=update;
  preference.addEventListener("change",event=>{if(event.matches)hero.pause();});
  if(!preference.matches && !navigator.connection?.saveData) play();
}

const form=document.querySelector("#contact-form");
if(form)form.onsubmit=async event=>{
  event.preventDefault();
  const status=document.querySelector("#form-status");
  const data=new FormData(form);
  if(profile.formEndpoint){
    const submit=form.querySelector("button");
    submit.disabled=true;
    try{
      const response=await fetch(profile.formEndpoint,{method:"POST",body:data,headers:{Accept:"application/json"}});
      if(!response.ok)throw new Error();
      status.textContent="Message sent.";
      form.reset();
    }catch{status.textContent="Message delivery failed. Please try again or use the professional email link.";}
    finally{submit.disabled=false;}
  }else if(profile.email){
    const body=[data.get("message"),"",data.get("name"),data.get("company"),data.get("email")].join("\n");
    location.href="mailto:"+profile.email+"?subject="+encodeURIComponent(data.get("subject"))+"&body="+encodeURIComponent(body);
    status.textContent="Your email application will open with a draft.";
  }else{
    status.textContent="Message delivery is pending configuration. Your message has been kept in the form.";
  }
};

if(!matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window){
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add("revealed");observer.unobserve(entry.target);}
  }),{threshold:.12});
  main.querySelectorAll(".section").forEach(section=>observer.observe(section));
}
