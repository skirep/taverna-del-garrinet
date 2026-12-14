import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
const s=new T.Scene(),cam=new T.PerspectiveCamera(36,1,.1,80),r=new T.WebGLRenderer({antialias:true}),el=r.domElement
document.body.append(el)
r.setPixelRatio(Math.min(1.7,devicePixelRatio))
s.background=new T.Color(0x100d22)
s.fog=new T.FogExp2(0x221137,.028)
const ctrl=new OrbitControls(cam,el),pi=Math.PI,black=0x201427,gold=0xffb333,cream=0xffe6ae,wood=0x603028,iron=0x352337,pink=0xff958b
ctrl.enableDamping=true;ctrl.enablePan=false;ctrl.minPolarAngle=1.02;ctrl.maxPolarAngle=1.57;ctrl.minAzimuthAngle=-.78;ctrl.maxAzimuthAngle=.78
function add(p,o,x,y,z){p.add(o);o.position.set(x,y,z);return o}
const group=(p,x,y,z)=>add(p,new T.Group(),x,y,z),cube=new T.BoxGeometry(),sphere=new T.SphereGeometry(1,24,16),mats=new Map()
function mesh(p,g,c,x,y,z,a=1,b=1,d=1){
if(!mats.has(c))mats.set(c,c.isMaterial?c:new T.MeshStandardMaterial({color:c,roughness:.72,metalness:c===gold?.38:0}))
let o=add(p,new T.Mesh(g,mats.get(c)),x,y,z);o.scale.set(a,b,d);return o}
const box=(p,c,...v)=>mesh(p,cube,c,...v),ball=(p,c,...v)=>mesh(p,sphere,c,...v),cyl=(p,c,x,y,z,a,h,b=a)=>mesh(p,new T.CylinderGeometry(a,b,h,24),c,x,y,z),ring=(p,c,x,y,z,a,b)=>mesh(p,new T.TorusGeometry(a,b,8,40),c,x,y,z)
function rope(p,c,w,...pts){return mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(q=>new T.Vector3(...q))),20,w,7),c,0,0,0)}
function paint(draw){let cv=document.createElement('canvas');cv.width=cv.height=512;draw(cv.getContext('2d'));let t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;return t}
const grain=paint(g=>{g.fillStyle='#ffdeb6';g.fillRect(0,0,512,512);for(let i=0;i<230;i++){let y=Math.random()*512;g.strokeStyle='rgba(62,23,19,.17)';g.lineWidth=Math.random()*5;g.beginPath();g.moveTo(0,y);g.bezierCurveTo(180,y+20,320,y-20,512,y);g.stroke()}})
const oak=c=>new T.MeshStandardMaterial({color:c,map:grain}),planks=[0x985139,0xb06545,0x874732,0xa05d40].map(oak)
const glow=paint(g=>{let a=g.createRadialGradient(256,256,0,256,256,256);a.addColorStop(0,'white');a.addColorStop(.4,'#ffffff55');a.addColorStop(1,'#ffffff00');g.fillStyle=a;g.fillRect(0,0,512,512)})
function shadow(x,y,z,w,d){let o=mesh(s,new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:glow,transparent:true,color:0x100516,opacity:.94,depthWrite:false}),x,y+.006,z);o.rotation.x=-pi/2;return o}
const fire=new T.MeshBasicMaterial({color:0xffef99}),lights=[]
function lamp(x,y,z,h=1){cyl(s,gold,x,y+.48*h,z,.16*h,.1*h);cyl(s,cream,x,y+.22*h,z,.108*h,.46*h);ball(s,fire,x,y+.59*h,z,.065*h,.16*h,.065*h);let a=add(s,new T.Sprite(new T.SpriteMaterial({map:glow,color:0xff8a21,blending:T.AdditiveBlending,depthWrite:false})),x,y+.6*h,z);a.scale.setScalar(1.45*h);lights.push(add(s,new T.PointLight(0xff912e,3*h,4),x,y+.75*h,z))}
s.add(new T.HemisphereLight(0xffebfa,0xb96c92,1.12));add(s,new T.DirectionalLight(0xffdab1,1.65),-4,7,5);add(s,new T.DirectionalLight(0x66cbff,2.3),2,4,-5)
for(let i=0;i<34;i++){box(s,planks[i%4],0,-.08,i*.51-4,16,.15,.496);for(let x of [-4,0,4])cyl(s,iron,x+(i%2)*2,0,i*.51-4,.032,.01)}
for(let j=0;j<25;j++)for(let k of [-1,0,1]){let wall=group(s,k*7,j*.49+.2,k?2:-4);wall.rotation.y=-k*pi/2;box(wall,planks[(j+1)%4],0,0,0,15,.47,.23)}
for(let x of [-6.6,-2.5,2.5,6.6])box(s,wood,x,3,-3.65,.36,7,.46)
for(let y of [.4,5.1,6.3])box(s,wood,0,y,-3.57,14,.32,.4)
const sky=moon=>paint(g=>{let a=g.createLinearGradient(0,0,0,512);a.addColorStop(0,'#141959');a.addColorStop(.69,'#48dcff');a.addColorStop(.7,'#12568c');a.addColorStop(1,'#081941');g.fillStyle=a;g.fillRect(0,0,512,512);g.fillStyle='#fff9c9';if(moon){g.beginPath();g.arc(316,185,69,0,7);g.fill()};for(let i=0;i<120;i++)g.fillRect(Math.random()*512,Math.random()*340,3,3);for(let i=0;i<65;i++)g.fillRect(246+Math.random()*118,360+Math.random()*150,Math.random()*44,3);g.fillStyle='#151637';g.fill(new Path2D('M72 319L309 319L275 362L110 362Z M170 318V111L92 289H164V318Z M180 145L265 292H180Z'))})
for(let x of [-4.35,4.35]){mesh(s,new T.CircleGeometry(1.32,64),new T.MeshBasicMaterial({map:sky(x<0)}),x,3.32,-3.71);ring(s,wood,x,3.32,-3.61,1.39,.17);ring(s,gold,x,3.32,-3.51,1.26,.04);for(let i=0;i<12;i++)ball(s,gold,x+1.41*Math.cos(i*pi/6),3.32+1.41*Math.sin(i*pi/6),-3.44,.05,.05,.05)}
box(s,wood,0,8,-2,15,.3,20);let wheel=group(s,0,4,-3.35);ring(wheel,wood,0,0,0,.91,.12);ring(wheel,gold,0,0,.11,.91,.033);for(let i=0;i<10;i++){let a=group(wheel,0,0,0);a.rotation.z=i*pi/5;cyl(a,wood,0,.6,0,.06,1.2);ball(a,gold,0,1.21,0,.075,.13,.075)}ball(wheel,gold,0,0,0,.24,.24,.15)
for(let k of [-1,1]){
rope(s,cream,.027,[0,5.65,-3],[3*k,4.75,-3],[7*k,5.6,-3])
for(let i=1;i<13;i++){let x=i*.52;mesh(s,new T.ConeGeometry(.29,.54,3),[0xb42a46,0x188681,cream][i%3],x*k,4.54+.069*(x-3.4)**2,-3).rotation.x=pi}
for(let x of [4.6,5.8]){let z=x===4.6?-1.8:0;shadow(k*x,0,z,3,2);cyl(s,planks[1],x*k,.84,z,.76,1.68);for(let y of [.12,.42,1.29,1.62])cyl(s,iron,x*k,y,z,.78,.1);lamp(k*x,1.69,z,1.25)}
}
const limbs=[],pigs=[],heads=[],eyes=[]
function pig(i,x,z,angle,size,coat){
const p=group(s,x,0,z);p.rotation.y=angle;p.scale.setScalar(size);pigs.push(p);p.userData.shade=shadow(x,0,z,2.7,1.35)
const skin=[0xffac98,0xf59386,0xe77a76,0xffb29d][i],hair=[0xe77b1a,0x732723,0xeae3d5,black][i]
for(let k of [-1,1]){
const leg=group(p,k*.24,.54,0),arm=group(p,k*.52,1.27,0)
if(!i)limbs.push({leg,arm,k})
cyl(leg,black,0,-.20,0,.175,.53);ball(leg,wood,0,-.39,.095,.21,.17,.31);cyl(leg,wood,0,-.15,0,.204,.12)
ball(arm,coat,0,-.27,0,.21,.42,.23).rotation.z=k*.37
ball(arm,cream,k*.11,-.48,.07,.19,.16,.22);ball(arm,skin,k*.14,-.58,.15,.17,.18,.18)
}
ball(p,coat,0,.97,0,.59,.65,.49);ball(p,cream,0,1.21,.36,.25,.3,.13)
cyl(p,black,0,.88,0,.594,.17).scale.z=.87;box(p,gold,0,.88,.524,.27,.19,.05);box(p,black,0,.88,.56,.14,.08,.03)
for(let k of [-1,1])for(let y of [1.08,1.24])ball(p,gold,k*.29,y,.4,.045,.045,.045)
ball(p,i?gold:0xe32f38,0,1.42,.09,.56,.11,.47)
let h=group(p,0,1.99,0);heads.push(h);ball(h,skin,0,0,0,.835,.704,.702)
for(let k of [-1,1]){
ball(h,skin,.593*k,.46,0,.22,.37,.18).rotation.z=-k*.48;ball(h,0xe26770,.62*k,.49,.09,.14,.26,.115).rotation.z=-k*.48
ball(h,0xff777b,k*.49,-.126,.529,.144,.085,.047).rotation.y=k*.59
let eye=group(h,.296*k,.112,.643);eyes.push(eye)
ball(eye,0xfff9ea,0,0,0,.146,.18,.087);ball(eye,black,i?-.035:.038,0,.067,.088,.128,.052);ball(eye,0xffffff,.013,.046,.115,.027,.031,.013)
ball(h,hair,.32*k,.325,.584,.155,.04,.043).rotation.z=k*(i?.27:-.17)
}
h.userData.mouth=ball(h,0x641631,0,-.389,.589,.14,.012,.027)
rope(h,0x802137,.021,[-.17,-.342,.586],[0,-.394,.58],[.18,-.34,.59])
ball(h,0xff7d88,0,-.104,.731,.339,.222,.193)
for(let k of [-1,1])ball(h,0x8c3549,k*.127,-.099,.905,.054,.084,.026)
ring(h,gold,.78,-.18,.06,.133,.029)
if(i===0){
for(let j=-1;j<3;j++)ball(h,hair,.18*j,.52,.33,.204,.22,.23).rotation.z=-.42
for(let j=0;j<4;j++)ball(h,hair,0,.46-j*.22,-.65-j*.114,.27-j*.024,.26,.27)
ball(h,0xd22936,0,.51,-.5,.29,.26,.2);ball(h,hair,0,.66,0,.33,.14,.26)
}else{
if(i===1){ball(h,coat,0,.49,-.02,.806,.314,.717);for(let n=0;n<2;n++)ball(h,coat,.828,.45-n*.24,0,.35,.118,.123).rotation.z=.39-n;rope(h,black,.035,[-.69,.33,.39],[-.29,.12,.741],[.28,.45,.53]);ball(h,black,-.29,.115,.712,.196,.181,.086)}
else{
let hat=group(h,0,.537,0);hat.rotation.z=i===2?.04:-.14
ball(hat,coat,0,.15,0,.79,.47,.691);ball(hat,black,0,0,0,1.056,.099,.797)
let sh=new T.Shape();sh.moveTo(-1,.37);sh.quadraticCurveTo(-.45,.19,-.29,.56);sh.quadraticCurveTo(0,.84,.29,.56);sh.quadraticCurveTo(.45,.19,1,.37);sh.lineTo(.79,0);sh.quadraticCurveTo(0,-.16,-.79,0);sh.closePath()
mesh(hat,new T.ExtrudeGeometry(sh,{depth:.07,bevelThickness:.03,bevelSize:.034,bevelSegments:2}),i===2?black:coat,0,0,.62)
rope(hat,gold,.032,[-1,.37,.74],[-.5,.34,.74],[0,.712,.74],[.5,.34,.74],[1,.37,.74])
ball(hat,cream,0,.29,.74,.152,.144,.04);box(hat,cream,0,.174,.747,.165,.105,.05)
for(let k of [-1,1])ball(hat,black,k*.065,.29,.782,.037,.047,.015)
ball(hat,i===2?0xef3148:0x28dabd,.72,.53,.2,.153,.54,.088).rotation.z=-.64
}
if(i===2)for(let k=-3;k<=3;k++)ball(h,hair,k*.164,-.609+.024*k*k,.333,.192,.295,.212)
if(i!==3)for(let k of [-1,1])ball(h,hair,k*.235,-.317,.684,.269,.092,.108).rotation.z=-k*.24
else ring(h,gold,.3,.109,.753,.186,.024)
}}
pig(0,-2.36,1.65,.94,.99,0x147777)
pig(1,-.97,-.85,-.37,1.09,0xb72842)
pig(2,1.06,-.95,-.46,1.19,0x203e6e)
pig(3,3.04,-.73,-.72,1.04,0x67236b)
shadow(1,0,.27,8,3.3)
for(let x of [-1.23,3.21])for(let z of [-.22,.84])box(s,wood,x,.567,z,.22,1.14,.22)
for(let j=0;j<5;j++)box(s,planks[j%4],1,1.169,j*.34-.384,5.39,.18,.332)
box(s,wood,1,1,.991,5.25,.236,.13)
for(let x of [-1.38,-.1,1.2,2.2,3.38])ball(s,gold,x,1,1.061,.046,.046,.016)
for(let x of [-.85,1.24,2.86]){
shadow(x,1.26,.29,.86,.54);cyl(s,wood,x,1.486,.29,.178,.45,.205);for(let y of [1.31,1.665])cyl(s,gold,x,y,.29,.21,.047);ring(s,gold,x+.19,1.48,.29,.117,.03);ball(s,cream,x,1.72,.29,.18,.064,.18)}
for(let x of [-.12,3.403])lamp(x,1.26,.68,.85)
box(s,cream,.733,1.272,.69,1.11,.018,.56).rotation.y=.18
for(let j=0;j<25;j++)cyl(s,gold,1.81+.8*Math.random(),1.287,.45+Math.random()*.54,.077,.037)
const views=[[0,4.35,12.6,0,1.42,.4],[-2.63,2.76,6.35,1,2.29,-.6],[1.49,2.2,5.4,-2.36,1.75,1.38],[5.16,4.14,8.35,0,1.69,0]]
const hero=pigs[0],pos=hero.position
let n=0
function frame(i){views[2]=[hero.position.x+2.6,2.6,hero.position.z+4.4,hero.position.x,1.56,hero.position.z];n=i;let [x,y,z,a,b,c]=views[n],f=1;cam.fov=360/pi*Math.atan(Math.tan(pi/10)*Math.max(1,1.45/cam.aspect));cam.updateProjectionMatrix();cam.position.set(a+(x-a)*f,b+(y-b)*f,c+(z-c)*f);ctrl.target.set(a,b,c);ctrl.minDistance=3;ctrl.maxDistance=13*f;ctrl.update()}
onresize=()=>{r.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();frame(n);if(!ctrl.enabled){direct(clock);r.render(s,cam)}};onresize()
document.querySelector('#view').onclick=()=>frame((n+1)%views.length)
const line=document.querySelector('#line'),hint=line.textContent
const options=document.querySelector('#options'),footer=document.querySelector('footer')
const names=['Ona','Ull de Suro','Barbagrisa','Violeta']
const stories=[null,
 ['A bord em diuen Ull de Suro. Saps per què?',
  ['Perquè sempre sures?', 'No. Perquè quan miro pel telescopi m’oblido de treure’n el tap.'],
  ['Perquè veus el futur?', 'Només si el futur té forma de tap.'],
  ['Et trec el tap?', 'Terra a la vista! Ah, no. És la paret. Benvinguda a bord, vigia.']],
 ['Ens cal algú que sàpiga llegir cartes. En saps?',
  ['Sí. De primer, sopa de cloïsses.', 'Aquesta és la del sopar! Tot i que… hi diu si entra el vi?'],
  ['Aquesta va adreçada a tu.', '«Últim avís». Deu ser de la meva primera tripulació.'],
  ['La creu marca el tresor?', 'Marca on vaig deixar les ulleres. Ara només em falta trobar la creu.']],
 ['Busquem una capitana que ens tregui del port. Què ordenes?',
  ['Que s’hissi la vela!', 'Ja ho vam provar. Tota la taverna va fer mitja volta.'],
  ['Que es llevi l’àncora!', 'Ja està desperta. Fa una hora que rondina.'],
  ['Primer pugem al vaixell.', 'Una idea brillant. I si paguem el compte, fins i tot ens deixaran sortir.']]]
