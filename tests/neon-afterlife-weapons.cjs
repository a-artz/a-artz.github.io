const fs=require('fs'),vm=require('vm'),assert=require('assert'),{createCanvas,Image}=require('@napi-rs/canvas');
const canvas=createCanvas(640,360),element=()=>({style:{},classList:{add(){},remove(){},toggle(){}},append(){},appendChild(){},replaceChildren(){},addEventListener(){},querySelector(){return element()},getBoundingClientRect(){return {left:0,top:0,width:640,height:360}},setPointerCapture(){},releasePointerCapture(){},setAttribute(){}});
const elements={game:canvas};Object.assign(canvas,{addEventListener(){},getBoundingClientRect(){return {width:640,height:360,left:0,top:0}}});
const doc={getElementById(id){return elements[id]??=element()},createElement(tag){return tag==='canvas'?createCanvas(1,1):element()},addEventListener(){},documentElement:element()};
const data={ 'neon-afterlife-browser-v03':JSON.stringify({credits:125,best:100,clears:1,up:{}})};
function Img(){let a=new Image();const proto=Object.getOwnPropertyDescriptor(Image.prototype,'src');Object.defineProperty(a,'src',{set(s){proto.set.call(a,s.startsWith('data:')?Buffer.from(s.split(',')[1],'base64'):fs.readFileSync(s))},get(){return proto.get.call(a)}});return a}
const sandbox=vm.createContext({console,document:doc,window:{addEventListener(){}},localStorage:{getItem:k=>data[k],setItem:(k,v)=>data[k]=v},performance,matchMedia:()=>({matches:false}),ResizeObserver:class{observe(){}},requestAnimationFrame(){},setTimeout(){},clearTimeout(){},Image:Img,assert,fs,canvas});
const script=fs.readFileSync('neon-afterlife.html','utf8').match(/<script>([\s\S]*?)<\/script>/)[1];
function run(s){return vm.runInContext(s,sandbox)}
run(script);
setTimeout(()=>{run(`{
sound=false;
let checks=0;function ok(v,msg){assert(v,msg);checks++}
function fixture(l,e=false){start();cityReset(5522);g.weapons={pulse:{l,e,cd:0}};g.items={};g.enemies=[];spawn('punk',{x:80,y:0});g.enemies[0].hp=1e9;g.enemies[0].max=1e9;return g.weapons.pulse;}
function tick(dt){g.t+=dt;fire(dt);return g.shots.splice(0).map(s=>({t:g.t,...s}));}
for(let fps of [30,60,120]){
 let dt=1/fps;
 for(let l=1;l<=5;l++){
  fixture(l);let history=[];for(let i=0;i<Math.ceil(.30*fps);i++){
   let shots=tick(dt);ok(shots.length<=1,'no simultaneous fan');history.push(...shots);
   if(i===0){g.enemies[0].x=0;g.enemies[0].y=80;}
  }
  ok(history.length===(l>=5?3:l>=3?2:1),'rank '+l+' shot count');
  for(let s of history){ok(Math.abs(s.vy)<1e-8&&s.vx>0,'locked direction');ok(s.d===12+4*l&&s.pen===1,'base projectile unchanged')}
  for(let i=1;i<history.length;i++)ok(Math.abs(history[i].t-history[i-1].t-.085)<=dt+1e-7,'sequential burst gap');
 }
 fixture(5,true);let shots=[];for(let i=0;i<10*fps;i++)shots.push(...tick(dt));
 ok(Math.abs(shots.length-10*1.09/.060)<=1,'continuous rate '+fps+': '+shots.length);
 for(let i=1;i<shots.length;i++)ok(shots[i].t-shots[i-1].t<=.060+dt+1e-7,'no volley gap');
 ok(shots.every(s=>s.pen===3&&s.d===30),'evolved projectile unchanged');
 g.enemies=[];for(let i=0;i<fps*3;i++)ok(!tick(dt).length,'idle does not fire');
 spawn('punk',{x:0,y:80});let re=tick(dt);ok(re.length===1&&re[0].vy>0,'new target, no idle backlog');
 fixture(5,true);g.items.cap=3;ok(rank('cap')===4,'evolved flux overclock');
 let n=0;for(let i=0;i<fps*10;i++)n+=tick(dt).length;
 ok(Math.abs(n-10*1.36/.060)<=1,'boosted continuous rate '+fps+': '+n);
 console.log(fps+' FPS: continuous fire and burst tests passed, boosted shots in 10s',n);
}
fixture(5);g.items={amp:3};ok(!choices().some(o=>o.kind==='evolution'&&o.id==='pulse'),'old pistol link rejected');
g.items={cap:3};ok(choices().some(o=>o.kind==='evolution'&&o.id==='pulse'),'new pistol link unlocks');
g.weapons={rail:{l:5,e:false,cd:0}};ok(!choices().some(o=>o.kind==='evolution'&&o.id==='rail'),'old rail link rejected');
g.items={amp:3};ok(choices().some(o=>o.kind==='evolution'&&o.id==='rail'),'new rail link unlocks');
g.weapons.rail.e=true;ok(rank('amp')===4&&Math.abs(damageMult()-1.48)<1e-9,'rail overclock raises damage');
ok(WEAP.rail.evo==='Gauss Cannon'&&WEAP.blade.name==='Orbit Blades','renamed equipment');
ok(WEAP.pulse.link==='cap'&&ITEMS.cap.link==='pulse'&&WEAP.rail.link==='amp'&&ITEMS.amp.link==='rail','reciprocal links');
ok(weaponInfo('pulse',5,false).includes('3 sequential shots'),'burst description');
ok(weaponInfo('pulse',5,true).includes('continuous automatic fire'),'stream description');
let indices=[...Object.keys(WEAP).flatMap(k=>[equipmentIndex('weapon',k),equipmentIndex('evolution',k)]),...Object.keys(ITEMS).map(k=>equipmentIndex('item',k))];
ok(indices.length===39&&new Set(indices).size===39&&Math.min(...indices)===0&&Math.max(...indices)===38,'unique atlas cells');
ok(cityImageReady(equipmentImage)&&cityImageReady(deployImage),'art loaded');
let art=document.createElement('canvas');art.width=896;art.height=400;let ac=art.getContext('2d');ac.drawImage(equipmentImage,0,0);
for(let i of indices){let d=ac.getImageData(i%8*112,Math.floor(i/8)*80,112,80).data;let count=0;for(let j=3;j<d.length;j+=4)if(d[j]>128)count++;ok(count>100&&count<112*80*.85,'nonempty transparent icon '+i)}
let ch=cityChunk(0,0).getContext('2d'),u=CITY.half+23,mark=(x,y)=>{let a=ch.getImageData(x,y,1,1).data;return a[0]===119&&a[1]===124&&a[2]===138};
for(let dir of [1,-1]){let edge=dir===1?56:375;
ok(mark(edge,u-4)&&mark(edge,u+4)&&mark(edge+dir*7,u)&&!mark(edge-dir*7,u),'vertical parking T faces sidewalk');
ok(mark(u-4,edge)&&mark(u+4,edge)&&mark(u,edge+dir*7)&&!mark(u,edge-dir*7),'horizontal parking T faces sidewalk');}
start();cityReset(5522);g.player.inv=1e9;g.need=1e9;g.spawn=1e9;g.weapons=Object.fromEntries(Object.keys(WEAP).map(k=>[k,{l:5,e:true,cd:0}]));g.items=Object.fromEntries(Object.keys(ITEMS).map(k=>[k,3]));
for(let i=0;i<100;i++)spawn(['punk','gunner','brute','drone','hunter'][i%5]);
for(let i=0;i<360;i++){step(1/60);if(i%12===0)render(g.t)}
W=canvas.width=360;H=canvas.height=640;render(g.t);ok(g.t>5.9,'all evolved weapons/atlas render in both orientations');
console.log('PASS',checks,'weapon/art/parking checks');
}`);},300);
