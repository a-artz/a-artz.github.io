const fs=require('fs'),vm=require('vm'),assert=require('assert'),{createCanvas,Image}=require('@napi-rs/canvas');
const canvas=createCanvas(640,360),element=()=>({style:{},classList:{add(){},remove(){},toggle(){}},append(){},appendChild(){},replaceChildren(){},addEventListener(){},querySelector(){return element()},getBoundingClientRect(){return {left:0,top:0,width:640,height:360}},setPointerCapture(){},releasePointerCapture(){},setAttribute(){}});
const elements={game:canvas};Object.assign(canvas,{addEventListener(){},getBoundingClientRect(){return {width:640,height:360,left:0,top:0}}});
const doc={getElementById(id){return elements[id]??=element()},createElement(tag){return tag==='canvas'?createCanvas(1,1):element()},addEventListener(){},documentElement:element()};
const data={ 'neon-afterlife-browser-v03':JSON.stringify({credits:125,best:100,clears:1,up:{}})};
function Img(){let a=new Image();const proto=Object.getOwnPropertyDescriptor(Image.prototype,'src');Object.defineProperty(a,'src',{set(s){proto.set.call(a,s.startsWith('data:')?Buffer.from(s.split(',')[1],'base64'):fs.readFileSync(s))},get(){return proto.get.call(a)}});return a}
const sandbox=vm.createContext({console,document:doc,window:{addEventListener(){}},localStorage:{getItem:k=>data[k],setItem:(k,v)=>data[k]=v},performance,matchMedia:()=>({matches:false}),ResizeObserver:class{observe(){}},requestAnimationFrame(){},setTimeout(){},clearTimeout(){},Image:Img,assert,fs,canvas});
sandbox.processPreview=process.env.NEON_PREVIEW==="1";
const script=fs.readFileSync('neon-afterlife.html','utf8').match(/<script>([\s\S]*?)<\/script>/)[1];
function run(s){return vm.runInContext(s,sandbox)}
run(script);
setTimeout(()=>{run(`{
 sound=false;let checks=0;function ok(v,m){assert(v,m);checks++}
 function fullBuild(){start();cityReset(5522);g.weapons=Object.fromEntries(['pulse','rail','katana','emp','gravity','blade'].map(k=>[k,{l:5,e:true,cd:0}]));g.items=Object.fromEntries(Object.keys(g.weapons).map(k=>[WEAP[k].link,3]));g.spawn=1e9;g.enemies=[];}
 fullBuild();g.player.hp=10;g.xp=g.need+4;let credit=g.credits,prev=g.level,need=g.need;levelUp();
 ok(state==='run'&&g.level===prev+1&&g.xp===4,'automatic award no pause and surplus');
 ok(g.player.hp===Math.min(g.player.max,45)&&g.credits===credit+8,'existing award exactly once');
 ok(options.length===0&&selectionPress===null,'no stale selection');
 fullBuild();g.player.hp=1;g.xp=1000;let xp=g.xp,lv=g.level,n=g.need,earned=0;while(xp>=n){xp-=n;lv++;earned+=8;n=Math.floor(10+(lv-1)*5+Math.pow(lv-1,1.35)*1.5);}
 levelUp();ok(g.level===lv&&g.need===n&&g.xp===xp&&g.credits===earned,'consecutive automatic levels preserve XP and credits');
 ok(g.player.hp===g.player.max&&state==='run','healing caps and continuous play');
 fullBuild();g.weapons.pulse.e=false;g.xp=200;levelUp();ok(state==='level'&&options.some(o=>o.kind==='evolution'&&o.id==='pulse'),'pending evolution prevents automatic fallback');
 ok(g.credits===0,'no automatic credits when real options remain');
 let serial=offerSerial;choose(options.findIndex(o=>o.kind==='evolution'),serial);
 ok(g.weapons.pulse.e&&g.credits>0&&state==='run'&&g.xp<g.need,'choosing final evolution triggers remaining automatic levels');
 let bank=g.credits;choose(0,serial);ok(g.credits===bank,'stale card ignored');
 fullBuild();g.items.cap=2;g.weapons.pulse.e=false;g.xp=g.need;levelUp();
 ok(state==='level'&&options.some(o=>o.kind==='item'&&o.id==='cap'),'rank upgrade prevents automatic fallback');
 fullBuild();g.weapons.pulse.e=false;delete g.items.cap;g.items.logic=3;g.xp=g.need;levelUp();
 ok(state==='run'&&g.credits===8,'maxed but incompatible pairs use fallback only when no choices remain');
 fullBuild();delete g.weapons.blade;g.xp=g.need;levelUp();ok(state==='level'&&options.some(o=>o.kind==='weapon'),'empty slots remain manual');
 fullBuild();let p=g.player;g.t=5;p.hp=p.max;p.inv=0;hurt(12);
 ok(p.hp===p.max-12*(1-.07*rank('mass'))&&p.shieldHitUntil===g.t+CHARACTER.hitImmunity,'hurt mechanics unchanged, shield timestamp');
 ok(playerShieldAlpha(p,g.t,false)>.9&&playerShieldAlpha(p,g.t+CHARACTER.hitImmunity+.001,false)===0,'outline fades');
 let prevHit=p.shieldHitUntil,prevHP=p.hp;hurt(12);ok(p.hp===prevHP&&p.shieldHitUntil===prevHit,'immunity does not retrigger outline');
 p.inv=0;p.shieldHitUntil=0;g.buffs.barrier=g.t+4;hurt(12);ok(p.hp===prevHP&&p.shieldHitUntil===0,'barrier blocks as before');ok(playerShieldAlpha(p,g.t,true)>.5,'cyan barrier outline persists');
 g.buffs={};p.inv=0;dash();ok(playerShieldAlpha(p,g.t,false)===0,'dash immunity does not falsely trigger damage outline');
 // Art and caches.
 ok(cityImageReady(supplyImage)&&supplyImage.naturalWidth===96&&supplyImage.naturalHeight===64,'supply sprite atlas loads');
 ok(new Set(SUPPLY_KEYS.map(k=>SUPPLY[k].color)).size===6,'six independent colors');
 let a=document.createElement('canvas');a.width=96;a.height=64;const ac=a.getContext('2d');ac.drawImage(supplyImage,0,0);
 for(let i=0;i<6;i++){
  const k=SUPPLY_KEYS[i],d=ac.getImageData(i%3*32,Math.floor(i/3)*32,32,32).data;
  let pixels=0,transparent=0;for(let j=3;j<d.length;j+=4){if(d[j]>180)pixels++;if(!d[j])transparent++}
  ok(pixels>220&&transparent>180,'compact transparent pickup '+k);
  let c=supplyGlow(k);ok(c.width===60&&c.height===44&&supplyGlow(k)===c,'cached glow '+k);
 }
 ok(supplyGlows.size===6,'six glows only');
 for(let i=0;i<140;i++){let alpha=empFieldAlpha(i/60);ok(alpha>=.87&&alpha<=1.00001,'slow steady EMP alpha');if(i)ok(Math.abs(alpha-empFieldAlpha((i-1)/60))<.003,'no EMP intensity jumps');}
 for(let e of [false,true]){
  const a=buildEmpField(e),c=a.getContext('2d');let center=c.getImageData(96,96,1,1).data[3];
  ok(center>=74&&center<=129,'translucent filled EMP center');ok(c.getImageData(0,0,1,1).data[3]===0,'transparent EMP outside');
  paintEmpField(100,100,50,e,5);let x=empArt[+e];paintEmpField(100,100,75,e,5.1);ok(x===empArt[+e]&&ctx.globalAlpha===1,'reuses EMP art and restores alpha');
  const f={x:0,r:70,life:1,max:2,visualEvolved:e};paintWell(100,100,f,5);let w=wellArt[+e];paintWell(100,100,f,5.1);ok(w===wellArt[+e]&&w.width===256&&ctx.globalAlpha===1,'cached vortex and alpha restored');
  let d=w.getContext('2d').getImageData(0,0,256,256).data,n=0;for(let j=0;j<d.length;j+=4)if(d[j+3]>130&&d[j+2]>170)n++;
  ok(n>300,'bright layered vortex trails');
 }
 ok(playerAtlasReady||cityImageReady(playerAtlas),'player image decoded');
 // The test image adapter may not dispatch onload like a browser. Same production
 // image is decoded and can be checked directly in this headless fixture.
 if(cityImageReady(playerAtlas))playerAtlasReady=true;
 for(let row=0;row<8;row++)for(let col=0;col<6;col++){
  let m=shieldMask(row,col);ok(m===shieldMask(row,col)&&m.width===62,'cached exact sprite pose outline');
  let d=m.getContext('2d').getImageData(0,0,62,62).data,n=0;for(let j=0;j<d.length;j+=4)if(d[j+3]>150&&d[j+2]>200&&d[j+1]>200)n++;
  ok(n>50,'cyan outline for pose '+row+','+col);
 }
 ok(shieldMasks.size===48,'shield cache bounded to directional frames');
 // Simultaneous visual fixture, inspect actual artwork at game scale.
 start();cityReset(5522);g.t=12;g.weapons={emp:{l:5,e:true,cd:1},katana:{l:5,e:false,cd:1}};g.player.shieldHitUntil=12+CHARACTER.hitImmunity;g.caches=SUPPLY_KEYS.map((kind,i)=>({kind,x:(i-2.5)*40,y:108,used:false}));
 g.hazards=[{kind:'well',x:-140,y:0,r:65,life:1,max:2.1,visualEvolved:false},{kind:'well',x:150,y:0,r:100,life:2,max:3.5,visualEvolved:true}];
 g.slashes=[{a:-Math.PI/2,r:70,arc:1.5,until:g.t+.13,started:g.t-.09,c:C.pink,visualEvolved:false}];
 let snap=JSON.stringify([g.player,g.caches,g.hazards,g.slashes,g.weapons,g.items]);render(g.t);
 ok(snap===JSON.stringify([g.player,g.caches,g.hazards,g.slashes,g.weapons,g.items]),'read-only render');
 if(processPreview)fs.writeFileSync('/tmp/na047-preview.png',canvas.toBuffer('image/png'));
 W=canvas.width=360;H=canvas.height=640;render(g.t);ok(ctx.globalAlpha===1,'portrait render restores alpha');
 // Pickup behavior still triggers existing rewards and removes used case.
 for(let k of SUPPLY_KEYS){fullBuild();g.t=5;g.player.hp=20;g.cacheCells=new Set();g.caches=[{kind:k,x:0,y:0,used:false}];field(1/60);ok(g.caches[0].used,'collected '+k);
  if(k==='repair')ok(g.player.hp===Math.min(g.player.max,58)&&g.credits===3,'repair unchanged');
  if(k==='salvage')ok(g.credits===16,'salvage unchanged');
  if(k==='magnet')ok(g.magnetUntil===g.t+TUNING.magnetDuration,'magnet unchanged');
  if(['surge','overclock','barrier'].includes(k))ok(g.buffs[k]===g.t+(k==='barrier'?4:TUNING.boostDuration),'buff duration unchanged '+k);
 }
 console.log('PASS',checks,'field supply, shield, EMP, vortex, progression checks');
}`);},300);
