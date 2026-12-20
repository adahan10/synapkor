// Synapkor office: a live 3D office of the AI managers and helpers.
// Uses the globals from index.html (C, order, st, t, L, prog, scores, fit, CATS, isDark, esc).
(function(){
'use strict';
if(!window.SYN)return;
const {C,order,st,t,L,scores,fit,CATS,isDark,esc}=window.SYN;
const box=document.getElementById('office3d'),panel=document.getElementById('opanel'),strip=document.getElementById('ostrip');
if(!box)return;
const calmO=()=>!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
const CAT_COL={tech:'#4f7cff',care:'#2fb38a',business:'#f2a23a',creative:'#e2559b',people:'#8b5cf6',hands:'#ef6a3c'};
const SKIN=['#f1c9a5','#e0ac85','#c98e66','#a86f4c','#f5d6bd','#8d5a3b'],HAIR=['#1b1612','#3b2a20','#5a3b26','#16181f','#7a4b2a','#2a1e19'];
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const hash=s=>{let h=0;for(const ch of s)h=(h*31+ch.charCodeAt(0))|0;return Math.abs(h)};

// ---------- the people ----------
const HELP=[
 {id:'mentor',name:['Bermet','Бермет','Бермет'],role:['Career mentor','Карьерный наставник','Кесиптик насаатчы'],col:'#111111'},
 {id:'cv',name:['Timur','Тимур','Тимур'],role:['CV coach','Помощник по резюме','Резюме боюнча жардамчы'],col:'#2b6cb0'},
 {id:'interview',name:['Aliya','Алия','Алия'],role:['Interview coach','Тренер по собеседованиям','Маек боюнча машыктыруучу'],col:'#c2410c'},
 {id:'reviewer',name:['Dana','Дана','Дана'],role:['Answer reviewer','Проверяет ответы','Жоопторду текшерет'],col:'#0f766e'},
 {id:'translator',name:['Erlan','Эрлан','Эрлан'],role:['Translator','Переводчик','Котормочу'],col:'#7c3aed'},
 {id:'planner',name:['Saule','Сауле','Сауле'],role:['Week planner','Планирует неделю','Жуманы пландайт'],col:'#be185d'}
];
function people(){
  const list=order.filter(k=>C[k]).map(k=>{const c=C[k],m=L(c.mgr).split(',');return {id:k,k,cat:c.cat,name:m[0].trim(),role:(m[1]||'').trim(),co:c.co,tab:L(c.tab),col:CAT_COL[c.cat]||'#888'}});
  return list.concat(HELP.map(h=>({id:h.id,helper:1,name:L(h.name),role:L(h.role),col:h.col})));
}
let P=people();
const days=k=>(C[k].days||[]).map(d=>L(d.t).replace(/^[^·]*·\s*/,''));
const started=()=>order.filter(k=>st.p[k]&&st.p[k].done&&st.p[k].done.length);
const going=()=>started().filter(k=>st.p[k].done.length<5);
const finished=()=>order.filter(k=>st.p[k]&&st.p[k].done&&st.p[k].done.length===5);
const anyCar=()=>rnd(order.filter(k=>C[k]));

// ---------- what each one is doing ----------
function act(a){
  if(!a.helper){
    const k=a.k,p=st.p[k],ds=days(k),n=p&&p.done?p.done.length:0;
    if(p&&n&&n<5)return {you:1,s:'wait',text:t(`Waiting for your answer: Day ${n+1}, ${ds[n]||''}`,`Ждёт ваш ответ: день ${n+1}, ${ds[n]||''}`,`Жообуңузду күтүп жатат: ${n+1}-күн, ${ds[n]||''}`),go:['#work/'+k,t('Continue day '+(n+1),'Продолжить день '+(n+1),(n+1)+'-күндү улантуу')]};
    if(n===5&&Math.random()<.35)return {you:1,s:'done',text:t('Read your finished week. Your certificate is ready.','Прочитал(а) вашу неделю. Сертификат готов.','Жумаңызды окуду. Сертификатыңыз даяр.'),go:['#work/'+k,t('See the week','Открыть неделю','Жуманы ачуу')]};
    const d=Math.floor(Math.random()*ds.length),x=ds[d]||'';
    return {s:'work',text:rnd([
      t(`Preparing day ${d+1}: ${x}`,`Готовит день ${d+1}: ${x}`,`${d+1}-күндү даярдап жатат: ${x}`),
      t(`Checking a student's answer for day ${d+1}`,`Проверяет ответ студента за день ${d+1}`,`Студенттин ${d+1}-күнкү жообун текшерип жатат`),
      t(`Writing feedback on "${x}"`,`Пишет отзыв на «${x}»`,`«${x}» боюнча пикир жазып жатат`),
      t(`Updating the model answer for day ${d+1}`,`Обновляет образец ответа за день ${d+1}`,`${d+1}-күндүн үлгү жообун жаңыртып жатат`),
      t('In a meeting with the team at '+a.co,'На встрече с командой '+a.co,a.co+' командасы менен жолугушууда')
    ]),go:['#career/'+k,t('Open this career','Открыть профессию','Кесипти ачуу')]};
  }
  const g=going(),f=finished(),s=typeof scores==='function'?scores():null;
  switch(a.id){
    case 'mentor':{
      if(s){const best=order.filter(k=>C[k]&&typeof fit==='function').sort((x,y)=>fit(s,y)-fit(s,x))[0];if(best)return {you:1,s:'work',text:t(`Your test says ${L(C[best].tab)} suits you. Suggesting it next.`,`По тесту вам подходит ${L(C[best].tab)}. Советую попробовать.`,`Тест боюнча сизге ${L(C[best].tab)} туура келет. Аны сунуштайт.`),go:['#career/'+best,t('See the career','Открыть профессию','Кесипти көрүү')]}}
      return {s:'wait',text:t('Waiting for you to take the career test','Ждёт, когда вы пройдёте профтест','Кесиптик тестти тапшырышыңызды күтүп жатат'),go:['#test',t('Take the test','Пройти тест','Тест тапшыруу')]};}
    case 'cv':
      if(f.length){const k=rnd(f);return {you:1,s:'work',text:t(`Turning your ${L(C[k].tab)} week into a line for your CV`,`Превращает вашу неделю «${L(C[k].tab)}» в строку для резюме`,`${L(C[k].tab)} жумаңызды резюме үчүн сапка айландырып жатат`),go:['#me',t('My progress','Мой прогресс','Менин прогрессим')]}}
      return {s:'wait',text:t('Waiting for your first certificate','Ждёт ваш первый сертификат','Биринчи сертификатыңызды күтүп жатат'),go:['#careers',t('Pick a career','Выбрать профессию','Кесип тандоо')]};
    case 'interview':{const k=g.length?rnd(g):anyCar();return {you:g.length?1:0,s:'work',text:t(`Writing 3 interview questions for ${L(C[k].tab)}`,`Пишет 3 вопроса для собеседования: ${L(C[k].tab)}`,`${L(C[k].tab)} боюнча 3 маек суроосун жазып жатат`),go:['#career/'+k,t('Open this career','Открыть профессию','Кесипти ачуу')]}}
    case 'reviewer':{const k=g.length?rnd(g):anyCar(),n=st.p[k]&&st.p[k].done?st.p[k].done.length:1;return {you:g.length?1:0,s:'work',text:t(`Double-checking answers for ${L(C[k].tab)}, day ${Math.max(1,n)}`,`Перепроверяет ответы: ${L(C[k].tab)}, день ${Math.max(1,n)}`,`Жоопторду кайра текшерип жатат: ${L(C[k].tab)}, ${Math.max(1,n)}-күн`),go:['#career/'+k,t('Open this career','Открыть профессию','Кесипти ачуу')]}}
    case 'translator':{const k=anyCar();return {s:'work',text:t(`Translating ${L(C[k].tab)} tasks into Kyrgyz`,`Переводит задания «${L(C[k].tab)}» на кыргызский`,`${L(C[k].tab)} тапшырмаларын кыргызчага которуп жатат`)}}
    case 'planner':
      if(g.length){const k=g[0],n=st.p[k].done.length;return {you:1,s:'work',text:t(`Planning your day ${n+1} of ${L(C[k].tab)} for today`,`Планирует ваш день ${n+1} «${L(C[k].tab)}» на сегодня`,`Бүгүнкү ${L(C[k].tab)} ${n+1}-күнүңүздү пландап жатат`),go:['#me',t('See my plan','Мой план','Планымды көрүү')]}}
      return {s:'wait',text:t('Waiting for you to start a week','Ждёт, когда вы начнёте неделю','Жуманы башташыңызды күтүп жатат'),go:['#careers',t('Pick a career','Выбрать профессию','Кесип тандоо')]};
  }
}
const S={};// per person: cur, log, next
function tick(now,force){P.forEach(a=>{const s=S[a.id]||(S[a.id]={log:[],next:0});if(force||now>=s.next){const x=act(a);if(!s.cur||x.text!==s.cur.text){s.cur={...x,at:Date.now()};s.log.unshift(s.cur);s.log=s.log.slice(0,6);s.dirty=1}s.next=now+(x.s==='wait'?14000:6000+Math.random()*7000)}})}

// ---------- 3D ----------
let three=null,sel=null,hov=null,running=false,last=0;
const COUNT=document.getElementById('ocount');
function build(){
  const T=THREE;let r;
  try{r=new T.WebGLRenderer({antialias:true,alpha:false});}catch(e){return null}
  r.setPixelRatio(Math.min(devicePixelRatio||1,2));r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;
  if(T.sRGBEncoding)r.outputEncoding=T.sRGBEncoding;if(T.ACESFilmicToneMapping){r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=.95}
  box.prepend(r.domElement);r.domElement.setAttribute('aria-hidden','true');
  const scene=new T.Scene(),cam=new T.PerspectiveCamera(38,1,.1,200);
  const hemi=new T.HemisphereLight(0xfff4e6,0x6b5f55,.6);scene.add(hemi);
  const sun=new T.DirectionalLight(0xffe6c7,1.6);sun.position.set(12,20,9);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
  Object.assign(sun.shadow.camera,{left:-20,right:20,top:20,bottom:-20,near:1,far:60});sun.shadow.bias=-.0008;sun.shadow.radius=4;scene.add(sun);
  const lin=c=>{const x=new T.Color(c);return x.convertSRGBToLinear?x.convertSRGBToLinear():x};
  const M=(c,o={})=>new T.MeshStandardMaterial({color:lin(c),roughness:o.r??.8,metalness:o.m??0,...(o.e?{emissive:lin(o.e),emissiveIntensity:o.ei??1}:{})});
  const mesh=(g,m,x=0,y=0,z=0,sh=1)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=!!sh;o.receiveShadow=true;return o};
  const floorM=M('#e9dfd2',{r:.9}),floor=mesh(new T.BoxGeometry(32,.6,32),floorM,0,-.3,0,0);scene.add(floor);
  const edge=mesh(new T.BoxGeometry(32.4,.24,32.4),M('#3b342e',{r:.6}),0,-.72,0,0);scene.add(edge);
  // floor tiles: thin lines
  const lineM=M('#ddd1c2',{r:1});for(let i=-14;i<=14;i+=2){const a=mesh(new T.BoxGeometry(32,.005,.03),lineM,0,.004,i,0),b=mesh(new T.BoxGeometry(.03,.005,32),lineM,i,.004,0,0);scene.add(a,b)}
  // two walls at the back with tall windows
  const wallM=M('#f6f1ea',{r:.95}),glass=new T.MeshBasicMaterial({color:lin('#bfe0ff'),toneMapped:false}),frame=M('#2d2a27',{r:.5});
  const wl=mesh(new T.BoxGeometry(32,4.2,.4),wallM,0,2.1,-16.2),wr=mesh(new T.BoxGeometry(.4,4.2,32),wallM,-16.2,2.1,0);scene.add(wl,wr);
  for(let i=-12;i<=12;i+=6){const g1=new T.Mesh(new T.PlaneGeometry(3.6,2.6),glass);g1.position.set(i,2.3,-15.99);scene.add(g1);scene.add(mesh(new T.BoxGeometry(3.8,.08,.06),frame,i,1.0,-15.97,0),mesh(new T.BoxGeometry(3.8,.08,.06),frame,i,3.6,-15.97,0),mesh(new T.BoxGeometry(.06,2.7,.06),frame,i,2.3,-15.97,0));
    const g2=new T.Mesh(new T.PlaneGeometry(3.6,2.6),glass);g2.position.set(-15.99,2.3,i);g2.rotation.y=Math.PI/2;scene.add(g2);scene.add(mesh(new T.BoxGeometry(.06,.08,3.8),frame,-15.97,1.0,i,0),mesh(new T.BoxGeometry(.06,.08,3.8),frame,-15.97,3.6,i,0),mesh(new T.BoxGeometry(.06,2.7,.06),frame,-15.97,2.3,i,0))}
  // the company sign on the wall
  const sg=document.createElement('canvas');sg.width=512;sg.height=128;const sx=sg.getContext('2d');if(sx&&sx.fillText){sx.fillStyle='#111';sx.font='800 72px "Inter Tight",system-ui,sans-serif';sx.fillText('Synapkor',20,90)}
  const sgt=new T.CanvasTexture(sg);if(T.sRGBEncoding)sgt.encoding=T.sRGBEncoding;const sign=new T.Mesh(new T.PlaneGeometry(6,1.5),new T.MeshBasicMaterial({map:sgt,transparent:true,toneMapped:false}));sign.position.set(0,3.95,-15.98);sign.scale.setScalar(.6);scene.add(sign);
  const wood=M('#b98b5e',{r:.55}),leg=M('#3a3530',{r:.5,m:.3}),bez=M('#1d1d22',{r:.4}),chairM=M('#2b2b30',{r:.7}),white=M('#f7f5f2');
  const gDesk=new T.BoxGeometry(1.15,.06,.62),gLeg=new T.BoxGeometry(.05,.72,.05),gMon=new T.BoxGeometry(.66,.42,.035),gStand=new T.BoxGeometry(.06,.18,.06),gKey=new T.BoxGeometry(.42,.02,.14);
  const gBody=new T.SphereGeometry(.3,24,18),gCap=new T.SphereGeometry(.12,12,8),gHead=new T.SphereGeometry(.23,28,20),gHair=new T.SphereGeometry(.245,28,14,0,Math.PI*2,0,Math.PI*.5),gArm=new T.BoxGeometry(.09,.09,.34);
  const gSeat=new T.CylinderGeometry(.27,.27,.07,20),gBack=new T.BoxGeometry(.5,.5,.06),gDot=new T.SphereGeometry(.055,16,10);
  const ring=new T.Mesh(new T.RingGeometry(.75,.9,48),new T.MeshBasicMaterial({color:lin('#ff5a36'),transparent:true,opacity:.9,toneMapped:false}));ring.rotation.x=-Math.PI/2;ring.position.y=.02;ring.visible=false;scene.add(ring);
  const picks=[],people3={};
  function screenTex(a){const cv=document.createElement('canvas');cv.width=256;cv.height=160;const tx=new T.CanvasTexture(cv);if(T.sRGBEncoding)tx.encoding=T.sRGBEncoding;return {cv,tx,ctx:cv.getContext('2d'),seed:hash(a.id)}}
  function person(a,x,z,face,deskOn){
    const g=new T.Group();g.position.set(x,0,z);g.rotation.y=face;scene.add(g);
    const sk=SKIN[hash(a.id)%SKIN.length],hr=HAIR[hash(a.id+'h')%HAIR.length],shirt=M(a.col,{r:.75});
    // chair
    g.add(mesh(gSeat,chairM,0,.46,0));const back=mesh(gBack,chairM,0,.8,-.4);g.add(back);g.add(mesh(new T.CylinderGeometry(.04,.04,.42,8),leg,0,.24,0));
    // body
    const body=new T.Group();body.position.set(0,.5,0);g.add(body);
    const tor=mesh(gBody,shirt,0,.3,0);tor.scale.set(1,1.2,.85);body.add(tor);
    const head=new T.Group();head.position.set(0,.88,0);body.add(head);
    head.add(mesh(gHead,M(sk,{r:.6}),0,0,0));const hair=mesh(gHair,M(hr,{r:.9}),0,.03,-.03);hair.rotation.x=-.35;head.add(hair);
    const eyeM=M('#1a1a1a');[-.08,.08].forEach(ex=>head.add(mesh(new T.SphereGeometry(.026,10,8),eyeM,ex,.0,.215,0)));
    const arms=[-.2,.2].map(ax=>{const m=mesh(gArm,shirt,ax,.42,.2);body.add(m);return m});
    // desk in front
    const sc=screenTex(a);
    if(deskOn){
      const dk=new T.Group();dk.position.set(0,0,.62);g.add(dk);
      dk.add(mesh(gDesk,wood,0,.74,0));[[-.52,-.26],[.52,-.26],[-.52,.26],[.52,.26]].forEach(([lx,lz])=>dk.add(mesh(gLeg,leg,lx,.37,lz)));
      dk.add(mesh(gKey,white,0,.78,-.12));dk.add(mesh(gStand,leg,0,.86,.18));
      const mon=mesh(gMon,bez,0,1.1,.2);dk.add(mon);
      const scr=new T.Mesh(new T.PlaneGeometry(.6,.36),new T.MeshBasicMaterial({map:sc.tx,toneMapped:false}));scr.position.set(0,1.1,.18);scr.rotation.y=Math.PI;dk.add(scr);
    }
    const dot=new T.Mesh(gDot,new T.MeshBasicMaterial({color:'#22c55e',toneMapped:false}));dot.position.set(0,1.38,0);g.add(dot);
    const hit=new T.Mesh(new T.CylinderGeometry(.6,.6,1.9,8),new T.MeshBasicMaterial({visible:false}));hit.position.y=.95;hit.userData.id=a.id;g.add(hit);picks.push(hit);
    people3[a.id]={g,body,head,arms,dot,sc,face,phase:Math.random()*6};
  }
  function plant(x,z,s=1){const g=new T.Group();g.position.set(x,0,z);g.scale.setScalar(s);g.add(mesh(new T.CylinderGeometry(.22,.17,.36,14),M('#c9b9a6'),0,.18,0));
    const lf=M('#5f8f5a',{r:.9});[[0,.62,0,.34],[.14,.5,.1,.24],[-.12,.54,-.08,.26]].forEach(([px,py,pz,ps])=>g.add(mesh(new T.IcosahedronGeometry(ps,1),lf,px,py,pz)));scene.add(g)}
  // zones in a ring around the centre table
  const cats=Object.keys(CATS).filter(c=>c!=='all'&&order.some(k=>C[k]&&C[k].cat===c));
  const zones={};
  cats.forEach((c,i)=>{const ang=i/cats.length*Math.PI*2-Math.PI/2+Math.PI/cats.length,R=8.6,cx=Math.cos(ang)*R,cz=Math.sin(ang)*R;
    const rug=mesh(new T.CircleGeometry(3.1,64),M(CAT_COL[c]||'#bbb',{r:1}),cx,.012,cz,0);rug.rotation.x=-Math.PI/2;rug.material.transparent=true;rug.material.opacity=.28;scene.add(rug);
    const ks=order.filter(k=>C[k]&&C[k].cat===c);
    ks.forEach((k,j)=>{const a=P.find(p=>p.id===k),aa=j/ks.length*Math.PI*2+ang,pr=1.15+ks.length*.09;const x=cx+Math.cos(aa)*pr,z=cz+Math.sin(aa)*pr;person(a,x,z,Math.atan2(Math.cos(aa),Math.sin(aa)),1)});
    plant(cx+Math.cos(ang)*3.6,cz+Math.sin(ang)*3.6,1.1);zones[c]={x:cx,z:cz};
  });
  // centre: round table with the helpers
  const tbl=new T.Group();scene.add(tbl);tbl.add(mesh(new T.CylinderGeometry(1.5,1.5,.07,48),wood,0,.74,0));tbl.add(mesh(new T.CylinderGeometry(.12,.3,.72,16),leg,0,.36,0));
  const lamp=mesh(new T.SphereGeometry(.18,16,12),M('#fff3d6',{e:'#ffcf7a',ei:.9}),0,1.0,0);tbl.add(lamp);
  const hub=P.filter(a=>a.helper);hub.forEach((a,i)=>{const aa=i/hub.length*Math.PI*2,x=Math.cos(aa)*2.15,z=Math.sin(aa)*2.15;person(a,x,z,Math.atan2(-x,-z),0);
    const lap=new T.Group(),p3=people3[a.id];lap.position.set(0,0,.62);p3.g.add(lap);
    lap.add(mesh(new T.BoxGeometry(.4,.02,.28),M('#cfd2d6',{m:.4,r:.4}),0,.79,-.02));
    const scr=new T.Mesh(new T.PlaneGeometry(.38,.24),new T.MeshBasicMaterial({map:p3.sc.tx,toneMapped:false}));scr.position.set(0,.93,.12);scr.rotation.set(-.25,Math.PI,0);lap.add(scr)});
  [[-14.6,-14.6],[14.6,-14.6],[-14.6,14.6],[14.6,14.6],[-14.6,0],[0,-14.6]].forEach(([x,z])=>plant(x,z,1.6));
  // camera rig
  const home={tx:0,ty:0,tz:1,r:31,th:.72,ph:.9},cv={...home},goal={...home};
  const theme=()=>{const d=isDark();const bg=d?'#121214':'#f4efe8';scene.background=new T.Color(bg);scene.fog=new T.Fog(bg,45,90);floorM.color.copy(lin(d?'#24232a':'#e9dfd2'));lineM.color.copy(lin(d?'#2c2b33':'#ddd1c2'));wallM.color.copy(lin(d?'#2a2930':'#f6f1ea'));glass.color.copy(lin(d?'#24365a':'#bfe0ff'));hemi.intensity=d?.45:.75;sun.intensity=d?.7:1.05;lamp.material.emissiveIntensity=d?1.6:.9};
  theme();
  return {T,r,scene,cam,picks,people3,home,cv,goal,theme,zones,ring};
}
function place(){const {cam,cv}=three;const x=cv.tx+cv.r*Math.sin(cv.ph)*Math.sin(cv.th),y=cv.ty+cv.r*Math.cos(cv.ph),z=cv.tz+cv.r*Math.sin(cv.ph)*Math.cos(cv.th);cam.position.set(x,y,z);cam.lookAt(cv.tx,cv.ty,cv.tz)}
function size(){if(!three)return;const w=box.clientWidth,h=box.clientHeight;three.r.setSize(w,h,false);three.r.domElement.style.width='100%';three.r.domElement.style.height='100%';three.cam.aspect=w/Math.max(1,h);three.cam.updateProjectionMatrix()}
function drawScreen(a,p3,now){
  const {ctx,cv,tx,seed}=p3.sc,s=S[a.id]&&S[a.id].cur;const dk=true;
  ctx.fillStyle='#0f1115';ctx.fillRect(0,0,cv.width,cv.height);
  ctx.fillStyle=a.col;ctx.fillRect(0,0,cv.width,22);ctx.fillStyle='#fff';ctx.font='bold 13px sans-serif';ctx.fillText((a.helper?a.role:a.tab).slice(0,28),8,16);
  const n=Math.floor(now/180+seed)%40;
  for(let i=0;i<7;i++){const w=30+((seed*(i+3))%150);const typed=i===6?Math.min(w,(n%14)*12):w;ctx.fillStyle=i%3===0?'#5b8cff':i%3===1?'#8f99a8':'#c3cad5';ctx.fillRect(10+(i%2)*12,32+i*17,typed,7)}
  if(s&&s.s==='wait'){ctx.fillStyle='#f59e0b';ctx.fillRect(cv.width-70,cv.height-26,62,18);ctx.fillStyle='#111';ctx.font='bold 11px sans-serif';ctx.fillText(t('YOUR TURN','ВАШ ХОД','СИЗДИН КЕЗЕК'),cv.width-66,cv.height-13)}
  tx.needsUpdate=true;
}
let rr=0;
function loop(now){
  if(!running)return;requestAnimationFrame(loop);
  if(document.hidden||!three)return;
  tick(now);
  const {cv,goal,people3}=three,calm=calmO(),k=calm?1:.085;
  for(const key in goal)cv[key]+=(goal[key]-cv[key])*k;place();
  P.forEach(a=>{const p3=people3[a.id];if(!p3)return;const s=S[a.id]&&S[a.id].cur,tt=now/1000+p3.phase;
    if(!calm){const typing=!s||s.s!=='wait';p3.arms.forEach((m,i)=>{m.position.y=.42+(typing?Math.max(0,Math.sin(tt*12+i*2))*.025:0)});p3.head.rotation.y=Math.sin(tt*.6)*.25;p3.head.rotation.x=typing?.12:-.05;p3.body.position.y=.5+Math.sin(tt*1.6)*.006;p3.dot.scale.setScalar(1+Math.sin(tt*3)*.15)}
    p3.dot.material.color.set(s&&s.s==='wait'?'#f59e0b':s&&s.you?'#3b82f6':'#22c55e');
    const big=hov===a.id?1.4:1;p3.dot.scale.multiplyScalar(big)});
  if(three.ring){const p3=sel&&people3[sel];three.ring.visible=!!p3;if(p3){const v=new three.T.Vector3();p3.g.getWorldPosition(v);three.ring.position.x=v.x;three.ring.position.z=v.z;if(!calm)three.ring.scale.setScalar(1+Math.sin(now/300)*.05)}}
  // update two screens per frame, plus the selected one
  for(let i=0;i<2;i++){const a=P[rr++%P.length];if(people3[a.id])drawScreen(a,people3[a.id],now)}
  if(sel&&people3[sel]){const a=P.find(p=>p.id===sel);drawScreen(a,people3[sel],now);const pc=panel.querySelector('canvas');if(pc){const c2=pc.getContext('2d');c2&&c2.drawImage(people3[sel].sc.cv,0,0,pc.width,pc.height)}}
  three.r.render(three.scene,three.cam);
  labels();
  if(now-last>1000){last=now;if(sel)panelRefresh();COUNT.textContent=countText()}
}
const lab=document.getElementById('olabels');
function labels(){
  if(!three||!lab)return;const {cam,people3}=three,w=box.clientWidth,h=box.clientHeight,show=[];
  if(hov&&hov!==sel)show.push(hov);if(sel)show.push(sel);
  lab.querySelectorAll('[data-lab]').forEach(el=>{if(!show.includes(el.dataset.lab))el.remove()});
  if(!sel)Object.entries(three.zones).forEach(([c,z])=>{const v=new three.T.Vector3(z.x,2.3,z.z).project(cam);let el=lab.querySelector(`[data-zone="${c}"]`);if(!el){el=document.createElement('div');el.dataset.zone=c;el.className='ozone';lab.append(el)}el.textContent=L(CATS[c]);el.style.transform=`translate(${(v.x*.5+.5)*w}px,${(-v.y*.5+.5)*h}px) translate(-50%,-50%)`;el.hidden=v.z>1});
  lab.querySelectorAll('[data-zone]').forEach(el=>{el.style.opacity=sel?0:1});
  show.forEach(id=>{const p3=people3[id],a=P.find(p=>p.id===id);if(!p3||!a)return;const v=new three.T.Vector3();p3.dot.getWorldPosition(v);v.y+=.25;v.project(cam);
    let el=lab.querySelector(`[data-lab="${id}"]`);if(!el){el=document.createElement('div');el.dataset.lab=id;el.className='olab';lab.append(el)}
    const s=S[id]&&S[id].cur;el.innerHTML=`<b>${esc(a.name)}</b><span>${esc(s?s.text:'')}</span>`;el.style.transform=`translate(${(v.x*.5+.5)*w}px,${(-v.y*.5+.5)*h}px) translate(-50%,-100%)`;el.hidden=v.z>1})
}
const countText=()=>{const n=P.length,y=P.filter(a=>S[a.id]&&S[a.id].cur&&S[a.id].cur.you).length;return t(`${n} agents working`,`${n} агентов работают`,`${n} агент иштеп жатат`)+(y?' · '+t(`${y} on your work`,`${y} по вашей работе`,`${y} сиздин ишиңиз боюнча`):'')};
const ago=at=>{const s=Math.round((Date.now()-at)/1000);return s<5?t('now','сейчас','азыр'):s<60?t(s+'s ago',s+' с назад',s+' сек мурун'):t(Math.round(s/60)+' min ago',Math.round(s/60)+' мин назад',Math.round(s/60)+' мүн мурун')};
function panelHtml(a){
  const s=S[a.id]||{log:[]},c=s.cur;
  return `<button type="button" class="oclose" data-oclose aria-label="${t('Back to the whole office','Ко всему офису','Бүт кеңсеге кайтуу')}">✕</button>
  <div class="ohead"><span class="oav" style="background:${a.col}">${esc(a.name[0])}</span><div><h3>${esc(a.name)}</h3><p>${esc(a.helper?a.role:(a.role?a.role[0].toUpperCase()+a.role.slice(1)+' · ':'')+a.co)}${a.helper?'':' · '+esc(a.tab)}</p></div></div>
  <div class="onow ${c&&c.s==='wait'?'wait':''}"><small>${c&&c.s==='wait'?t('Waiting','Ждёт','Күтүп жатат'):t('Working now','Сейчас делает','Азыр жасап жатат')}${c&&c.you?' · <b>'+t('your work','ваша работа','сиздин ишиңиз')+'</b>':''}</small><p>${esc(c?c.text:'')}</p></div>
  <canvas width="256" height="160" class="oscr" aria-hidden="true"></canvas>
  <h4>${t('Recent activity','Недавние действия','Акыркы аракеттер')}</h4><ol class="olog">${s.log.map(x=>`<li><span>${esc(x.text)}</span><time>${ago(x.at)}</time></li>`).join('')}</ol>
  ${c&&c.go?`<a class="btn" href="${c.go[0]}">${esc(c.go[1])}</a>`:''}
  <p class="small">${t('Activity is a demo. Anything marked "your work" comes from your real progress.','Действия — демонстрация. Всё с пометкой «ваша работа» основано на вашем настоящем прогрессе.','Аракеттер — демо. «Сиздин ишиңиз» деп белгиленгендер чыныгы прогрессиңизден алынган.')}</p>`;
}
function panelRefresh(){const a=P.find(p=>p.id===sel);if(!a)return;const s=S[a.id];if(s&&s.dirty){s.dirty=0;panel.innerHTML=panelHtml(a);return}panel.querySelectorAll('.olog time').forEach((el,i)=>{const x=s&&s.log[i];if(x)el.textContent=ago(x.at)})}
function focus(id){
  const a=P.find(p=>p.id===id);if(!a)return;sel=id;tick(performance.now());panel.innerHTML=panelHtml(a);panel.hidden=false;box.classList.add('focus');
  strip.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.o===id));
  if(three){const p3=three.people3[id],v=new three.T.Vector3();p3.g.getWorldPosition(v);const f=p3.g.rotation.y;const th=f+Math.PI+.55,side=box.clientWidth>700?.7:0;three.goal={tx:v.x+Math.sin(f)*.45+Math.cos(th)*side,ty:side?1.05:.75,tz:v.z+Math.cos(f)*.45-Math.sin(th)*side,r:3.7,th,ph:1.06}}
  if(location.hash!=='#office/'+id)history.replaceState(null,'','#office/'+id);
}
function unfocus(){sel=null;panel.hidden=true;box.classList.remove('focus');strip.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed','false'));if(three)three.goal={...three.home};if(location.hash.startsWith('#office/'))history.replaceState(null,'','#office')}
function stripHtml(){strip.innerHTML=P.map(a=>`<button type="button" data-o="${a.id}" aria-pressed="${sel===a.id}"><i style="background:${a.col}"></i>${esc(a.name)}<small>${esc(a.helper?a.role:a.tab)}</small></button>`).join('')}
strip.addEventListener('click',e=>{const b=e.target.closest('[data-o]');if(b)focus(b.dataset.o)});
panel.addEventListener('click',e=>{if(e.target.closest('[data-oclose]'))unfocus()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&sel&&curRoute())unfocus()});
const curRoute=()=>location.hash.startsWith('#office');
// pointer: drag to turn, wheel or pinch to zoom, tap to pick
const ptr=new Map();let down=null,pinch=0;
function pick(e){if(!three)return null;const r=box.getBoundingClientRect(),m=new three.T.Vector2((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1),rc=new three.T.Raycaster();rc.setFromCamera(m,three.cam);const h=rc.intersectObjects(three.picks,false)[0];return h?h.object.userData.id:null}
box.addEventListener('pointerdown',e=>{if(!three||e.target.closest('#opanel'))return;ptr.set(e.pointerId,{x:e.clientX,y:e.clientY});down={x:e.clientX,y:e.clientY,m:0};try{box.setPointerCapture(e.pointerId)}catch(_){}});
box.addEventListener('pointermove',e=>{if(!three)return;const p=ptr.get(e.pointerId);
  if(!p){const id=pick(e);if(id!==hov){hov=id;box.style.cursor=id?'pointer':'grab'}return}
  const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;if(down)down.m+=Math.abs(dx)+Math.abs(dy);
  const g=three.goal;
  if(ptr.size===2){const [a,b]=[...ptr.values()],d=Math.hypot(a.x-b.x,a.y-b.y);if(pinch)g.r=Math.min(46,Math.max(2.4,g.r*pinch/d));pinch=d;return}
  g.th-=dx*.006;g.ph=Math.min(1.35,Math.max(.35,g.ph-dy*.005));});
const up=e=>{if(!ptr.has(e.pointerId))return;ptr.delete(e.pointerId);pinch=0;if(down&&down.m<6&&ptr.size===0){const id=pick(e);if(id)focus(id);else if(sel)unfocus()}if(!ptr.size)down=null};
box.addEventListener('pointerup',up);box.addEventListener('pointercancel',up);
box.addEventListener('wheel',e=>{if(!three)return;e.preventDefault();const g=three.goal;g.r=Math.min(46,Math.max(2.4,g.r*(1+Math.sign(e.deltaY)*.12)))},{passive:false});
document.getElementById('oreset')?.addEventListener('click',unfocus);

// ---------- start and stop with the page ----------
function start(){
  P=people();stripHtml();tick(performance.now(),true);
  if(!three&&window.THREE){three=build();if(three){size();if(window.ResizeObserver)new ResizeObserver(size).observe(box);else addEventListener('resize',size)}}
  if(!three)box.classList.add('flat');
  COUNT.textContent=countText();
  if(!running){running=true;requestAnimationFrame(loop)}
  const id=decodeURIComponent(location.hash.split('/')[1]||'');if(id&&P.some(p=>p.id===id))focus(id);else if(sel)focus(sel);
}
function stop(){running=false}
function onRoute(){if(curRoute())start();else stop()}
addEventListener('hashchange',onRoute);
document.getElementById('themebtn')?.addEventListener('click',()=>setTimeout(()=>three&&three.theme(),0));
document.querySelectorAll('.lang [data-l]').forEach(b=>b.addEventListener('click',()=>setTimeout(()=>{if(!curRoute())return;P=people();Object.keys(S).forEach(k=>delete S[k]);stripHtml();tick(performance.now(),true);COUNT.textContent=countText();lab&&lab.querySelectorAll('[data-zone]').forEach(el=>el.remove());if(sel)focus(sel)},0)));
window.SynOffice={start,stop,focus,unfocus,state:()=>({sel,running,people:P.length,three:!!three,cur:Object.fromEntries(Object.entries(S).map(([k,v])=>[k,v.cur&&v.cur.text]))})};
onRoute();
})();
