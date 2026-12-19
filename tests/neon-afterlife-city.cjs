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
setTimeout(()=>{
run(`{ 
sound=false;start();cityReset(5522);assert.equal(profile.credits,125);assert.equal(CHARACTER.dashSpeed,500);
render(0);
let checks=0;function ok(v,label){assert(v,label);checks++}
let seedLayout=JSON.stringify(cityBlock(-3,9));cityReset(5522);ok(JSON.stringify(cityBlock(-3,9))===seedLayout,'deterministic');
ok(!cityBlocked(0,0,6),'safe start');ok(!cityBlocked(432,432,24),'clear intersection');
let a=cityBlock(0,0).items[0],yy=a.y+a.h/2;
let ob={x:a.x-20,y:yy};cityMove(ob,200,0,6);ok(ob.x<=a.x-5.999,'no tunneling');ok(!cityBlocked(ob.x,ob.y,6),'outside wall');cityMove(ob,0,50,6);ok(ob.y===yy+50,'wall slide');
let dashTest={x:0,y:0};cityMove(dashTest,90,0,6);ok(dashTest.x===90,'90 unit free dash');
for(let i=0;i<250;i++){let p={x:i*19-2400,y:i*13-1500};let q=citySpawnPoint(p,i*1.9, i%2?7:24);ok(!cityBlocked(q.x,q.y,i%2?7:24),'safe spawn '+i)}
let p2=cityNearestClear(a.x+a.w/2,a.y+a.h/2,13);ok(!cityBlocked(p2.x,p2.y,13),'safe supplies');
for(let r of [7,11,20,24]){let e={x:a.x-r-20,y:yy},p={x:a.x+a.w+r+20,y:yy};p=cityNearestClear(p.x,p.y,r);let blocked=0;
for(let t=0;t<20;t+=1/60){let [vx,vy]=cityDirection(e,p,r,t);cityMove(e,vx*65/60,vy*65/60,r);if(cityBlocked(e.x,e.y,r))blocked++;if(dist(e,p)<10)break}
console.log('path radius',r,'remaining',dist(e,p));ok(blocked===0,'path collision '+r);ok(dist(e,p)<12,'route around building '+r)}
g.player.x=a.x-20;g.player.y=yy;g.enemies=[];spawn('punk',{x:a.x+a.w+20,y:yy});ok(!closest(g.player.x,g.player.y,999),'LOS blocked');
let e=g.enemies[0];g.shots=[];g.weapons={};g.spawn=1e9;g.need=1e9;g.player.inv=1e9;e.speed=0;let hp=e.hp;g.shots.push({x:g.player.x,y:yy,vx:10000,vy:0,d:1000,life:2,pen:5,size:2,seen:new Set(),retention:1});step(.05);ok(e.hp===hp&&g.shots.length===0,'player bullet hits wall first');
g.bolts=[];g.player.inv=0;let ph=g.player.hp;enemyBolt(e,Math.PI,10000);resolveEnemyBolts(.05,{x:g.player.x,y:g.player.y});ok(g.bolts.length===0&&g.player.hp===ph,'hostile bolt hits wall first');
g.drops=[{x:e.x,y:e.y,kind:'xp',v:2,r:2,magnetic:true}];g.player.inv=1e9;for(let i=0;i<120;i++)step(1/60);ok(g.drops.length===0&&g.xp>=2,'magnet recovers XP through buildings');
start();cityReset(5522);g.player.inv=1e9;g.need=1e9;g.spawn=1e9;for(let i=0;i<70;i++)spawn(['punk','gunner','brute','drone','hunter'][i%5]);for(let i=0;i<600;i++){step(1/60);if(i%20===0)for(let e of g.enemies)ok(!cityBlocked(e.x,e.y,e.r),'enemy outside building')}
render(g.t);ok(Object.values(cityArt).every(cityImageReady),'all city images loaded');
console.log('landscape render',W,H,'checks',checks);
W=canvas.width=360;H=canvas.height=640;ctx.imageSmoothingEnabled=false;render(g.t);
g.player.inv=1e9;g.spawn=1e9;g.need=1e9;g.t=299.99;step(1/60);ok(g.midSpawned&&g.enemies.some(e=>e.type==='warden'),'warden timing');g.t=599.99;step(1/60);ok(g.bossSpawned&&g.enemies.some(e=>e.type==='overseer'),'overseer timing');
start();cityReset(5522);g.player.inv=1e9;g.spawn=1e9;g.need=1e9;
for(let i=0;i<420;i++)spawn(['punk','gunner','brute','drone','hunter'][i%5]);
let t0=performance.now();for(let i=0;i<180;i++){step(1/60);if(i%3===0)render(g.t)}console.log('stress 420 enemies: 180 ticks, 60 frames, ms',Math.round(performance.now()-t0),'remaining',g.enemies.length);
ok(cityChunks.size<=CITY.chunkLimit&&cityBlocks.size<=CITY.blockLimit,'cache bounds');
console.log('PASS',checks,'checks');
}`);
},300);
