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
sound=false;let checks=0;function ok(v,m){assert(v,m);checks++}
start();cityReset(5522);
const keys=['pulse','rail','smart','shotgun','ricochet','drone'];
const counts={pulse:[3,1],rail:[1,3],smart:[3,5],shotgun:[7,11],ricochet:[1,1],drone:[2,4]};
// Rank 5's initial trigger fires one pistol round; follow-up count tested separately.
for(let id of keys)for(let e of [false,true]){
 g.weapons={[id]:{l:5,e,cd:0}};g.items={};g.enemies=[];g.shots=[];spawn('punk',{x:65,y:0});
 fire(1/60);
 const expected=id==='pulse'?1:counts[id][+e];
 ok(g.shots.length===expected,id+' projectile count');
 ok(g.shots.every(s=>s.visualKind===id&&s.visualEvolved===e&&projectileVisualKey(s)===id+(e?'E':'')),id+' launch art');
 let d=g.shots[0].d;
 g.weapons[id].e=!e;
 ok(g.shots[0].visualEvolved===e&&g.shots[0].d===d,'visual state frozen at launch');
}
ok(PULSE_STREAM_INTERVAL===.060,'approved initial stream interval');
ok(Math.abs(bladeArtAngle(0,false)-Math.PI*1.5)<1e-9&&Math.abs(bladeArtAngle(0,true)-Math.PI*.5)<1e-9,'base blades reverse, evolved unchanged');
ok(BOLT_RADIUS===3&&BOLT_INTEGRITY.gunner===14&&BOLT_INTEGRITY.warden===42&&BOLT_INTEGRITY.overseer===120,'hostile collision and hitpoints unchanged');
projectileAtlas=buildProjectileAtlas();const atlas=projectileAtlas,ac=atlas.getContext('2d');
ok(atlas.width===960&&atlas.height===600,'bounded atlas size');
for(let row=0;row<VFX_PROJECTILES.length;row++)for(let dir=0;dir<VFX_DIRS;dir++){
 const d=ac.getImageData(dir*40,row*40,40,40).data;let count=0,red=0,cold=0;
 for(let i=0;i<d.length;i+=4){if(d[i+3]>100){count++;if(d[i]>180&&d[i]>d[i+1]*1.35)red++;if(d[i+2]>170&&d[i+1]>d[i]*1.25)cold++}}
 ok(count>6&&count<350,'nonempty compact frame '+VFX_PROJECTILES[row]+' '+dir);
 if(row>=12)ok(red>0,'hostile red core');
}
for(let i=0;i<100;i++)drawProjectileArt('pulseE',100,100,i*.2);ok(projectileAtlas===atlas,'cached atlas reused');
g.weapons={pulse:{l:5,e:true,cd:0},rail:{l:5,e:false,cd:0},blade:{l:3,e:false,cd:0},emp:{l:5,e:true,cd:0},katana:{l:5,e:true,cd:0},gravity:{l:5,e:true,cd:0}};
g.items={cap:3,amp:3,servo:2,shell:3,muscle:3,mass:3};refreshHUD();
let html=loadoutMarkup(),slots=html.match(/<span class="slot[^"]*"/g);
ok(slots.length===12,'fixed 12-slot HUD');ok(slots.slice(0,6).every(s=>!s.includes('implant'))&&slots.slice(6).every(s=>s.includes('implant')),'weapons always first row');
ok(html.includes('Overclocked (effective rank 4)')&&html.includes('<b>★</b>')&&!html.includes('4★'),'star badge only, rank preserved in title');
g.weapons={pulse:{l:1,e:false,cd:0}};g.items={};ok((loadoutMarkup().match(/slot empty/g)||[]).length===11,'fixed empty placeholders');
// Prepare a visual inspection fixture in an unobstructed intersection.
// Keep this only in tests; never modify the shipped game or saved profile.
start();cityReset(5522);g.t=12;g.player.inv=1e6;g.need=1e9;g.spawn=1e9;g.weapons={blade:{l:5,e:false,cd:0},emp:{l:5,e:true,cd:0},drone:{l:5,e:true,cd:0}};g.items={};
for(let i=0;i<30;i++){const a=i*TAU/30;spawn(i%5===0?'gunner':'punk',{x:Math.cos(a)*75,y:Math.sin(a)*75});g.enemies.at(-1).speed=0}
g.enemies[7].infect=g.t+5;g.enemies[7].virusVisualEvolved=true;g.enemies[7].virus=0;
for(let i=0;i<25;i++){let a=i*TAU/25;enemyBolt({x:Math.cos(a)*85,y:Math.sin(a)*85,type:i%3?'gunner':'warden'},a+Math.PI)}
for(let k=0;k<6;k++){let id=keys[k],a=k*TAU/6;g.weapons[id]={l:5,e:true,cd:0};g.firingWeapon=id;for(let j=0;j<4;j++)shot(Math.cos(a)*(18+j*13),Math.sin(a)*(18+j*13),a,30,300,1,3,C.cyan,2,id==='smart'?{home:true}:id==='ricochet'?{bounce:3}:{})}
g.slashes.push({a:0,arc:1.1,r:62,c:C.pink,until:g.t+.2,started:g.t,visualEvolved:false});
g.hazards.push({kind:'well',x:90,y:0,r:55,life:2,max:3,tick:0,pull:0,visualEvolved:true},{kind:'beam',x:0,y:0,a:-1.6,drawA:-1.6,r:145,life:.5,max:.85,sweep:2.3,tick:0,visualEvolved:true});
effect({kind:'empPulse',x:0,y:0,r:61,life:.12,max:.15,c:C.cyan,visualEvolved:true});effect({kind:'arc',x:-10,y:20,x2:-70,y2:0,life:.15,max:.17,c:'#bd8cff'});effect({kind:'intercept',x:-30,y:-30,r:12,life:.15,max:.24,c:INTERCEPT_COLOR,broken:true});
const r=JSON.stringify([g.player,g.enemies,g.shots.map(({seen,...s})=>s),g.hazards,g.fx,g.bolts.map(({bladeContacts,...s})=>s)]);
render(g.t);
W=canvas.width=360;H=canvas.height=640;render(g.t);
ok(JSON.stringify([g.player,g.enemies,g.shots.map(({seen,...s})=>s),g.hazards,g.fx,g.bolts.map(({bladeContacts,...s})=>s)])===r,'render does not mutate gameplay state');
ok(ctx.globalAlpha===1,'render restores alpha');
start();cityReset(5522);g.player.inv=1e9;g.spawn=1e9;g.need=1e9;g.weapons=Object.fromEntries(['pulse','rail','smart','shotgun','emp','blade'].map(k=>[k,{l:5,e:true,cd:0}]));g.items=Object.fromEntries(['cap','amp','optic','chamber','shell','servo'].map(k=>[k,3]));
for(let i=0;i<420;i++)spawn(['gunner','punk','brute','drone','hunter'][i%5]);
for(let i=0;i<150;i++){const a=i*TAU/150;enemyBolt({x:Math.cos(a)*90,y:Math.sin(a)*90,type:i%5?'gunner':'overseer'},a+Math.PI)}
let startTime=performance.now();for(let i=0;i<120;i++){step(1/60);if(i%6===0)render(g.t)}
console.log('420-enemy + 150-shot, six-weapon stress replay: ms',Math.round(performance.now()-startTime),'final hostile shots',g.bolts.length);
ok(g.fx.length<=600,'effect count bounded');ok(projectileAtlas===atlas,'cache not recreated during combat');
ok(g.player.hp>0&&g.t>=1.99,'stress replay completed');
console.log('PASS',checks,'effects checks');
}`);},300);