let speaker=-1,until=0,active=0,goal=null,previous=0,phase=0,stride=0
const keys=new Set(),clamp=T.MathUtils.clamp
function say(i,text){
 speaker=i;until=performance.now()+2400
 line.textContent=names[i]+' — '+text
}
function exitTalk(){active=0;options.replaceChildren();footer.classList.remove('talk');line.textContent=hint;speaker=-1}
function choice(label,fn){
 const b=document.createElement('button');b.textContent=label;b.onclick=fn;options.append(b)
}
function talk(i){
 active=i;footer.classList.add('talk');options.replaceChildren()
 const [intro,...answers]=stories[i]
 say(i,intro)
 for(const [q,a] of answers)choice(q,()=>{
   say(0,q);options.replaceChildren()
   choice('Continua ▸',()=>{say(i,a);options.replaceChildren();choice('Pregunta una altra cosa',()=>talk(i));choice('Adeu!',exitTalk)})
   choice('Adeu!',exitTalk)
 })
 choice('Adeu!',exitTalk)
}
const marker=ring(s,gold,0,.025,0,.22,.025);marker.rotation.x=-pi/2;marker.visible=false
function stop(){goal=null;marker.visible=false}
function go(x,z,i=0){
 exitTalk()
 if(i||n!==0||cam.position.distanceTo(ctrl.target)<10)frame(0)
 goal={x:clamp(x,-3.65,3.65),z:clamp(z,1.63,3.95),i}
 marker.position.set(goal.x,.025,goal.z);marker.visible=true
}
document.querySelector('#reset').onclick=()=>{stop();exitTalk();pos.set(-2.36,0,1.65);hero.rotation.y=.94;frame(0)}
const ray=new T.Raycaster(),floor=new T.Plane(new T.Vector3(0,1,0),0)
let start=null
el.addEventListener('pointerdown',e=>start=e.isPrimary?[e.clientX,e.clientY]:null)
el.addEventListener('pointercancel',()=>start=null)
el.addEventListener('pointerup',e=>{
 if(!ctrl.enabled||!start||Math.hypot(e.clientX-start[0],e.clientY-start[1])>7)return
 start=null
 ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},cam)
 let o=ray.intersectObjects(pigs,true)[0]?.object
 if(o){
  while(o.parent!==s)o=o.parent
  const i=pigs.indexOf(o)
  if(i)go(o.position.x-1.86,1.72,i)
  else {exitTalk();say(0,'Soc l’Ona. He vingut a buscar feina de pirata.')}
  return
 }
 const point=ray.ray.intersectPlane(floor,new T.Vector3())
 if(point)go(point.x,point.z)
})
const directions={w:[0,-1],a:[-1,0],s:[0,1],d:[1,0],arrowup:[0,-1],arrowdown:[0,1],arrowleft:[-1,0],arrowright:[1,0]}
onkeydown=e=>{
 let k=e.key.toLowerCase()
 if(!ctrl.enabled){
  if(k==='escape')resumeGame()
  if(k===' '&&movie&&e.target===document.body){e.preventDefault();togglePause()}
  return
 }
 if(e.ctrlKey||e.altKey||e.metaKey)return
 if(k==='escape'){exitTalk();stop()}
 if(Object.hasOwn(directions,k)){
  e.preventDefault();keys.add(k);exitTalk();stop();if(n!==0||cam.position.distanceTo(ctrl.target)<10)frame(0)
 }
 if(k==='e'&&!e.repeat){
  const near=[1,2,3].sort((a,b)=>Math.abs(pos.x-pigs[a].position.x)-Math.abs(pos.x-pigs[b].position.x))[0]
  go(pigs[near].position.x-1.86,1.72,near)
 }
}
onkeyup=e=>keys.delete(e.key.toLowerCase())
onblur=()=>keys.clear()
function tick(ms){
 const dt=Math.min(.09,(ms-previous)/1000);previous=ms
 let dx=0,dz=0
 for(const k of keys){dx+=directions[k][0];dz+=directions[k][1]}
 if(goal){dx=goal.x-pos.x;dz=goal.z-pos.z}
 const length=Math.hypot(dx,dz),step=length?Math.min(dt*2.85,length)/length:0
 const x=clamp(pos.x+dx*step,-3.65,3.65),z=clamp(pos.z+dz*step,1.63,3.95)
 const dist=Math.hypot(x-pos.x,z-pos.z)
 pos.x=x;pos.z=z
 if(goal&&length<.045){const i=goal.i;stop();if(i)talk(i)}
 const yaw=active?Math.atan2(pigs[active].position.x-x,pigs[active].position.z-z):dist?Math.atan2(dx,dz):hero.rotation.y
 hero.rotation.y+=Math.atan2(Math.sin(yaw-hero.rotation.y),Math.cos(yaw-hero.rotation.y))*Math.min(1,dt*15)
 phase+=dist*6.4;stride=T.MathUtils.damp(stride,dist>.0001?1:0,17,dt)
 pose(x,z)
 if(!active&&!goal&&speaker===0&&ms>until)exitTalk()
}
function pose(x,z){
 for(const {leg,arm,k} of limbs){
  const swing=k*Math.sin(phase)*stride
  leg.rotation.x=.64*swing;leg.position.y=.54+.085*Math.max(0,k*Math.cos(phase))*stride
  arm.rotation.x=-.48*swing
 }
 pos.y=.046*Math.abs(Math.sin(phase))*stride
 hero.userData.shade.position.set(x,.006,z)
}
// Cada pla té un instant inicial, un interlocutor i una rèplica.
const script=[
 [0,-1,''],
 [2,0,'Busco feina. Em van dir que aquí faltava un pirata.'],
 [5.6,1,'I tant. Ahir en vam perdre un.'],
 [8.2,0,'Va caure per la borda?'],
 [10.4,1,'No. Va aprendre a nedar i va fugir.'],
 [13.3,-1,''],
 [14.6,2,'Saps llegir cartes?'],
 [16.7,0,'Sí. Avui hi ha sopa de cranc i lluç al forn.'],
 [20,2,'Aquesta és la del sopar!'],
 [22.2,0,'Doncs algú hi ha dibuixat una ruta fins a les postres.'],
 [26,-1,''],
 [27.4,3,'Última prova. Com ens trauries d’aquí sense pagar?'],
 [31,0,'Us deixaria de penyora i marxaria amb el vaixell.'],
 [34.5,3,'Contractada! Quan comences?'],
 [37,0,'Ja he començat.'],
 [39,-1,''],
 [41.6,3,'Un moment… Qui té les claus del vaixell?'],
 [45,-1,'']
]
const play=document.querySelector('#play'),pause=document.querySelector('#pause'),skip=document.querySelector('#skip')
const colors=['#ffe388','#ffac9f','#99deff','#e7b5ff']
let movie=false,paused=false,clock=0,cut=-1
function begin(){
 stop();keys.clear();exitTalk();clock=0;cut=-1;movie=true;paused=false
 document.body.className='movie';ctrl.enabled=false;pause.textContent='Pausa'
 hero.visible=hero.userData.shade.visible=true;phase=stride=0;previous=performance.now()
 frame(0);direct(0)
}
function resumeGame(){
 movie=paused=false;document.body.className='';ctrl.enabled=true
 hero.visible=hero.userData.shade.visible=true
 line.style.color='';line.removeAttribute('data-name')
 document.querySelector('#reset').click()
}
function togglePause(){paused=!paused;pause.textContent=paused?'Continua':'Pausa';previous=performance.now()}
pause.onclick=togglePause;skip.onclick=resumeGame;play.onclick=begin
document.addEventListener('visibilitychange',()=>{previous=performance.now()})
function blend(t,a,b){return T.MathUtils.smoothstep(t,a,b)}
function direct(t){
 const j=script.findLastIndex(row=>row[0]<=t)
 if(j!==cut){
  cut=j;speaker=script[j][1];line.textContent=script[j][2]
  line.dataset.name=names[speaker]||'';line.style.color=colors[speaker]||''
 }
 const a=clamp(t/1.82,0,1),b=clamp((t-13.25)/1.2,0,1),c=clamp((t-26)/1.25,0,1),d=clamp((t-39)/2.45,0,1)
 const x=-6.42+3.69*a+2.03*b+1.98*c+5.25*d
 const z=2.65-.95*a+2.35*d
 const walking=a<1||b>0&&b<1||c>0&&c<1||d>0&&d<1
 const face=blend(t,1.56,2)-blend(t,13,13.43)+blend(t,14.18,14.6)-blend(t,25.8,26.2)+blend(t,26.96,27.47)-blend(t,36.65,37.28)
 hero.rotation.y=1.57+face*.55+.25*(1-a)-1.04*(blend(t,36.65,37.28)-blend(t,38.52,39.12))-.18*d
 phase=(x+6.42)*6.4;stride=walking?1:0
 pos.set(x,0,z);pose(x,z)
 hero.visible=hero.userData.shade.visible=t<42.1
 const p=blend(t,.6,3),q=blend(t,13,14.95),u=blend(t,25.7,27.8),v=blend(t,38.4,40.5),w=blend(t,41.1,42.15)
 const aim=-.25-1.42*p+2.04*q+1.97*u-.86*v+2.3*w
 const depth=12.4-4.65*p+2.5*v-4.5*w
 cam.position.set(aim+1.65*(p-v)+.42*w,3.98-1.35*p+1.22*v-1.26*w,depth)
 cam.fov=360/pi*Math.atan(Math.tan(pi/10)*Math.max(1,(1.48-.24*p+.14*v-.43*w)/cam.aspect))
 cam.updateProjectionMatrix();cam.lookAt(aim,1.54+.33*p-.17*v+.55*w,.25)
 if(t>=45){
  movie=false;document.body.className='ended';line.textContent='Fi';line.dataset.name=''
  play.textContent='Torna-la a veure'
 }
}
function draw(ms){
 if(paused||document.hidden)return
 if(movie){clock+=clamp((ms-previous)/1000,0,.25);previous=ms;direct(clock)}
 else if(ctrl.enabled){tick(ms);ctrl.update()}
 const t=ctrl.enabled?ms*.001:clock
 heads.forEach((h,i)=>{
  const speaking=i===speaker&&(movie||ms<until)
  const nod=speaking?Math.abs(Math.sin(t*13)*Math.cos(t*4)):0
  h.rotation.z=.044*Math.sin(t*1.5+i);h.rotation.y=.076*Math.sin(t+i)
  if(movie&&i>0)h.rotation.y+=clamp((pos.x-pigs[i].position.x)*.18+.16,-.35,.76)
  if(movie&&i===0&&speaker===0)h.rotation.y-=.57
  h.position.y=1.99+.025*Math.sin(t*2+i)+nod*.05
  h.userData.mouth.scale.y=.012+.084*nod
  eyes[2*i].scale.y=eyes[2*i+1].scale.y=(t+i*.88)%4.4<.122?.055:1
 })
 lights.forEach((l,i)=>l.intensity=3+.37*Math.sin(t*7+i)+.21*Math.sin(t*17))
 r.render(s,cam)
}
begin()
r.setAnimationLoop(draw)
