/* Radial Tool Menu: a pie menu that opens around the pointer on a design canvas. */
INTRX.register({
 id:"radial-menu",
 title:"Radial Menu",
 cat:"Layout & UI",
 rootClass:"d-radial-demo",
 tags:["radial","pie menu","marking menu","design tool","canvas","press and hold"],
 libs:[],
 desc:"A pie menu for a design canvas. Press anywhere and the eight tools open in a ring around the pointer; drag toward a sector to light it and release to switch tool, or click without moving to keep the ring open. The hub names the tool under the pointer with its shortcut, and the keyboard rotates through the same ring.",
 seen:"Pattern family: marking menus in Maya and Blender, radial tool wheels in Procreate and game UIs",
 hint:"Press · press anywhere on the canvas and drag toward a tool; Space opens the ring, arrows rotate it",
 html:`<div class="d-radial-demo" data-open="false">
 <div class="d-radial-demo-canvas" tabindex="0" role="application" aria-roledescription="design canvas" aria-label="Canvas. Press and drag to open the tool menu, or press Space. Tool shortcuts V F R O P T C H.">
  <div class="d-radial-demo-board" aria-hidden="true">
   <span class="d-radial-demo-framelabel">Hero / Desktop</span>
   <div class="d-radial-demo-frame">
    <div class="d-radial-demo-nav"><b class="d-radial-demo-logo"><svg viewBox="0 0 16 16"><path d="M8 2l5.5 11h-11z"/></svg>Atlas</b><span>Product</span><span>Pricing</span><span>Docs</span></div>
    <div class="d-radial-demo-copy">
     <span class="d-radial-demo-eyebrow">New · Tokens 2.0</span>
     <span class="d-radial-demo-headline">Ship design systems faster<i class="d-radial-demo-handle d-radial-demo-handle--tl"></i><i class="d-radial-demo-handle d-radial-demo-handle--tr"></i><i class="d-radial-demo-handle d-radial-demo-handle--bl"></i><i class="d-radial-demo-handle d-radial-demo-handle--br"></i><span class="d-radial-demo-size">284 × 30</span></span>
     <span class="d-radial-demo-sub">Tokens, components and docs in one place.</span>
     <span class="d-radial-demo-cta">Start free trial</span>
    </div>
   </div>
   <div class="d-radial-demo-peer"><svg viewBox="0 0 16 16"><path d="M3 2l9.5 5.2-4.1 1.1-1.9 4.2z"/></svg><span>Iris Chen</span></div>
  </div>
  <div class="d-radial-demo-tool" aria-hidden="true"><span class="d-radial-demo-toolicon"></span><span class="d-radial-demo-toolname">Move</span><kbd class="d-radial-demo-toolkey">V</kbd></div>
  <span class="d-radial-demo-zoom" aria-hidden="true">100%</span>
  <p class="d-radial-demo-hint" aria-hidden="true">Press and drag anywhere · <kbd>Space</kbd> opens tools</p>
 </div>
 <div class="d-radial-demo-pie" role="menu" aria-label="Tools" aria-orientation="horizontal"></div>
 <span class="d-radial-demo-status" role="status"></span>
</div>`,
 css:`.d-radial-demo{--fs:var(--fit-scale,1);--ink:#f2f2f2;--ink-2:#b4b4b4;--ink-3:#8c8c8c;--edge:rgba(255,255,255,.09);--accent:#fa7319;--accent-ink:#ffa466;--pie:#1b1b1b;--hub:#222;position:relative;width:100%;height:100%;color:var(--ink);font-family:Geist,system-ui,sans-serif;-webkit-font-smoothing:antialiased;font-variant-numeric:tabular-nums;user-select:none;-webkit-user-select:none}
.d-radial-demo *{box-sizing:border-box}
.d-radial-demo :where(p){margin:0}
.d-radial-demo :where(svg){display:block;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
.d-radial-demo kbd{display:inline-grid;place-items:center;min-width:18px;height:18px;padding:0 4px;border-radius:5px;font:500 11px/1 'Geist Mono',ui-monospace,monospace;color:var(--ink-2);background:rgba(255,255,255,.06);box-shadow:inset 0 0 0 1px var(--edge),inset 0 -1px 0 rgba(255,255,255,.04)}
.d-radial-demo-canvas{position:absolute;inset:0;overflow:hidden;border-radius:16px;background-color:#121212;background-image:radial-gradient(circle,rgba(255,255,255,.085) 1px,transparent 1.4px);background-size:18px 18px;background-position:9px 9px;box-shadow:inset 0 0 0 1px var(--edge),inset 0 1px 0 rgba(255,255,255,.04);cursor:var(--cursor,default);touch-action:none;outline:none}
.d-radial-demo-canvas:focus-visible{outline:none;box-shadow:inset 0 0 0 2px var(--focus-ring,#ff8a3d)}
.d-radial-demo-board{position:absolute;left:0;top:0;width:680px;height:440px;pointer-events:none}
.d-radial-demo-framelabel{position:absolute;left:72px;top:74px;font-size:11px;line-height:14px;font-weight:500;color:var(--ink-3)}
.d-radial-demo-frame{position:absolute;left:72px;top:92px;width:372px;height:226px;border-radius:4px;background:#0b0b0b;box-shadow:0 0 0 1px rgba(255,255,255,.07),0 20px 40px -20px rgba(0,0,0,.8);overflow:hidden}
.d-radial-demo-nav{display:flex;align-items:center;gap:14px;height:38px;padding:0 18px;border-bottom:1px solid rgba(255,255,255,.06);font-size:11px;line-height:14px;color:var(--ink-3)}
.d-radial-demo-logo{display:flex;align-items:center;gap:6px;margin-right:auto;font-size:12px;font-weight:600;color:var(--ink)}
.d-radial-demo-logo svg{width:13px;height:13px;fill:var(--accent);stroke:none}
.d-radial-demo-copy{display:flex;flex-direction:column;align-items:flex-start;padding:24px 18px 0}
.d-radial-demo-eyebrow{height:20px;padding:0 8px;border-radius:999px;font-size:11px;line-height:20px;color:var(--accent-ink);background:rgba(250,115,25,.12)}
.d-radial-demo-headline{position:relative;margin-top:12px;font-size:24px;line-height:30px;font-weight:600;letter-spacing:-.025em;white-space:nowrap;outline:1px solid var(--accent);outline-offset:3px}
.d-radial-demo-handle{position:absolute;width:7px;height:7px;background:#fff;box-shadow:0 0 0 1px var(--accent)}
.d-radial-demo-handle--tl{left:-6.5px;top:-6.5px}.d-radial-demo-handle--tr{right:-6.5px;top:-6.5px}.d-radial-demo-handle--bl{left:-6.5px;bottom:-6.5px}.d-radial-demo-handle--br{right:-6.5px;bottom:-6.5px}
.d-radial-demo-size{position:absolute;left:50%;top:calc(100% + 9px);transform:translateX(-50%);padding:0 6px;border-radius:4px;font-size:11px;line-height:17px;font-weight:500;letter-spacing:0;color:#1a0d03;background:var(--accent)}
.d-radial-demo-sub{margin-top:30px;font-size:12px;line-height:17px;color:var(--ink-3)}
.d-radial-demo-cta{margin-top:14px;height:28px;padding:0 12px;border-radius:8px;font-size:12px;line-height:28px;font-weight:500;color:#1a0d03;background:var(--accent)}
.d-radial-demo-peer{position:absolute;left:508px;top:262px;display:flex;align-items:flex-start;gap:2px;color:#9fb4c8}
.d-radial-demo-peer svg{width:16px;height:16px;fill:currentColor;stroke:#121212;stroke-width:1}
.d-radial-demo-peer span{margin-top:12px;padding:0 7px;border-radius:6px;font-size:11px;line-height:18px;font-weight:500;color:#0d141b;background:currentColor}
.d-radial-demo-peer span{color:#0d141b;background:#9fb4c8}
.d-radial-demo-tool{position:absolute;left:14px;top:14px;display:flex;align-items:center;gap:8px;height:34px;padding:0 6px 0 10px;border-radius:11px;background:#1c1c1c;box-shadow:inset 0 0 0 1px var(--edge),inset 0 1px 0 rgba(255,255,255,.05),0 1px 2px rgba(0,0,0,.4),0 8px 20px -8px rgba(0,0,0,.6);font-size:13px;line-height:16px;font-weight:500}
.d-radial-demo-toolicon{display:grid;width:16px;height:16px;color:var(--accent-ink)}
.d-radial-demo-toolicon svg{grid-area:1/1;width:16px;height:16px}
.d-radial-demo-zoom{position:absolute;right:14px;bottom:14px;height:26px;padding:0 9px;border-radius:8px;font-size:11px;line-height:26px;color:var(--ink-3);background:#1c1c1c;box-shadow:inset 0 0 0 1px var(--edge)}
.d-radial-demo-hint{position:absolute;left:0;right:0;bottom:18px;text-align:center;font-size:12px;line-height:18px;color:var(--ink-3);transition:opacity var(--dur-quick,150ms) var(--ease-out,cubic-bezier(.22,1,.36,1))}
.d-radial-demo[data-open="true"] .d-radial-demo-hint{opacity:0}
.d-radial-demo-pie{position:absolute;left:0;top:0;width:calc(var(--r) * 2px);height:calc(var(--r) * 2px);margin:calc(var(--r) * -1px) 0 0 calc(var(--r) * -1px);border-radius:50%;box-shadow:0 1px 2px rgba(0,0,0,.5),0 24px 48px -16px rgba(0,0,0,.75);opacity:0;visibility:hidden;transform:scale(.92) rotate(-8deg);filter:blur(2px);transition:opacity var(--dur-quick,150ms) var(--ease-out,cubic-bezier(.22,1,.36,1)),transform var(--dur-quick,150ms) var(--ease-out,cubic-bezier(.22,1,.36,1)),filter var(--dur-quick,150ms) var(--ease-out,cubic-bezier(.22,1,.36,1)),visibility 0s var(--dur-quick,150ms)}
.d-radial-demo[data-open="true"] .d-radial-demo-pie{opacity:1;visibility:visible;transform:none;filter:blur(0);transition:opacity var(--dur-fast,250ms) var(--ease-out,cubic-bezier(.22,1,.36,1)),transform var(--dur-fast,250ms) var(--ease-out,cubic-bezier(.22,1,.36,1)),filter var(--dur-fast,250ms) var(--ease-out,cubic-bezier(.22,1,.36,1))}
.d-radial-demo-ring{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.d-radial-demo-disc{fill:var(--pie);stroke:rgba(255,255,255,.1);stroke-width:1}
.d-radial-demo-sector{fill:transparent;stroke:none;transition:fill var(--dur-quick,150ms) var(--ease-out,cubic-bezier(.22,1,.36,1))}
.d-radial-demo-sector[data-active="true"]{fill:rgba(250,115,25,.17)}
.d-radial-demo-edge{fill:none;stroke:var(--accent);stroke-width:2;opacity:0;transition:opacity var(--dur-quick,150ms) var(--ease-out,cubic-bezier(.22,1,.36,1))}
.d-radial-demo-edge[data-active="true"]{opacity:1}
.d-radial-demo-spoke{stroke:rgba(255,255,255,.06);stroke-width:1}
.d-radial-demo-hubdisc{fill:var(--hub);stroke:rgba(255,255,255,.1);stroke-width:1}
.d-radial-demo-notch{fill:var(--accent);stroke:none;opacity:0;transition:opacity var(--dur-quick,150ms) var(--ease-out,cubic-bezier(.22,1,.36,1))}
.d-radial-demo[data-active]:not([data-active="-1"]) .d-radial-demo-notch{opacity:1}
.d-radial-demo-notchwrap{transition:transform 160ms var(--ease-out,cubic-bezier(.22,1,.36,1))}
.d-radial-demo-item{position:absolute;left:calc(var(--r) * 1px + var(--x));top:calc(var(--r) * 1px + var(--y));display:grid;place-items:center;width:36px;height:36px;margin:-18px 0 0 -18px;padding:0;border:0;border-radius:50%;background:none;color:var(--ink-2);cursor:pointer;transition:color var(--dur-quick,150ms) var(--ease-out,cubic-bezier(.22,1,.36,1)),transform var(--dur-fast,250ms) var(--ease-pop,cubic-bezier(.34,1.36,.64,1))}
.d-radial-demo-item svg{width:18px;height:18px}
.d-radial-demo-item[data-active="true"]{color:var(--accent-ink);transform:scale(1.08)}
.d-radial-demo-item[aria-checked="true"]::after{content:'';position:absolute;left:50%;bottom:2px;width:4px;height:4px;margin-left:-2px;border-radius:50%;background:var(--accent)}
.d-radial-demo-item:focus-visible{outline:2px solid var(--focus-ring,#ff8a3d);outline-offset:0}
.d-radial-demo-hub{position:absolute;left:50%;top:50%;display:flex;flex-direction:column;align-items:center;gap:3px;width:calc(var(--ri) * 2px - 8px);transform:translate(-50%,-50%);pointer-events:none;text-align:center}
.d-radial-demo-hubname{max-width:100%;font-size:12px;line-height:15px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.d-radial-demo[data-initializing="true"] *{transition:none!important}
.d-radial-demo-status{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.d-radial-demo-swap{animation:d-radial-demo-in var(--dur-xslow,500ms) var(--ease-out,cubic-bezier(.22,1,.36,1)) both}
@keyframes d-radial-demo-in{from{opacity:0;transform:scale(.25);filter:blur(10px)}to{opacity:1;transform:none;filter:blur(0)}}
/* Thumbnail: the open pie over the selected headline. */
.d-radial-demo[data-mode="thumb"] .d-radial-demo-board{transform:translate(-40px,-112px)}
.d-radial-demo[data-mode="thumb"] :is(.d-radial-demo-hint,.d-radial-demo-zoom,.d-radial-demo-nav span,.d-radial-demo-peer){display:none}
.d-radial-demo[data-mode="thumb"] .d-radial-demo-tool{left:10px;top:auto;bottom:10px;height:30px;font-size:max(12px,calc(11px / var(--fs)))}
.d-radial-demo[data-mode="thumb"] .d-radial-demo-hubname{font-size:max(11px,calc(11px / var(--fs)))}
.d-radial-demo[data-mode="thumb"] .d-radial-demo-item svg{width:16px;height:16px}
.d-radial-demo[data-mode="thumb"] .d-radial-demo-item{width:30px;height:30px;margin:-15px 0 0 -15px}
[data-stage-theme="light"] .d-radial-demo{--ink:#171717;--ink-2:#4a4a4a;--ink-3:#6b6b6b;--edge:rgba(0,0,0,.1);--accent-ink:#b04a0b;--pie:#fff;--hub:#f4f4f4}
[data-stage-theme="light"] .d-radial-demo-canvas{background-color:#f4f4f4;background-image:radial-gradient(circle,rgba(0,0,0,.12) 1px,transparent 1.4px)}
[data-stage-theme="light"] :is(.d-radial-demo-tool,.d-radial-demo-zoom){background:#fff}
[data-stage-theme="light"] .d-radial-demo-frame{background:#fff;box-shadow:0 0 0 1px rgba(0,0,0,.08),0 20px 40px -24px rgba(0,0,0,.3)}
[data-stage-theme="light"] .d-radial-demo-nav{border-color:rgba(0,0,0,.07)}
[data-stage-theme="light"] :is(.d-radial-demo-disc,.d-radial-demo-hubdisc){stroke:rgba(0,0,0,.1)}
[data-stage-theme="light"] .d-radial-demo-spoke{stroke:rgba(0,0,0,.07)}
[data-stage-theme="light"] .d-radial-demo-pie{box-shadow:0 1px 2px rgba(0,0,0,.1),0 20px 40px -16px rgba(0,0,0,.3)}
[data-stage-theme="light"] .d-radial-demo kbd{background:rgba(0,0,0,.04)}
@media (prefers-reduced-motion:reduce){.d-radial-demo-pie,.d-radial-demo[data-open="true"] .d-radial-demo-pie{transform:none;filter:none;transition:opacity var(--dur-quick,150ms) var(--ease-in-out,ease-in-out),visibility 0s var(--dur-quick,150ms)}.d-radial-demo[data-open="true"] .d-radial-demo-pie{transition:opacity var(--dur-quick,150ms) var(--ease-in-out,ease-in-out)}.d-radial-demo-item,.d-radial-demo-notchwrap{transition:color var(--dur-quick,150ms) var(--ease-in-out,ease-in-out)}.d-radial-demo-item[data-active="true"]{transform:none}.d-radial-demo-swap{animation:d-radial-demo-fade var(--dur-quick,150ms) var(--ease-in-out,ease-in-out) both}@keyframes d-radial-demo-fade{from{opacity:0}}}`,
 js:`const C='d-radial-demo',q=s=>root.querySelector('.'+C+'-'+s);
const thumb=ctx.mode==='thumb',reduced=ctx.reducedMotion||matchMedia('(prefers-reduced-motion: reduce)').matches;
root.dataset.mode=ctx.mode;
const NS='http://www.w3.org/2000/svg';
const TOOLS=[
 {n:'Move',k:'V',cur:'default',d:'<path d="M3.5 2.5l10 5.3-4.3 1.2-1.9 4.5z"/>'},
 {n:'Frame',k:'F',cur:'crosshair',d:'<path d="M5.5 2v12M10.5 2v12M2 5.5h12M2 10.5h12"/>'},
 {n:'Rectangle',k:'R',cur:'crosshair',d:'<rect x="2.5" y="3.5" width="11" height="9" rx="1.2"/>'},
 {n:'Ellipse',k:'O',cur:'crosshair',d:'<ellipse cx="8" cy="8" rx="5.6" ry="5"/>'},
 {n:'Pen',k:'P',cur:'crosshair',d:'<path d="M8 1.8l4.2 5.4L8 14.2 3.8 7.2z"/><circle cx="8" cy="7.6" r="1.1"/><path d="M8 8.7v5.5"/>'},
 {n:'Text',k:'T',cur:'text',d:'<path d="M3 3.5h10M8 3.5v9.5M6.2 13h3.6"/>'},
 {n:'Comment',k:'C',cur:'crosshair',d:'<path d="M2.5 3.5h11v7.2H7.6L4.6 13v-2.3H2.5z"/>'},
 {n:'Hand',k:'H',cur:'grab',d:'<path d="M5.2 8.2V4.4a1 1 0 0 1 2 0v3.2V3.3a1 1 0 0 1 2 0v4.3V4.3a1 1 0 0 1 2 0v5.2c0 2.6-1.6 4.4-4 4.4-1.7 0-2.7-.8-3.6-2.2L2.4 9.4a1 1 0 0 1 1.6-1.2z"/>'}
];
const N=TOOLS.length,STEP=360/N,R=thumb?74:98,RI=thumb?27:36,RM=(R+RI)/2+1;
const canvas=q('canvas'),pie=q('pie'),status=q('status'),toolIcon=q('toolicon'),toolName=q('toolname'),toolKey=q('toolkey');
const abort=new AbortController(),on=(n,e,f,o)=>n.addEventListener(e,f,{...o,signal:abort.signal});
let open=false,active=-1,tool=0,center={x:0,y:0},drag=null,dead=false,timers=[],notchTurn=0,sticky=false;
const later=(f,ms)=>{const t=setTimeout(()=>{if(!dead)f();},ms);timers.push(t);return t;};
const rad=a=>(a-90)*Math.PI/180,pt=(r,a)=>(r*Math.cos(rad(a))).toFixed(2)+' '+(r*Math.sin(rad(a))).toFixed(2);
function sectorPath(i,r0,r1,gap){const a0=i*STEP-STEP/2+gap,a1=i*STEP+STEP/2-gap;return 'M'+pt(r1,a0)+'A'+r1+' '+r1+' 0 0 1 '+pt(r1,a1)+'L'+pt(r0,a1)+'A'+r0+' '+r0+' 0 0 0 '+pt(r0,a0)+'Z';}
function edgePath(i){const a0=i*STEP-STEP/2+1.2,a1=i*STEP+STEP/2-1.2,r=R-1.5;return 'M'+pt(r,a0)+'A'+r+' '+r+' 0 0 1 '+pt(r,a1);}
// Build the pie for this mode's radius.
pie.style.setProperty('--r',R);pie.style.setProperty('--ri',RI);pie.id=C+'-menu-'+Math.random().toString(36).slice(2,8);
const svg=document.createElementNS(NS,'svg');svg.setAttribute('class',C+'-ring');svg.setAttribute('viewBox',(-R)+' '+(-R)+' '+(2*R)+' '+(2*R));svg.setAttribute('aria-hidden','true');
let svgMarkup='<circle class="'+C+'-disc" r="'+(R-.5)+'"/>';
TOOLS.forEach((t,i)=>{svgMarkup+='<path class="'+C+'-sector" d="'+sectorPath(i,RI+2,R-1,.6)+'"/>';});
TOOLS.forEach((t,i)=>{const a=i*STEP+STEP/2;svgMarkup+='<line class="'+C+'-spoke" x1="'+pt(RI+6,a).split(' ')[0]+'" y1="'+pt(RI+6,a).split(' ')[1]+'" x2="'+pt(R-8,a).split(' ')[0]+'" y2="'+pt(R-8,a).split(' ')[1]+'"/>';});
TOOLS.forEach((t,i)=>{svgMarkup+='<path class="'+C+'-edge" d="'+edgePath(i)+'"/>';});
svgMarkup+='<circle class="'+C+'-hubdisc" r="'+(RI-1)+'"/><g class="'+C+'-notchwrap"><path class="'+C+'-notch" d="M-4 '+(-RI-1)+'L0 '+(-RI-6)+'L4 '+(-RI-1)+'Z"/></g>';
svg.innerHTML=svgMarkup;pie.append(svg);
const sectors=[...svg.querySelectorAll('.'+C+'-sector')],edges=[...svg.querySelectorAll('.'+C+'-edge')],notch=svg.querySelector('.'+C+'-notchwrap');
const items=TOOLS.map((t,i)=>{const b=document.createElement('button');b.type='button';b.className=C+'-item';b.setAttribute('role','menuitemradio');b.setAttribute('aria-label',t.n+' ('+t.k+')');b.tabIndex=-1;const a=rad(i*STEP);b.style.setProperty('--x',(Math.cos(a)*RM).toFixed(2)+'px');b.style.setProperty('--y',(Math.sin(a)*RM).toFixed(2)+'px');b.innerHTML='<svg viewBox="0 0 16 16" aria-hidden="true">'+t.d+'</svg>';pie.append(b);return b;});
const hub=document.createElement('div');hub.className=C+'-hub';hub.setAttribute('aria-hidden','true');hub.innerHTML='<span class="'+C+'-hubname"></span><kbd class="'+C+'-hubkey"></kbd>';pie.append(hub);
const hubName=hub.firstChild,hubKey=hub.lastChild;
function local(e){const r=root.getBoundingClientRect(),k=(r.width/(parseFloat(root.style.width)||root.offsetWidth))||1;return{x:(e.clientX-r.left)/k,y:(e.clientY-r.top)/k};}
function size(){return{w:parseFloat(root.style.width)||root.offsetWidth,h:parseFloat(root.style.height)||root.offsetHeight};}
function paint(){
 root.dataset.open=String(open);root.dataset.active=String(active);root.dataset.tool=TOOLS[tool].n;
 pie.setAttribute('aria-hidden',String(!open));pie.inert=!open;
 sectors.forEach((s,i)=>s.dataset.active=String(i===active));edges.forEach((s,i)=>s.dataset.active=String(i===active));
 items.forEach((b,i)=>{b.dataset.active=String(i===active);b.setAttribute('aria-checked',String(i===tool));b.tabIndex=open&&i===(active<0?tool:active)?0:-1;});
 const shown=active<0?tool:active;hubName.textContent=TOOLS[shown].n;hubKey.textContent=TOOLS[shown].k;
 if(active>=0){const target=active*STEP,cur=((notchTurn%360)+360)%360;let d=target-cur;if(d>180)d-=360;if(d<-180)d+=360;notchTurn+=d;notch.style.transform='rotate('+notchTurn+'deg)';}
}
function setTool(i,announce){
 if(i!==tool){tool=i;toolIcon.innerHTML='<svg class="'+C+'-swap" viewBox="0 0 16 16" aria-hidden="true">'+TOOLS[i].d+'</svg>';toolName.textContent=TOOLS[i].n;toolKey.textContent=TOOLS[i].k;canvas.style.setProperty('--cursor',TOOLS[i].cur);}
 if(announce){status.textContent=TOOLS[i].n+' tool selected';ctx.emit('select',{tool:TOOLS[i].n});}
}
function place(p){const s=size(),m=R+10;center={x:Math.max(m,Math.min(s.w-m,p.x)),y:Math.max(m,Math.min(s.h-m,p.y))};pie.style.left=center.x+'px';pie.style.top=center.y+'px';pie.style.transformOrigin='50% 50%';}
function show(p,source){place(p);open=true;active=source==='keyboard'?tool:-1;paint();status.textContent='Tool menu open';if(source==='keyboard')items[tool].focus({preventScroll:true});}
function hide(focusCanvas){if(!open)return;open=false;active=-1;drag=null;sticky=false;paint();if(focusCanvas)canvas.focus({preventScroll:true});}
function choose(i,source){setTool(i,true);hide(source!=='pointer'&&source!=='loop');if(source==='pointer'&&!thumb)canvas.focus({preventScroll:true});}
function aim(p){const dx=p.x-center.x,dy=p.y-center.y,dist=Math.hypot(dx,dy);if(dist<RI-4)return -1;const a=(Math.atan2(dy,dx)*180/Math.PI+90+360)%360;return Math.round(a/STEP)%N;}
toolIcon.innerHTML='<svg viewBox="0 0 16 16" aria-hidden="true">'+TOOLS[0].d+'</svg>';
// Press and drag: the pie opens around the pointer; releasing over a sector picks it, a click without travel keeps it open.
on(canvas,'pointerdown',e=>{
 if(e.button!==0||!e.isPrimary)return;const p=local(e);
 if(open){hide(false);return;}
 show(p,'pointer');drag={id:e.pointerId,x:p.x,y:p.y,moved:false};canvas.setPointerCapture(e.pointerId);
});
on(canvas,'pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;const p=local(e);if(Math.hypot(p.x-drag.x,p.y-drag.y)>RI-6)drag.moved=true;const a=aim(p);if(a!==active){active=a;paint();}});
on(canvas,'pointerup',e=>{if(!drag||e.pointerId!==drag.id)return;const moved=drag.moved;drag=null;if(canvas.hasPointerCapture(e.pointerId))canvas.releasePointerCapture(e.pointerId);if(moved&&active>=0)choose(active,'pointer');else if(moved)hide(false);else{sticky=true;active=-1;paint();status.textContent='Tool menu open. Choose a tool or press Escape';}});
on(canvas,'pointercancel',()=>{drag=null;hide(false);});
on(canvas,'contextmenu',e=>{e.preventDefault();if(!open)show(local(e),'pointer');sticky=true;});
on(pie,'pointermove',e=>{if(drag||!open||e.pointerType==='touch')return;const a=aim(local(e));if(a!==active){active=a;paint();}});
on(pie,'pointerleave',()=>{if(!drag&&open){active=-1;paint();}});
on(pie,'pointerdown',e=>{if(!open)return;e.stopPropagation();});
on(pie,'click',e=>{if(e.detail===0)return;const a=aim(local(e));if(a>=0)choose(a,'click');else hide(true);});
// Presses outside close the pie; the Dock is left to its own toggle.
if(!thumb)on(document,'pointerdown',e=>{if(open&&!root.contains(e.target)&&!(e.target.closest&&e.target.closest('.stage-dock')))hide(false);});
on(root,'keydown',e=>{
 const k=e.key,lower=k.length===1?k.toUpperCase():'';let handled=true;
 if(!open){
  if(k===' '||k==='Enter'){if(e.target!==canvas)return;const s=size();show({x:s.w/2,y:s.h/2},'keyboard');}
  else{const i=TOOLS.findIndex(t=>t.k===lower);if(i>=0&&!e.metaKey&&!e.ctrlKey&&!e.altKey)setTool(i,true);else handled=false;}
 }else{
  if(k==='ArrowRight'||k==='ArrowDown')active=((active<0?tool:active)+1)%N;
  else if(k==='ArrowLeft'||k==='ArrowUp')active=((active<0?tool:active)-1+N)%N;
  else if(k==='Home')active=0;else if(k==='End')active=N-1;
  else if(k==='Escape'||k==='Tab'){hide(true);if(k==='Tab')handled=false;}
  else if(k==='Enter'||k===' ')choose(active<0?tool:active,'keyboard');
  else{const i=TOOLS.findIndex(t=>t.k===lower);if(i>=0)choose(i,'keyboard');else handled=false;}
  if(open&&handled){paint();items[active<0?tool:active].focus({preventScroll:true});}
 }
 if(handled){e.preventDefault();e.stopPropagation();}
});
const blur=()=>{if(drag)hide(false);};on(window,'blur',blur);
ctx.onAction('toggle',()=>{if(open)hide(false);else{const s=size();show({x:s.w/2,y:s.h/2},'action');sticky=true;}});
ctx.onAction('replay',()=>{timers.forEach(clearTimeout);timers=[];hide(false);setTool(0,false);status.textContent='Tool reset to Move';});
const fit=()=>root.style.setProperty('--fit-scale',String(ctx.scale||1));
const ro=new ResizeObserver(fit);ro.observe(stage);fit();
canvas.style.setProperty('--cursor','default');paint();
// The tile holds the pie open over the selected headline and sweeps through the tools.
if(thumb){const s=size();root.dataset.initializing='true';show({x:s.w-92,y:s.h/2},'loop');active=4;paint();requestAnimationFrame(()=>{delete root.dataset.initializing;});if(!reduced){const sweep=()=>later(()=>{active=(active+1)%N;paint();sweep();},900);sweep();}}
return()=>{dead=true;timers.forEach(clearTimeout);abort.abort();ro.disconnect();};`,
 prompt:`Build a radial pie menu for a design-tool canvas in plain HTML, CSS and JavaScript with no libraries. The 680 by 440 canvas is a 16px-radius surface (#121212 with an inset rgba(255,255,255,.09) hairline) carrying an 18px dot grid, a 372 by 226 frame labelled Hero / Desktop with an Atlas nav, a New · Tokens 2.0 pill, the headline Ship design systems faster selected with an orange outline, four white corner handles and a 284 × 30 size badge, a subtitle and a Start free trial button, plus a collaborator cursor labelled Iris Chen. A floating pill top left shows the current tool (icon, name, shortcut key), a 100% zoom chip sits bottom right and a hint reads Press and drag anywhere · Space opens tools. Pressing the canvas opens an SVG pie (outer radius 98, hub 36) centred on the pointer and clamped inside the canvas, with eight 45° sectors clockwise from the top: Move V, Frame F, Rectangle R, Ellipse O, Pen P, Text T, Comment C, Hand H, each with an 18px stroke icon, thin spokes between sectors and a small dot under the current tool. Convert pointer coordinates to local units by dividing by the Stage zoom, take atan2 from the centre, add 90° and round to the nearest 45° sector; inside a hub dead zone nothing is active. The active sector fills rgba(250,115,25,.17) with a 2px orange outer arc, its icon turns orange and scales to 1.08 with cubic-bezier(.34,1.36,.64,1), an orange notch on the hub rotates along the shortest path to the sector, and the hub shows the tool name and its key. Releasing after travel picks the tool; a click without travel or a right click keeps the ring open for click selection; outside presses, pointer cancel and window blur close it. The ring opens with opacity, scale .92 to 1, rotate -8° to 0 and blur 2px to 0 over 250ms cubic-bezier(.22,1,.36,1) and closes in 150ms. Choosing a tool swaps the pill icon from scale .25 and blur 10px in 500ms and changes the canvas cursor. Keyboard: the canvas is focusable; Space or Enter opens the ring at the centre with focus on the current tool, arrows rotate (wrapping), Home/End jump, Enter/Space choose, Escape closes and returns focus, and V F R O P T C H switch tools directly. Items are role=menuitemradio with aria-checked inside role=menu; a polite status announces each choice. Dock actions Open / close and Reset (tool back to Move). The 324 by 168 thumbnail holds the ring open over the selected headline and sweeps the highlight one sector every 900ms. Under prefers-reduced-motion the ring only fades in 150ms, nothing rotates or scales, and the thumbnail holds Pen. Provide light Stage colours.`
});
