'use strict';
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const pull=(k,f)=>{try{return JSON.parse(localStorage.getItem('lana-'+k))??f}catch{return f}};
const save=(k,value)=>{try{localStorage.setItem('lana-'+k,JSON.stringify(value))}catch{}};
let en=pull('en',false);
const tr=s=>s.split('|')[en?1:0]||s.split('|')[0], ar=s=>s.split('|')[0];
const icons={
 heart:'<path d="M20.8 4.9c-2.3-2.2-6.3-1.8-8.8 1.2C9.5 3.1 5.5 2.7 3.2 4.9 0 8 1.7 12.4 4.7 15.1L12 21.5l7.3-6.4C22.3 12.4 24 8 20.8 4.9Z"/>',
 bag:'<path d="M4 7.25h16l1.15 14H2.85L4 7.25Z"/><path d="M8 9V6a4 4 0 0 1 8 0v3"/>',
 search:'<circle cx="10.6" cy="10.5" r="7.6"/><path d="m16 16 5.5 5.5"/>',
 menu:'<path d="M2 8h20M2 16h20"/>',close:'<path d="m5 5 14 14M5 19 19 5"/>',
 add:'<path d="M4 12h16m-8 8V4"/>',share:'<circle cx="6" cy="12" r="3"/><circle cx="18" cy="5" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 10.6 6.8-4.2m-6.8 7 6.8 4.2"/>',
 left:'<path d="M19 12H5m6-6-6 6 6 6"/>',right:'<path d="M5 12h14m-6 6 6-6-6-6"/>',
 down:'<path d="M12 1v21m-6-6 6 6 6-6"/>',drag:'<path d="m8 7-5 5 5 5m8-10 5 5-5 5"/>',
 cotton:'<path d="M6.5 14C-.5 10 3 4 7.5 5.6 9 1 15 1 16.5 5.6 21 4 24.5 10 17.5 14M7.5 5.6Q10 6 10 9.5M16.5 5.6Q14 6 14 9.5M11 22Q12.2 20 12 17M12 17Q6 17 3 11Q9 12 12 17Q15 12 21 11Q18 17 12 17ZM12 17Q9.4 14 12 10Q14.6 14 12 17Z"/>'
};
const icon=s=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(s==='cotton'?.83:1.5)+'" stroke-linecap="round" stroke-linejoin="round">'+icons[s]+'</svg>';
const products=[
 {id:6,name:'أغصان الشتاء|Winter foliage',tile:0,color:0,photo:'1494808242836677',hero:'hero'},
 {id:2,name:'توليب وردي|Pink tulips',tile:1,color:1,photo:'1494809076169927',hero:'tulip'},
 {id:8,name:'ورد أزرق|Blue garden',tile:2,color:2,photo:'1494807942836707',hero:'indigo'},
 {id:10,name:'زخارف الموكا|Mocha damask',tile:3,color:3,photo:'1494807726170062'},
 {id:15,name:'خطوط رملية|Sand stripe',color:5,photo:'1493786736272161',paper:'#f8f4eb',ink:'#bfa389'},
 {id:16,name:'خطوط المريمية|Sage stripe',color:4,photo:'1493786679605500',paper:'#a2afa6',ink:'#f5f0ea'},
 {id:17,name:'خطوط زيتونية|Olive stripe',color:4,photo:'1493786619605506',paper:'#f2eee4',ink:'#89917c'},
 {id:18,name:'خطوط رمادية|Slate stripe',color:2,photo:'1493786562938845',paper:'#f8f6f2',ink:'#666977'},
 {id:21,name:'كاروهات زيتوني|Olive check',color:4,check:true,photo:'1493786296272205',paper:'#faf8ee',ink:'#84857c'},
 {id:22,name:'كاروهات رمادي|Graphite check',color:2,check:true,photo:'1493786219605546',paper:'#f3f0ec',ink:'#51555f'},
 {id:23,name:'كاروهات المريمية|Sage check',color:6,check:true,photo:'1493786166272218',paper:'#939e96',ink:'#fbfaf4'},
 {id:24,name:'كاروهات كافيه|Latte check',color:5,check:true,photo:'1493786109605557',paper:'#fffaf2',ink:'#bfa894'},
 {id:9,name:'زهور بنفسجية|Violet meadow',color:7,tile:2,tint:52,photo:'1494807822836719'},
 {id:12,name:'ورد الكشمير|Rose garden',color:1,tile:2,tint:118,photo:'1494807426170092'},
 {id:25,name:'كاروهات الكراميل|Caramel check',color:6,check:true,photo:'1493785999605568',paper:'#b0987c',ink:'#faf1e5'},
 {id:26,name:'كاروهات فحمي|Charcoal check',color:6,check:true,photo:'1493785876272247',paper:'#717581',ink:'#fffdf5'}
];
const photos=products.map(p=>p.id);
const hues=[['#284839','أخضر غامق|Forest'],['#97566b','توتي|Berry'],['#63738d','أزرق رمادي|Slate'],['#805849','بني|Mocha'],['#94a792','مريمية|Sage'],['#d7bda0','بيج|Sand'],['#fff9ed','عاجي|Ivory'],['#8a6e93','بنفسجي|Violet']];
const types=['ملاية|Sheet','كفر لحاف|Duvet cover','ملاية ودفاية|Sheet and blanket','لحاف فايبر|Fibre duvet'];
const categories=['الكل|All','ورود ونباتات|Botanicals','خطوط|Stripes','كاروهات|Checks'];
const cat=p=>p.check?3:p.tile!==undefined?1:2;
const fburl=p=>'https://www.facebook.com/photo.php?fbid='+p.photo;
const byId=id=>products.find(p=>p.id===Number(id)), idx=id=>products.findIndex(p=>p.id===Number(id));
const defaults=p=>({id:p.id,color:p.color,full:false,pillow:true,type:1,w:'',h:'',d:''});
const digs=s=>String(s??'').replace(/[٠-٩]/g,x=>String('٠١٢٣٤٥٦٧٨٩'.indexOf(x))).replace(/[^0-9]/g,'').slice(0,3);
function restore(x){
 let p=byId(x?.id);if(!p)return null;
 return {...defaults(p),full:x.full===true,pillow:x.pillow!==false,color:Number.isInteger(x.color)&&hues[x.color]?x.color:p.color,type:Number.isInteger(x.type)&&types[x.type]?x.type:1,w:digs(x.w),h:digs(x.h),d:digs(x.d)};
}
let editing=-1;
let bag=pull('bag',[]).map(restore).filter(Boolean), fav=pull('fav',[]).filter(id=>byId(id));
let focus=0,mode='single',slide=0,pos=0,group=0,expanded=false;
let designs=[defaults(products[0]),defaults(products[1])];
const active=()=>designs[focus], selected=()=>byId(active().id), reduce=matchMedia('(prefers-reduced-motion: reduce)');
const travel=el=>$(el).scrollIntoView({behavior:reduce.matches?'instant':'smooth',block:'start'});
function tell(msg){
 const el=$('#toast');el.innerText=tr(msg);el.classList.add('show');clearTimeout(tell.timer);tell.timer=setTimeout(()=>el.classList.remove('show'),2700);
}
const drawer=$('#drawer'), panel=$('.panel');
const shut=()=>drawer.open&&drawer.close();
function openPanel(title,content){
 $('.bar h3').textContent=tr(title);panel.innerHTML=content;
 if(!drawer.open)drawer.showModal();drawer.scrollTop=0;
}
drawer.onclick=e=>{if(e.target===drawer&&(e.clientX<drawer.getBoundingClientRect().left||e.clientX>drawer.getBoundingClientRect().right))shut()};
$('#close').onclick=shut;
function toolCounts(){
 for(const [k,n] of [['bag',bag.length],['hearts',fav.length]]){
 const el=$('#'+k);if(n)el.dataset.n=n;else delete el.dataset.n;
 el.setAttribute('aria-label',tr(el.dataset.a)+' '+n)}
}
function hero(n){
 slide=(n+3)%3;
 all('.backdrops img').forEach((x,i)=>x.classList.toggle('on',i===slide));
 all('.thumbnails button').forEach((b,i)=>b.setAttribute('aria-pressed',String(slide===i)));
 $('#num').textContent='0'+(slide+1);$('.paging').style.setProperty('--progress',slide*100+'%');
}
$('#prev').onclick=()=>hero(slide-1);$('#next').onclick=()=>hero(slide+1);
let swipe;$('#home').addEventListener('touchstart',e=>swipe=e.touches[0].clientX,{passive:true});
$('#home').addEventListener('touchend',e=>{const move=e.changedTouches[0].clientX-swipe;if(Math.abs(move)>80)hero(slide+Math.sign(-move))},{passive:true});
function menu(flag){$('header').classList.toggle('open',flag);$('#menu').setAttribute('aria-expanded',flag);$('#menu').innerHTML=icon(flag?'close':'menu')}
$('#menu').onclick=()=>menu(!$('header').classList.contains('open'));
window.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
const navs=all('nav a');
function scrollState(){
 $('header').classList.toggle('solid',scrollY>60);
 let id='home';for(let s of all('main>section'))if(s.getBoundingClientRect().top<innerHeight*.42)id=s.id;
 if(id==='studio'&&mode!=='single')id='compare';
 navs.forEach(a=>a.classList.toggle('here',a.hash==='#'+id));
}
window.addEventListener('scroll',scrollState,{passive:true});
function mountPhoto(p){
 if(photos.includes(p.id))return '<img loading="lazy" src="assets/'+p.id+'.webp" alt="'+tr(p.name)+'">';
 return '<canvas width="1536" height="1024" data-bed="'+p.id+'" role="img" aria-label="'+tr(p.name)+'"></canvas>';
}
function initPhotos(el){
 el.querySelectorAll('canvas[data-bed]').forEach(c=>{let p=byId(c.dataset.bed);ART.show(c,p,defaults(p),hues[p.color][0])});
}
function cards(arr){
 return arr.map(p=>`<article class="product"><button class="show" data-detail="${p.id}"><div class="shot photo${p.id}">${mountPhoto(p)}</div><div class="caption">${tr(p.name)}${icon('add')}</div><div class="meta">${tr(categories[cat(p)])} · ${tr('حسب الطلب|Made to order')}</div></button><button data-fav="${p.id}" class="ico fav ${fav.includes(p.id)?'liked':''}" aria-pressed="${fav.includes(p.id)}" aria-label="${tr('المفضلة|Favourite')} ${tr(p.name)}">${icon('heart')}</button></article>`).join('')
}
function collection(){
 $('.filters').innerHTML=categories.map((n,i)=>'<button class="'+(group===i?'active':'')+'" aria-pressed="'+(group===i)+'" data-group="'+i+'">'+tr(n)+'</button>').join('');
 const a=group?products.filter(p=>cat(p)===group):products;
 $('#products').innerHTML=cards(expanded?a:a.slice(0,8));initPhotos($('#products'));
 $('.showAll').hidden=a.length<=8||expanded;
}
$('.showAll').onclick=()=>{expanded=true;collection()};
function details(p){
 const caption=photos.includes(p.id)?'من ألبوم لانا كوتون|From the Lana Cotton album':'تصوّر تقريبي للنقشة|Illustrative pattern preview';
 openPanel(p.name,`<div class="detail photo${p.id}">${mountPhoto(p)}</div><p class="sub">${tr(caption)} · <a class="under" target="_blank" rel="noopener" href="${fburl(p)}">${tr('شاهديها على فيسبوك|View on Facebook')}</a></p><h3>${tr(p.name)}</h3><p>${tr('اختاري مقاسك، ونسّقي النقشة مع لون سادة أو خلّي الطقم كله منقوش. بنأكد التوفر والسعر معاكِ على ماسنجر.|Choose your size, mix in a plain colour or keep the print throughout. Ask us on Messenger for availability and pricing.')}</p><button class="cta" data-try="${p.id}">${tr('صمّمي طقمك|Design your set')}</button><button class="outline" data-pair="${p.id}">${tr('قارني بنقشة تانية|Compare with another')}</button>`);
}
function likes(){openPanel('المفضلة|Favourites',fav.length?'<div class="grid">'+cards(products.filter(p=>fav.includes(p.id)))+'</div>':'<p>'+tr('اضغطي على القلب عند أي نقشة عشان تلاقيها هنا.|Tap the heart on a design to save it here.')+'</p><a href="#collection" class="cta">'+tr('تصفحي المجموعة|See collection')+'</a>');panel.dataset.likes='1'}
$('#hearts').onclick=likes;
function search(){
 openPanel('البحث|Search','<input type="search" placeholder="'+tr('ابحثي باللون أو النقشة|Search colours or prints')+'" aria-label="'+tr('البحث|Search')+'"><div class="grid"></div>');
 let input=panel.querySelector('input'),results=panel.querySelector('.grid');input.focus();
 input.oninput=()=>{const norm=v=>v.toLowerCase().replace(/[أإآ]/g,'ا').replace(/ة/g,'ه');let q=norm(input.value.trim());let list=products.filter(p=>norm([p.name,categories[cat(p)],hues[p.color][1]].join(' ')).includes(q));results.innerHTML=cards(list)||tr('جرّبي اسم لون تاني.|Try a different colour.');initPhotos(results)};
 input.oninput();
}
$('#look').onclick=search;
function swatch(p){
 const c=document.createElement('canvas');c.width=c.height=240;
 ART.ready.then(()=>{c.getContext('2d').drawImage(ART.tile(p),0,0,p.tile!==undefined?225:272,p.tile!==undefined?225:272,0,0,240,240)});
 return c;
}
const wrap=n=>(n%products.length+products.length)%products.length;
const printFan=(()=>{
 const track=$('#prints'), stage=$('.fanStage'), title=$('.fanTitle'), hint=$('.fanHint');
 const area=$('#fan'), deck=$('#deck'), controls=$('.fanActions'), name=$('#fanlabel');
 const limit=(v,a,b)=>Math.max(a,Math.min(b,v));
 const ease=v=>{const t=limit(v,0,1);return t*t*(3-2*t)};
 const distance=(i,center)=>wrap(i-center+products.length/2)-products.length/2;
 let cards=[],width=0,height=0,run=0,pin=0,progress=0,visible=false,atRest=false;
 let cursor=0,goal=0,origin=0,drag=null,hover=-1,spread=0,drift=true,underPointer=false;
 let frame=0,lastTime=0,idleAfter=0,wheelEnd=0,coast=0;
 function wake(){if(!frame)frame=requestAnimationFrame(draw)}
 function readScroll(){
  const top=track.getBoundingClientRect().top,wasVisible=visible;
  visible=top<innerHeight&&top+run+height>0;
  atRest=top<=pin-run*.7&&top+run>=pin-height*.3;
  progress=run>0?limit((pin-top)/run,0,1):1;
  if(visible||wasVisible)wake();
 }
 function measure(){
  width=cards[0].el.offsetWidth;height=stage.offsetHeight;
  run=track.offsetHeight-height;
  pin=parseFloat(getComputedStyle(stage).top)||0;
  readScroll();wake()
 }
 function choose(n){
  pos=wrap(n);
  if(name.textContent!==tr(products[pos].name))name.textContent=tr(products[pos].name);
  cards.forEach(({el},i)=>{
   el.setAttribute('aria-pressed',String(i===pos));el.tabIndex=i===pos?0:-1
  })
 }
 function reset(){
  cursor=goal=origin=pos;spread=coast=0;drag=null;hover=-1;wheelEnd=0;
  area.classList.remove('moving');
  cards.forEach(c=>{c.follow=cursor;c.lift=0});choose(pos);wake()
 }
 function setup(){
  cards=products.map((p,i)=>{
   const el=document.createElement('button');el.className='fabricCard';el.dataset.index=i;
   el.setAttribute('aria-label',tr(p.name));el.innerHTML='<span class="stitch"></span>';el.append(swatch(p));
   return {el,follow:pos,lift:0,tilt:Math.sin(i*37+1)*.095,x:Math.cos(i*13.7)*.035,y:Math.sin(i*5.67)*.031}
  });
  deck.replaceChildren(...cards.map(c=>c.el));reset();measure()
 }
 function draw(now){
  frame=0;
  const dt=lastTime?limit((now-lastTime)/1000,.001,.05):1/60;
  const still=reduce.matches,open=progress>.66;
  let moving=false;
  const follow=(a,b,seconds)=>{
   if(still||Math.abs(b-a)<.00035)return b;
   moving=true;return b+(a-b)*Math.exp(-dt/seconds)
  };
  if(!open)idleAfter=now+1400;
  if(!atRest&&drift&&!wheelEnd&&!drag)goal=Math.round(goal);
  const auto=atRest&&drift&&!underPointer&&hover===-1&&!drag&&!still&&!document.hidden&&visible;
  if(auto&&now>idleAfter){goal+=.19*dt;origin=goal}
  if(wheelEnd&&now>=wheelEnd){wheelEnd=0;goal=Math.round(goal);choose(goal)}
  if(!drag?.moved){
   cursor=follow(cursor,goal,coast||.093);
   if(cursor===goal)coast=0;
  }
  if((drift||wheelEnd)&&pos!==wrap(Math.round(cursor)))choose(Math.round(cursor));
  // Spread the outer cards a little further apart during a flick.
  spread=follow(spread,open&&(drag?.moved||wheelEnd||Math.abs(cursor-goal)>.25)?1:0,.145);
  const compact=height<=453;
  const arc=(2.60+spread*1.45)*width,step=(compact ? 0.14:.22)-.018*spread;
  const rise=height*(compact ? 0.145:.092);
  const heading=ease((progress-.31)/.32),reveal=ease((progress-.57)/.13);
  title.style.opacity=heading;title.style.translate='0 '+(1-heading)*20+'px';
  controls.style.opacity=reveal;controls.style.translate='0 '+(1-reveal)*13+'px';
  if(controls.inert===open)controls.inert=!open;
  hint.style.opacity=1-ease((progress-.09)/.20);
  hint.hidden=progress>=.29;
  cards.forEach((c,i)=>{
   // Distance from the point grabbed determines how late each card follows.
   const lag=Math.min(5,Math.abs(distance(i,origin)));
   const delay=lag*.029;
   c.follow=delay<.003?cursor:follow(limit(c.follow,cursor-1.1,cursor+1.1),cursor,delay);
   const d=distance(i,c.follow),abs=Math.abs(d),s=c.el.style;
   const opacity=1-ease((abs-5.005)/.99);
   if(!opacity){if(s.visibility!=='hidden'){s.visibility='hidden';s.pointerEvents='none'}return}
   // The left edge leaves the stack first. All positions derive from page scroll,
   // so the same path plays backwards without scheduling new transitions.
   const t=ease((progress-.105-(d+5)*.014)/.47),back=1-t;
   const angle=d*step,focus=1-ease(abs);
   const lift=open&&!drag&&!wheelEnd&&!still&&hover===i;
   c.lift=follow(c.lift,lift?1:0,.08);
   const x=c.x*width*back+t*arc*Math.sin(angle);
   const y=c.y*width*back+t*(arc*(1-Math.cos(angle))-rise)-c.lift*width*.065;
   const tilt=c.tilt*back+t*angle;
   const scale=1+.145*Math.max(focus,c.lift);
   s.visibility='visible';s.opacity=opacity;s.pointerEvents=opacity<.55?'none':'auto';
   s.zIndex=String(100-Math.round(10*abs)+(lift?70:0));
   s.transform='translate(-50%,-50%) translate3d('+x+'px,'+y+'px,0) rotate('+tilt+'rad) scale('+scale+')'
  });
  if(visible&&(moving||auto||wheelEnd))wake();
  lastTime=frame?now:0
 }
 function openFan(){
  if(progress<.66)window.scrollBy({top:run*.74+track.getBoundingClientRect().top-pin,behavior:reduce.matches?'instant':'smooth'})
 }
 function go(n,source=cursor){
  drift=false;origin=source;coast=0;wheelEnd=0;goal=Math.round(n);choose(goal);wake()
 }
 function rotate(delta){go(Math.round(goal)+delta)}
 function tap(i){
  if(progress<.66){openFan();return}
  if(i===pos&&Math.abs(distance(i,cursor))<.5)tryPrint(products[pos],false);
  else go(cursor+distance(i,cursor),i)
 }
 area.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0||drag)return;
  const index=e.target.closest('button')?.dataset.index;
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,time:e.timeStamp,last:e.clientX,v:0,start:cursor,
   index:index===undefined?null:Number(index),moved:false};
  area.setPointerCapture(e.pointerId)
 };
 area.onpointermove=e=>{
  if(!drag){
   const i=e.target.closest('button')?.dataset.index;
   const next=e.pointerType==='mouse'&&i!==undefined?Number(i):-1;
   if(next!==hover){hover=next;idleAfter=performance.now()+900;wake()}return
  }
  if(e.pointerId!==drag.id||progress<.66)return;
  const dx=e.clientX-drag.x;
  if(!drag.moved){
   if(Math.abs(dx)<6||Math.abs(dx)<Math.abs(e.clientY-drag.y))return;
   drag.moved=true;drift=false;coast=wheelEnd=0;origin=drag.index??cursor;
   area.classList.add('moving')
  }
  const pitch=width*.70;
  const elapsed=Math.max(6,e.timeStamp-drag.time);
  const speed=(drag.last-e.clientX)*1000/(pitch*elapsed);
  drag.v=drag.v*.34+speed*.66;drag.last=e.clientX;drag.time=e.timeStamp;
  cursor=goal=drag.start-dx/pitch;
  if(wrap(Math.round(cursor))!==pos)choose(Math.round(cursor));
  wake()
 };
 function release(e){
  if(!drag||e.pointerId!==drag.id)return;
  const prev=drag;drag=null;area.classList.remove('moving');hover=-1;
  const cancelled=e.type!=='pointerup';
  if(prev.moved){
   const v=cancelled||reduce.matches||e.timeStamp-prev.time>90?0:prev.v;
   go(cursor+limit(v*.16,-3.3,3.3),origin);
   coast=Math.abs(v)>2 ? 0.18:.09
  }else if(!cancelled&&prev.index!==null&&Math.hypot(e.clientX-prev.x,e.clientY-prev.y)<9)tap(prev.index);
  wake()
 }
 area.onpointerup=area.onpointercancel=area.onlostpointercapture=release;
 area.onpointerleave=()=>{hover=-1;idleAfter=performance.now()+900;wake()};
 area.onclick=e=>{const b=e.target.closest('button');if(!e.detail&&b)tap(+b.dataset.index)};
 area.onkeydown=e=>{
  if(!['ArrowRight','ArrowLeft'].includes(e.key))return;
  e.preventDefault();openFan();rotate(e.key==='ArrowRight'?1:-1);
  cards[pos].el.focus({preventScroll:true})
 };
 // Keep vertical page scroll available for opening and rewinding the deck.
 area.addEventListener('wheel',e=>{
  const dx=e.shiftKey&&!e.deltaX?e.deltaY:e.deltaX;
  if(progress<.66||drag||e.ctrlKey||!dx||(!e.shiftKey&&Math.abs(e.deltaY)>Math.abs(dx)))return;
  e.preventDefault();
  if(!wheelEnd)origin=cursor;
  drift=false;goal+=limit(dx*(e.deltaMode?16:1)/(width*.8),-2,2);
  wheelEnd=performance.now()+135;wake()
 },{passive:false});
 controls.onpointerenter=e=>{if(e.pointerType==='mouse'){underPointer=true;wake()}};
 controls.onpointerleave=()=>{underPointer=false;idleAfter=performance.now()+1000;wake()};
 stage.onfocusin=()=>{drift=false;wake()};
 hint.onclick=openFan;
 window.addEventListener('scroll',readScroll,{passive:true});
 window.addEventListener('resize',measure);
 reduce.addEventListener('change',measure);
 document.addEventListener('visibilitychange',()=>{lastTime=0;wake()});
 new ResizeObserver(measure).observe(track);
 return {setup,rotate,reset}
})();
$('#usePrint').onclick=()=>tryPrint(products[pos],false);$('#pairPrint').onclick=()=>tryPrint(products[pos],true);

