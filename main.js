// Public demo source; use the bundled safe demo until its deployment URL is confirmed.
const purpleLeopardsLinks = {demo:null, source:'https://github.com/victoriabw/purple-leopards-demo', readme:'https://github.com/victoriabw/purple-leopards-demo#readme'};
const projectImages = {
  iubeo:[['assets/iubeo-transparent.webp','Iubeo watch-only interface concept','Apple Watch interface concept']],
  nunc:[['assets/nunc-current.webp','Nunc Apple Watch interface','Apple Watch interface']],
  couples:[],
  digest:[['assets/digest-current.webp','Daily Substack digest email','Actual email screenshot · sender, profile picture and message IDs anonymized']],
  systems:[['assets/stay-on-course.webp','Stay on Course daily planning interface','Stay on Course · actual interface with fictional goals'],['assets/tower-study.webp','Tower Study reading and learning interface','Tower Study · actual interface with sample books']]
};
const updates={
 iubeo:{problem:'Scheduling and rescheduling should be possible via voice command on Apple Watch, without navigating to a phone or laptop.',approach:'Built an AI-assisted app that receives changes from natural-language requests and applies them to the user’s Google Calendar. The Apple Watch integration is in development.'},
 nunc:{problem:'Checking a calendar for upcoming tasks and events interrupts attention during scheduled work. Additionally, seeing time remaining increases a sense of urgency.'},
 digest:{approach:'Consolidated publication updates into one daily digest focused on titles, excerpts, and links to articles. This allows readers to discern whether the article’s content is worth reading.\n\nI also enjoy how the interface recalls the 1995 video of Sandra Bullock buying a movie ticket online. It’s rustic.'}
};
const create=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt)e.textContent=txt;return e;};
const imageDialog=document.getElementById('image-dialog');
const dialogImage=document.getElementById('dialog-image');
const dialogCaption=document.getElementById('dialog-caption');
function showImage(src,alt,caption){dialogImage.src=src;dialogImage.alt=alt;dialogCaption.textContent=caption;imageDialog.showModal();}
imageDialog.addEventListener('click',e=>{if(e.target===imageDialog)imageDialog.close();});
// Keep the fictional demo in a local isolated iframe, never the private production app.
const plDialog=document.getElementById('purple-leopards-dialog');
const plFrame=document.getElementById('purple-leopards-frame');
const plDemoUrl='purple-leopards-demo.html';
let plTrigger=null;
function showPurpleLeopards(event){
  if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||event.button!==0)return;
  event.preventDefault();
  if(plDialog.open)return;
  plTrigger=event.currentTarget;
  const preview=plTrigger.closest('.project')?.querySelector('.pl-demo-window')||plTrigger;
  const start=preview.getBoundingClientRect();
  if(!plFrame.hasAttribute('src'))plFrame.src=plDemoUrl;
  plDialog.showModal();
  const end=plDialog.getBoundingClientRect();
  const fromX=start.left+start.width/2-end.left-end.width/2;
  const fromY=start.top+start.height/2-end.top-end.height/2;
  const fromScale=Math.max(.18,Math.min(.8,start.width/end.width,start.height/end.height));
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
    plDialog.animate([
      {transform:`translate(${fromX}px,${fromY}px) scale(${fromScale})`,opacity:.55},
      {transform:'translate(0,0) scale(1.012)',opacity:1,offset:.82},
      {transform:'translate(0,0) scale(1)',opacity:1}
    ],{duration:360,easing:'cubic-bezier(.22,.8,.3,1)'});
  }
}
plDialog.querySelector('.pl-modal-close').addEventListener('click',()=>plDialog.close());
plDialog.addEventListener('click',e=>{if(e.target===plDialog)plDialog.close();});
plDialog.addEventListener('close',()=>{plTrigger?.focus({preventScroll:true});plTrigger=null;});
for(const base of window.PORTFOLIO_PROJECTS){
 const p={...base,...updates[base.id]}; const card=create('article','project');card.dataset.id=p.id;
 const visual=create('div','project-visual');
 if(p.id==='couples'){
  const preview=create('a','pl-demo-preview');
  preview.href=plDemoUrl;preview.setAttribute('aria-label','Open the interactive Purple Leopards demo');preview.setAttribute('aria-haspopup','dialog');preview.addEventListener('click',showPurpleLeopards);
  const windowCard=create('div','pl-demo-window');
  windowCard.append(create('p','pl-demo-brand','Eight-Star Purple Leopards'),create('p','pl-demo-label','QUESTION OF THE DAY'),create('p','pl-demo-question','If we could teleport anywhere for dinner together, where should we go?'),create('div','pl-demo-answer','A little restaurant overlooking the sea…'));
  const tap=create('div','pl-demo-tap','Send my answer');
  const cursor=create('span','pl-demo-cursor');cursor.setAttribute('aria-hidden','true');
  cursor.innerHTML='<svg width="31" height="38" viewBox="0 0 25 31" aria-hidden="true"><path d="M3 2 3 25 10 18 15 29 20 26 14 16 23 16Z" fill="white" stroke="#60443b" stroke-width="1.5"/></svg>';
  tap.append(create('span','pl-demo-ripple'),cursor);windowCard.append(tap);
  preview.append(windowCard,create('span','pl-demo-caption','Click to try the demo ↗'));visual.append(preview);
 }
 for(const [src,alt,caption] of projectImages[p.id]){
  const button=create('button','image-button');button.type='button';button.setAttribute('aria-label','Enlarge '+alt);button.title='Enlarge interface';
  const img=create('img');img.src=src;img.alt=alt;img.loading='lazy';button.append(img);button.addEventListener('click',()=>showImage(src,alt,caption));visual.append(button);
 }
 const content=create('div','project-content'),heading=create('div','project-header');
 const title=create('h3','',p.name);heading.append(title,create('span','project-status',p.status));content.append(heading,create('p','',p.desc),create('p','stack',p.stack));
 if(p.id==='couples'){const links=create('div','pl-demo-links');const live=create('a','subtle-link','Live Demo ↗');live.href=plDemoUrl;live.setAttribute('aria-haspopup','dialog');live.addEventListener('click',showPurpleLeopards);const source=create('a','subtle-link','Source code ↗');source.href=purpleLeopardsLinks.source;const readme=create('a','subtle-link','README ↗');readme.href=purpleLeopardsLinks.readme;links.append(live,source,readme);content.append(links);}
 const details=create('details');const summary=create('summary','','Project details');details.append(summary);const body=create('div','detail-body');const flow=create('div','flow');flow.setAttribute('aria-label','Functional overview');
 p.flow.forEach((v,i)=>{if(i)flow.append(create('b','','→'));flow.append(create('span','',v));});
 body.append(flow);
 for(const [label,txt] of [['Problem',p.problem],['Approach',p.approach]]){const para=create('p');para.append(create('strong','',label+': '),document.createTextNode(txt));body.append(para);}
 for(const [,,caption] of projectImages[p.id])body.append(create('p','caption',caption));
 details.append(body);card.append(visual,content,details);document.getElementById('project-list').append(card);
}