function applyPrint(p){
 const v=active();v.id=p.id;v.color=p.color;
}
function tryPrint(p,compare){
 shut();editing=-1;if(compare)focus=0;applyPrint(p);pos=idx(p.id);printFan.reset();
 if(compare&&designs[1].id===p.id)designs[1]=defaults(products[wrap(pos+1)]);
 setMode(compare?'split':'single');travel('#studio')
}
function setMode(m){
 mode=m;$('.scene').className='scene '+m;
 all('[data-mode]').forEach(b=>{b.classList.toggle('current',b.dataset.mode===m);b.setAttribute('aria-pressed',b.dataset.mode===m)});
 if(mode!=='single')$('#slider').value=50;
 $('#slider').oninput();refresh();scrollState()
}
$('#slider').oninput=()=>$('.scene').style.setProperty('--cut',$('#slider').value+'%');
function paint(i){
 const d=designs[i],p=byId(d.id),c=i?$('#viewB canvas'):$('#viewA canvas');c.setAttribute('aria-label',tr(p.name)+' · '+tr(hues[d.color][1]));const key=[d.id,d.color,d.pillow,d.full].join(':');
 if(c.dataset.rendered===key)return;
 const parent=c.parentElement;
 parent.querySelector('.before-change')?.remove();
 if(c.dataset.rendered&&!reduce.matches&&c.getBoundingClientRect().width){
   const old=document.createElement('canvas');old.width=c.width;old.height=c.height;old.className='before-change';old.setAttribute('aria-hidden','true');
   old.getContext('2d').drawImage(c,0,0);parent.append(old);
   old.animate([{opacity:1},{opacity:0}],{duration:440,easing:'ease-in-out',fill:'forwards'}).onfinish=()=>old.remove();
 }
 c.dataset.rendered=key;return ART.show(c,p,d,hues[d.color][0]);
}
const choices=(key,list)=>'<div class="options">'+list.map((s,i)=>'<button class="choice '+(active()[key]===i?'chosen':'')+'" data-key="'+key+'" data-value="'+i+'" aria-pressed="'+(active()[key]===i)+'">'+tr(s)+'</button>').join('')+'</div>';
function refresh(){
 let v=active(),p=selected();
 if(mode==='single'&&focus===1){designs.reverse();focus=0}
 paint(0);if(mode!=='single')paint(1);
 $('#switch').innerHTML=mode==='single'?'':[0,1].map(i=>'<button data-side="'+i+'" class="'+(focus===i?'chosen':'')+'" aria-pressed="'+(focus===i)+'">'+tr('تعديل |Edit ')+(i?'B':'A')+' · '+tr(byId(designs[i].id).name)+'</button>').join('');
 $('#switch').hidden=mode==='single';$('#pname').textContent=tr(p.name);
 $('#samples').replaceChildren(...products.map(o=>{
 const b=document.createElement('button');b.title=tr(o.name);b.setAttribute('aria-label',b.title);b.dataset.option=o.id;b.setAttribute('aria-pressed',p.id===o.id);if(p.id===o.id)b.className='sel';b.append(swatch(o));return b;
 }));
 const mix=Object.assign({},v,{full:Number(v.full),pillow:Number(v.pillow)});
 const toggle=(field,captions)=>'<div class="options">'+captions.map((t,i)=>'<button data-flag="'+field+'" data-value="'+i+'" class="choice '+(i===mix[field]?'chosen':'')+'" aria-pressed="'+(i===mix[field])+'">'+tr(t)+'</button>').join('')+'</div>';
 $('#settings').innerHTML='<p>'+tr('نوع القطعة|Item')+'</p>'+choices('type',types)+
 '<p>'+tr('تنسيق الطقم|Pattern placement')+'</p>'+toggle('full',['منقوش مع سادة|Print + plain','كله منقوش|All print'])+
 (v.full?'':'<p>'+tr('اللون السادة|Solid colour')+' · '+tr(hues[v.color][1])+'</p><div class="options">'+hues.map(([hex,name],i)=>'<button class="sw '+(v.color===i?'sel':'')+'" title="'+tr(name)+'" aria-label="'+tr(name)+'" aria-pressed="'+(v.color===i)+'" data-key="color" data-value="'+i+'" style="background:'+hex+'"></button>').join('')+'</div><p>'+tr('وجه المخدات|Front pillowcases')+'</p>'+toggle('pillow',['سادة|Solid','منقوش|Printed']));
 for(const s of ['w','h','d'])$('#'+s).value=v[s];
 $('#add').textContent=tr(editing===-1?'أضيفي إلى الطلب|Add to bag':'احفظي التعديل|Save changes')+(mode!=='single'?' · '+(focus?'B':'A'):'');
}
for(const s of ['w','h','d'])$('#'+s).oninput=e=>{e.target.value=digs(e.target.value);active()[s]=e.target.value};
function spec(d,lang=en){
 const f=t=>lang?(t.split('|')[1]||t.split('|')[0]):ar(t);
 const dim=[d.w,d.h,d.d].map((n,i)=>n?f(['العرض|Width','الطول|Length','الارتفاع|Height'][i])+' '+n+' '+f('سم|cm'):'').filter(Boolean).join(' · ');
 return [f(types[d.type]),d.full?f('كله منقوش|All print'):f('منقوش مع سادة|Print + solid')+' '+f(hues[d.color][1]),d.pillow?f('مخدات منقوشة|Printed pillows'):f('مخدات سادة|Solid pillows'),dim||f('المقاس عند التواصل|Size to confirm')].join(' · ');
}
function linkFor(list,m='single'){
 const url=new URL(location.href);url.hash='studio';url.search='';
 url.searchParams.set('design',list.map(d=>[d.id,d.color,+d.full,+d.pillow,d.type,d.w,d.h,d.d].join('-')).join('_'));
 if(list.length>1)url.searchParams.set('view',m);
 return url.href
}
function readLink(){
 const params=new URLSearchParams(location.search);
 const data=(params.get('design')||'').split('_').slice(0,2).map(item=>{let [id,color,full,pillow,type,w,h,d]=item.split('-');return restore({id,color:+color,full:full==='1',pillow:pillow==='1',type:+type,w,h,d})}).filter(Boolean);
 if(data.length){data.forEach((d,i)=>designs[i]=d);pos=idx(data[0].id);if(data.length===2)mode=params.get('view')==='pair'?'pair':'split';else if(designs[0].id===designs[1].id)designs[1]=defaults(products[wrap(pos+1)])}
 if(location.hash==='#compare')mode='split';
}
async function copy(value){
 try{await navigator.clipboard.writeText(value);return true}catch{return false}
}
$('#share').onclick=async()=>{
 const link=linkFor(mode==='single'?[active()]:designs,mode);
 if(await copy(link))tell('تم نسخ رابط التصميم|Design link copied');
 else {openPanel('رابط التصميم|Your design link','<textarea readonly dir="ltr"></textarea>');panel.firstChild.value=link;panel.firstChild.select()}
};
$('#original').onclick=()=>details(selected());
$('#add').onclick=()=>{
 for(const s of ['w','h','d'])if(active()[s]&&Number(active()[s])<1){$('#'+s).focus();tell('اكتبي مقاسًا أكبر من صفر|Please enter a positive measurement');return}
 if(editing>=0&&editing<bag.length)bag[editing]={...active()};else bag.push({...active()});editing=-1;save('bag',bag);toolCounts();refresh();review();
};
$('#bag').onclick=review;
function review(){
 if(!bag.length){openPanel('طلبك|Your bag','<p>'+tr('لسه مفيش أطقم في طلبك.|Your bag is empty.')+'</p><a href="#studio" class="cta">'+tr('صمّمي طقمك|Design your set')+'</a>');return}
 const message='أهلًا لانا كوتون، ممكن أعرف السعر والتوافر للتصميم ده؟\n'+bag.map((d,i)=>(i+1)+'. '+ar(byId(d.id).name)+' · '+spec(d,false)+'\n'+fburl(byId(d.id))+'\n'+linkFor([d])).join('\n\n');
 openPanel('طلبك|Your bag',bag.map((d,i)=>`<div class="line"><div class="thumb"><canvas width="1536" height="1024" data-bag="${i}"></canvas></div><div>${tr(byId(d.id).name)}<div class="sub">${spec(d)}</div><button class="under" data-edit="${i}">${tr('تعديل|Edit')}</button></div><button class="ico" aria-label="${tr('إزالة|Remove')}" data-remove="${i}">${icon('close')}</button></div>`).join('')+
 '<p>'+tr('السعر والتوافر بيتأكدوا مع لانا على ماسنجر. انسخي تفاصيل الطلب والصقيها في المحادثة.|Confirm pricing and availability with Lana. Copy your request, then paste it into Messenger.')+'</p><textarea readonly aria-label="'+tr('ملخص الطلب|Order summary')+'" dir="rtl"></textarea><button id="copy" class="outline">'+tr('نسخ تفاصيل الطلب|Copy request')+'</button><a class="cta" target="_blank" rel="noopener" href="https://m.me/lanacottontextile">'+tr('افتحي ماسنجر|Open Messenger')+'</a><a href="https://www.facebook.com/lanacottontextile/" target="_blank" rel="noopener" class="under">'+tr('صفحة لانا على فيسبوك|Find Lana on Facebook')+'</a>');
 panel.querySelector('textarea').value=message;
 all('[data-bag]').forEach(c=>{let d=bag[c.dataset.bag];ART.show(c,byId(d.id),d,hues[d.color][0])});
 $('#copy').onclick=async()=>{if(await copy(message))$('#copy').textContent=tr('تم النسخ، الصقيه في ماسنجر|Copied, paste into Messenger');else{panel.querySelector('textarea').select();$('#copy').textContent=tr('انسخي النص المحدد|Copy selected text')}};
}
const faq=[
 ['إزاي آخد مقاس المرتبة؟|How do I measure my mattress?','قيسي العرض والطول من طرف لطرف، وبعدها ارتفاع المرتبة من الجنب بالسنتيمتر. اكتبي المقاسات في قسم صمّمي طقمك أو ابعتيها لنا على ماسنجر.|Measure the width and length edge to edge, then the height along the side, in centimetres. Enter the measurements in the design studio or send them via Messenger.'],
 ['ممكن أختار جزء سادة؟|Can I mix plain and printed fabrics?','أيوه، اختاري منقوش مع سادة، وحددي اللون وشكل المخدات. ولو بتحبي نفس النقشة على كل القطع اختاري كله منقوش.|Yes. Choose Print + plain and select your solid colour and pillowcases. You can also choose All print for a coordinated set.'],
 ['إزاي أعرف السعر وأأكد الطلب؟|How can I confirm an order?','أضيفي تصميمك للطلب وانسخي التفاصيل وابعتيها للصفحة على ماسنجر. هنراجع المقاسات والألوان المتاحة ونأكد لك السعر وميعاد التسليم قبل التنفيذ.|Add your design to the bag, copy its details and send them on Messenger. We will confirm the size, fabric, price and delivery estimate before making your set.']
];
document.addEventListener('click',e=>{
 const el=e.target.closest('button,a');if(!el)return;const q=el.dataset;
 if(el.matches('a[href^="#"]')){
 e.preventDefault();shut();menu(false);
 let anchor=el.hash;
 if(anchor==='#compare'){setMode('split');anchor='#studio'}else if(anchor==='#studio')setMode('single');
 travel(anchor);return}
 if(q.group!==undefined){group=+q.group;expanded=false;collection()}
 if(q.detail)details(byId(q.detail));
 if(q.try||q.pair)tryPrint(byId(q.try||q.pair),!!q.pair);
 if(q.fav){
 const id=+q.fav;fav=fav.includes(id)?fav.filter(x=>x!==id):[...fav,id];save('fav',fav);toolCounts();
 all('[data-fav="'+id+'"]').forEach(b=>{b.classList.toggle('liked',fav.includes(id));b.setAttribute('aria-pressed',fav.includes(id))});
 if(drawer.open&&panel.dataset.likes==='1')likes();
 }
 if(q.shift)printFan.rotate(+q.shift);
 if(q.slide!==undefined)hero(+q.slide);
 if(q.mode)setMode(q.mode);
 if(q.side!==undefined){focus=+q.side;refresh()}
 if(q.option){applyPrint(byId(q.option));refresh()}
 if(q.key||q.flag){
 let d=active();if(q.flag){d[q.flag]=!!Number(q.value);if(d.full)d.pillow=true}
 else d[q.key]=Number(q.value);
 refresh()
 }
 if(q.remove!==undefined||q.edit!==undefined){
 if(q.edit!==undefined){editing=+q.edit;designs[focus]={...bag[editing]};shut();setMode('single');travel('#studio')}else{bag.splice(+q.remove,1);editing=-1;save('bag',bag);toolCounts();refresh();review()}
 }
});
drawer.onclose=()=>{panel.dataset.likes='';panel.replaceChildren()};
function locale(){
 document.documentElement.lang=en?'en':'ar';document.documentElement.dir=en?'ltr':'rtl';$('#lang').textContent=en?'عربي':'EN';
 all('[data-i]').forEach(el=>el.textContent=tr(el.dataset.i));
 all('[data-a]').forEach(el=>el.setAttribute('aria-label',tr(el.dataset.a)));
 all('[data-ic]').forEach(el=>el.innerHTML=icon(el.dataset.ic));
 $('.thumbnails').innerHTML=products.slice(0,3).map((p,i)=>'<button data-slide="'+i+'" aria-label="'+tr(p.name)+'"><img alt="" src="assets/'+p.hero+'.webp"></button>').join('');
 $('#faq').innerHTML=faq.map(([q,a])=>'<details><summary>'+tr(q)+'</summary><p>'+tr(a)+'</p></details>').join('');
 menu(false);collection();hero(slide);toolCounts();printFan.setup();setMode(mode)
}
$('#lang').onclick=()=>{en=!en;save('en',en);locale()};
readLink();locale();
const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');reveal.unobserve(e.target)}}));
document.body.classList.add('animate');all('.rise').forEach(el=>reveal.observe(el));
function openAnchor(){
 if(!['#studio','#compare'].includes(location.hash))return;
 if(location.hash==='#compare'&&mode==='single')setMode('split');
 requestAnimationFrame(()=>$('#studio').scrollIntoView({behavior:'instant',block:'start'}))
}
window.addEventListener('hashchange',openAnchor);
window.addEventListener('pageshow',e=>{ if(!e.persisted)openAnchor() });
openAnchor();
