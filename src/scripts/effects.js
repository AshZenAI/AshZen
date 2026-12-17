/* Ashzen AI effects: neural core, drifting ash, scroll reveals, live chat, theme switch. No dependencies. */
(function(){
var doc=document, root=doc.documentElement;
var still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function all(s,el){return Array.prototype.slice.call((el||doc).querySelectorAll(s));}
function seen(el,fn,opt){ if(!('IntersectionObserver' in window)){fn(true);return;}
  new IntersectionObserver(function(es){es.forEach(function(e){fn(e.isIntersecting);});},opt||{threshold:.15}).observe(el);}
function once(el,cls){var done=false;seen(el,function(v){if(v&&!done){done=true;el.classList.add(cls||'in');}});}

function theme(){
  var btns=all('[data-theme-toggle]'); if(!btns.length)return;
  function set(t){root.setAttribute('data-theme',t);
    btns.forEach(function(b){b.setAttribute('aria-label','Switch to '+(t==='dark'?'light':'dark')+' theme');b.setAttribute('aria-pressed',t==='dark');});}
  var saved; try{saved=localStorage.getItem('ashzen-theme');}catch(e){}
  set(saved||root.getAttribute('data-theme')||'light');
  btns.forEach(function(b){b.addEventListener('click',function(){
    var t=root.getAttribute('data-theme')==='dark'?'light':'dark'; set(t);
    try{localStorage.setItem('ashzen-theme',t);}catch(e){}
  });});
}

/* A rotating sphere of connected nodes with signals travelling along the links. */
function core(cv){
  var ctx=cv.getContext('2d'),N=170,P=[],E=[],S=[],W=0,H=0,col={},mx=0,my=0,tx=0,ty=0,on=true,raf=0;
  for(var i=0;i<N;i++){var y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),a=i*2.39996323;P.push([Math.cos(a)*r,y,Math.sin(a)*r]);}
  P.forEach(function(p,i){P.map(function(q,j){return[(p[0]-q[0])**2+(p[1]-q[1])**2+(p[2]-q[2])**2,j];})
    .sort(function(a,b){return a[0]-b[0];}).slice(1,4).forEach(function(n){if(n[1]>i)E.push([i,n[1]]);});});
  for(var k=0;k<26;k++)S.push({e:(k*37)%E.length,t:k/26,v:.006+(k%5)*.0018});
  function colors(){var c=getComputedStyle(root);col.a=c.getPropertyValue('--accent').trim();col.b=c.getPropertyValue('--accent-2').trim();}
  function size(){var d=Math.min(window.devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;ctx.setTransform(d,0,0,d,0,0);}
  function draw(ms){
    var t=(ms||0)/1000; ctx.clearRect(0,0,W,H);
    mx+=(tx-mx)*.04;my+=(ty-my)*.04;
    var lift=Math.max(0,Math.min(1,(window.scrollY||0)/900));
    var R=Math.min(W*.46,430)*(1+lift*.45),cx=W/2,cy=Math.min(H*.36,370);
    var ay=t*.14+mx*.7,ax=-.32+my*.45,cY=Math.cos(ay),sY=Math.sin(ay),cX=Math.cos(ax),sX=Math.sin(ax);
    function pr(p){var x=p[0]*cY+p[2]*sY,z=-p[0]*sY+p[2]*cY,y=p[1]*cX-z*sX,z2=p[1]*sX+z*cX,f=2.6/(2.6-z2);return[cx+x*R*f,cy+y*R*f,z2,f];}
    var Q=P.map(pr);
    ctx.lineWidth=1;ctx.strokeStyle=col.a;
    E.forEach(function(e){var a=Q[e[0]],b=Q[e[1]];ctx.globalAlpha=.12+.45*((a[2]+b[2])/2+1)/2;ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();});
    ctx.fillStyle=col.a;
    Q.forEach(function(q){ctx.globalAlpha=.2+.7*(q[2]+1)/2;ctx.beginPath();ctx.arc(q[0],q[1],2.6*q[3],0,6.283);ctx.fill();});
    /* three orbit rings, each with a satellite */
    [[1.28,.35,.2],[1.46,-.55,-.13],[1.64,1.1,.09]].forEach(function(o,n){
      var c=Math.cos(o[1]),s=Math.sin(o[1]);
      function at(u){var x=Math.cos(u)*o[0],z=Math.sin(u)*o[0];return pr([x*c,x*s,z]);}
      ctx.globalAlpha=.4;ctx.strokeStyle=n===1?col.b:col.a;ctx.beginPath();
      for(var i=0;i<=90;i++){var q=at(i/90*6.283);i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]);}
      ctx.stroke();var m=at(t*o[2]*3+n*2);ctx.globalAlpha=.95;ctx.fillStyle=col.b;ctx.beginPath();ctx.arc(m[0],m[1],3.5*m[3],0,6.283);ctx.fill();
    });
    ctx.fillStyle=col.b;
    S.forEach(function(s){s.t+=s.v;if(s.t>1){s.t=0;s.e=(s.e+53)%E.length;}
      var a=Q[E[s.e][0]],b=Q[E[s.e][1]],x=a[0]+(b[0]-a[0])*s.t,y=a[1]+(b[1]-a[1])*s.t;
      ctx.globalAlpha=.22;ctx.beginPath();ctx.arc(x,y,7,0,6.283);ctx.fill();ctx.globalAlpha=1;ctx.beginPath();ctx.arc(x,y,2.2,0,6.283);ctx.fill();});
    ctx.globalAlpha=1;
  }
  function loop(ms){raf=0;if(!on||doc.hidden)return;draw(ms);if(!still)raf=requestAnimationFrame(loop);}
  function go(){if(!raf)raf=requestAnimationFrame(loop);}
  colors();size();go();
  new MutationObserver(function(){colors();go();}).observe(root,{attributes:true,attributeFilter:['data-theme']});
  window.addEventListener('resize',function(){size();go();});
  doc.addEventListener('visibilitychange',go);
  cv.parentNode.addEventListener('pointermove',function(e){var b=cv.getBoundingClientRect();tx=(e.clientX-b.left)/b.width-.5;ty=(e.clientY-b.top)/b.height-.5;});
  seen(cv,function(v){on=v;if(v)go();},{threshold:0});
}

/* The hero chat types the question, thinks, then answers. */
function chat(box){
  var q=box.querySelector('.q'),text=q.textContent,timers=[],visible=false;
  if(still)return;
  q.setAttribute('aria-label',text);
  function at(ms,fn){timers.push(setTimeout(fn,ms));}
  function run(){
    box.className='chat typing';q.textContent='';
    text.split('').forEach(function(c,i){at(500+i*38,function(){q.textContent=text.slice(0,i+1);});});
    var end=500+text.length*38;
    at(end+250,function(){box.className='chat thinking';});
    at(end+1400,function(){box.className='chat answered';});
    at(end+8000,function(){if(visible)run();});
  }
  seen(box,function(v){if(v===visible)return;visible=v;timers.forEach(clearTimeout);timers=[];if(v)run();else{q.textContent=text;box.className='chat';}});
}

/* Each word brightens from dim to full as the line scrolls up through the viewport (scroll-scrubbed). */
function words(el){
  if(still)return;
  var ws=el.textContent.split(/\s+/).filter(Boolean);
  el.innerHTML=ws.map(function(w){return '<span class="w">'+w+'</span>';}).join(' ');
  el.classList.add('words');
  var spans=all('.w',el),N=spans.length,band=2.4,on=true,ticking=false;
  function paint(){ticking=false;if(!on)return;
    var r=el.getBoundingClientRect(),vh=window.innerHeight||doc.documentElement.clientHeight;
    var start=vh*0.82,end=vh*0.34,p=(start-r.top)/(start-end);p=p<0?0:p>1?1:p;
    var lead=p*(N+band);
    for(var i=0;i<N;i++){var o=(lead-i)/band;o=o<0?0:o>1?1:o;spans[i].style.opacity=(0.16+0.84*o).toFixed(3);}
  }
  function onScroll(){if(ticking)return;ticking=true;requestAnimationFrame(paint);}
  paint();
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('resize',onScroll);
  seen(el,function(v){on=v;if(v)paint();},{threshold:0});
}

/* Ash: flakes and embers drifting up, stirred by the pointer. */
function ashfall(box){
  var cv=doc.createElement('canvas');cv.className='ash';cv.setAttribute('aria-hidden','true');box.insertBefore(cv,box.firstChild);
  var ctx=cv.getContext('2d'),F=[],W=0,H=0,col={},on=true,raf=0,last=0,px=-999,py=-999,night=box.classList.contains('cta');
  function rnd(a,b){return a+Math.random()*(b-a);}
  function colors(){var c=getComputedStyle(root),dark=night||root.getAttribute('data-theme')==='dark';
    col.ash=dark?'#c6c8d4':'#4b4d58';col.ember=night?'#5fd4e8':c.getPropertyValue('--accent-2').trim();col.a=dark?.58:.5;}
  function make(any){var ember=Math.random()<.2,s=ember?rnd(1.2,2.8):rnd(2.5,9),pts=[],n=5+(Math.random()*3|0);
    for(var i=0;i<n;i++){var a=i/n*6.283,r=s*rnd(.45,1.15);pts.push(Math.cos(a)*r,Math.sin(a)*r*.7);}
    return{x:rnd(0,W),y:any?rnd(0,H):H+10,vy:rnd(10,34),sway:rnd(8,26),ph:rnd(0,6.283),rot:rnd(0,6.283),spin:rnd(-1.1,1.1),ox:0,oy:0,s:s,pts:pts,ember:ember,a:rnd(.45,1)};}
  function size(){var d=Math.min(window.devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;ctx.setTransform(d,0,0,d,0,0);
    var n=Math.min(150,Math.round(W*H/8000));F=[];for(var i=0;i<n;i++)F.push(make(true));}
  function draw(ms){var t=(ms||0)/1000,dt=Math.min(.05,t-last||.016);last=t;ctx.clearRect(0,0,W,H);
    F.forEach(function(f,i){
      f.y-=f.vy*dt;f.x+=Math.sin(t*.7+f.ph)*f.sway*dt+4*dt;f.rot+=f.spin*dt;
      var x=f.x+f.ox,y=f.y+f.oy,dx=x-px,dy=y-py,d=Math.sqrt(dx*dx+dy*dy);
      if(d<130&&d>0){var k=(1-d/130)*5;f.ox+=dx/d*k;f.oy+=dy/d*k;f.rot+=k*.04;}
      f.ox*=.965;f.oy*=.965;
      if(f.y<-12||f.x>W+12){F[i]=make(false);return;}
      ctx.save();ctx.translate(x,y);
      if(f.ember){var glow=.6+.4*Math.sin(t*4+f.ph*3);ctx.fillStyle=col.ember;
        ctx.globalAlpha=.18*glow;ctx.beginPath();ctx.arc(0,0,f.s*4,0,6.283);ctx.fill();
        ctx.globalAlpha=.9*glow;ctx.beginPath();ctx.arc(0,0,f.s,0,6.283);ctx.fill();}
      else{ctx.rotate(f.rot);ctx.scale(.35+.65*Math.abs(Math.cos(t*f.spin+f.ph)),1);ctx.fillStyle=col.ash;ctx.globalAlpha=col.a*f.a;
        ctx.beginPath();ctx.moveTo(f.pts[0],f.pts[1]);for(var j=2;j<f.pts.length;j+=2)ctx.lineTo(f.pts[j],f.pts[j+1]);ctx.closePath();ctx.fill();}
      ctx.restore();});
  }
  function loop(ms){raf=0;if(!on||doc.hidden)return;draw(ms);if(!still)raf=requestAnimationFrame(loop);}
  function go(){if(!raf)raf=requestAnimationFrame(loop);}
  colors();size();go();
  new MutationObserver(function(){colors();go();}).observe(root,{attributes:true,attributeFilter:['data-theme']});
  var lw=W;window.addEventListener('resize',function(){if(cv.clientWidth!==lw){lw=cv.clientWidth;size();go();}});
  doc.addEventListener('visibilitychange',go);
  box.addEventListener('pointermove',function(e){var b=cv.getBoundingClientRect();px=e.clientX-b.left;py=e.clientY-b.top;});
  box.addEventListener('pointerleave',function(){px=py=-999;});
  seen(cv,function(v){on=v;if(v)go();},{threshold:0});
}

/* The gradient headline line gathers itself out of loose ash. */
function forge(el){
  if(still||!doc.fonts||!doc.createRange)return;
  var hero=el.closest('.hero'),cv,safety;
  function reveal(){el.style.opacity='';}
  el.style.opacity='0';safety=setTimeout(function(){reveal();if(cv)cv.remove();},5000);
  doc.fonts.ready.then(function(){
    var hb=hero.getBoundingClientRect(),eb=el.getBoundingClientRect(),W=Math.ceil(eb.width),H=Math.ceil(eb.height);
    var off=doc.createElement('canvas');off.width=W;off.height=H;var o=off.getContext('2d');
    o.textBaseline='middle';o.fillStyle='#000';
    var r=doc.createRange();
    (function walk(n){
      if(n.nodeType===3){
        var txt=n.textContent,p=n.parentElement,pcs=getComputedStyle(p);
        o.font=pcs.fontStyle+' '+pcs.fontWeight+' '+pcs.fontSize+' '+pcs.fontFamily;
        for(var i=0;i<txt.length;i++){var ch=txt[i];if(ch===' '||ch===' ')continue;
          r.setStart(n,i);r.setEnd(n,i+1);var c=r.getBoundingClientRect();if(!c.width)continue;
          o.fillText(ch,c.left-eb.left,c.top-eb.top+c.height/2);}
      } else for(var k=0;k<n.childNodes.length;k++)walk(n.childNodes[k]);
    })(el);
    var data=o.getImageData(0,0,W,H).data,step=W>600?4:3,P=[];
    for(var y=0;y<H;y+=step)for(var x=0;x<W;x+=step)if(data[(y*W+x)*4+3]>128)
      P.push({x:x,y:y,sx:x+40+Math.random()*220,sy:y+(Math.random()-.35)*240,d:x/W*.5+Math.random()*.3});
    if(!P.length){clearTimeout(safety);reveal();return;}
    var pad=260,d=Math.min(window.devicePixelRatio||1,2);
    cv=doc.createElement('canvas');cv.className='forge';cv.setAttribute('aria-hidden','true');
    cv.width=(W+pad*2)*d;cv.height=(H+pad*2)*d;cv.style.cssText='left:'+(eb.left-hb.left-pad)+'px;top:'+(eb.top-hb.top-pad)+'px;width:'+(W+pad*2)+'px;height:'+(H+pad*2)+'px';
    hero.appendChild(cv);var ctx=cv.getContext('2d');ctx.setTransform(d,0,0,d,pad*d,pad*d);
    var css=getComputedStyle(root),a=css.getPropertyValue('--accent').trim(),b=css.getPropertyValue('--accent-2').trim(),grey=css.getPropertyValue('--ink-muted').trim()||'#888',start=0;
    function frame(ms){start=start||ms;var t=(ms-start)/1000,done=true;ctx.clearRect(-pad,-pad,W+pad*2,H+pad*2);
      P.forEach(function(p){var k=Math.max(0,Math.min(1,(t-p.d)/1.1)),e=1-Math.pow(1-k,3);if(k<1)done=false;
        ctx.globalAlpha=.25+.75*e;ctx.fillStyle=k<.65?grey:(p.x<W/2?a:b);
        var s=step*(.6+.4*e);ctx.fillRect(p.sx+(p.x-p.sx)*e+Math.sin(p.d*40+t*5)*14*(1-e),p.sy+(p.y-p.sy)*e,s,s);});
      if(!done){requestAnimationFrame(frame);return;}
      clearTimeout(safety);el.style.transition='opacity .5s';reveal();cv.style.opacity='0';
      setTimeout(function(){cv.remove();el.style.transition='';},600);}
    requestAnimationFrame(frame);
  });
}

/* Skills marquee: each pill lights up near the centre of the strip, greys toward the edges. */
function litstrip(box){
  if(still)return;
  var marks=all('.brand',box),on=true,raf=0;
  function frame(){raf=0;if(!on||doc.hidden)return;
    var b=box.getBoundingClientRect(),cx=b.left+b.width/2,half=b.width/2||1;
    marks.forEach(function(m){var r=m.getBoundingClientRect(),d=Math.abs(r.left+r.width/2-cx)/half;
      m.style.setProperty('--lit',Math.max(0,Math.min(1,1.08-d*1.25)).toFixed(3));});
    raf=requestAnimationFrame(frame);}
  function go(){if(!raf)raf=requestAnimationFrame(frame);}
  go();doc.addEventListener('visibilitychange',go);
  seen(box,function(v){on=v;if(v)go();},{threshold:0});
}

/* Dropdown that forgives the diagonal move from the trigger to a card (grace delay before closing). */
function megamenu(item){
  var t;
  function open(){clearTimeout(t);item.classList.add('open');}
  function close(){clearTimeout(t);t=setTimeout(function(){item.classList.remove('open');},240);}
  item.addEventListener('pointerenter',open);
  item.addEventListener('pointerleave',close);
  item.addEventListener('focusin',open);
  item.addEventListener('focusout',close);
}

/* Category pills in the mega menu swap which service cards show (on hover and click). */
function megatabs(mega){
  var tabs=all('.mega-tab',mega),panels=all('.mega-grid',mega);
  function act(i){tabs.forEach(function(t,j){var on=j===i;t.classList.toggle('on',on);t.setAttribute('aria-selected',on);});
    panels.forEach(function(p,j){p.classList.toggle('on',j===i);});}
  tabs.forEach(function(t,i){
    t.addEventListener('pointerenter',function(){act(i);});
    t.addEventListener('focus',function(){act(i);});
    t.addEventListener('click',function(e){e.preventDefault();act(i);});
  });
}

/* Scroll spy: highlight the nav link for the section currently under the floating bar. */
function spy(){
  var links={},ids=[];
  all('.nav>a').concat(all('.navtrig')).forEach(function(a){
    var href=a.getAttribute('href')||'',h=href.indexOf('#');if(h<0)return;
    var id=href.slice(h+1);
    if(id&&doc.getElementById(id)&&!links[id]){links[id]=a;ids.push(id);}});
  if(!ids.length)return;
  var cur=null,ticking=false;
  function set(id){if(id===cur)return;cur=id;ids.forEach(function(k){links[k].classList.toggle('active',k===id);});}
  function pick(){ticking=false;
    var best=ids[0],bestTop=-1e9,thresh=110;
    ids.forEach(function(id){var t=doc.getElementById(id).getBoundingClientRect().top;if(t<=thresh&&t>bestTop){bestTop=t;best=id;}});
    if(window.innerHeight+window.scrollY>=doc.documentElement.scrollHeight-2)best=ids[ids.length-1];
    set(best);}
  function onScroll(){if(ticking)return;ticking=true;requestAnimationFrame(pick);}
  pick();window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('resize',onScroll);
}

/* "What we do": the left category list swaps the description + cards on the right. */
function whatwedo(sec){
  var cats=all('.wwd-cat',sec),panels=all('.wwd-panel',sec);
  function act(i){cats.forEach(function(t,j){var on=j===i;t.classList.toggle('on',on);t.setAttribute('aria-selected',on);});
    panels.forEach(function(p,j){p.classList.toggle('on',j===i);});}
  cats.forEach(function(t,i){
    t.addEventListener('click',function(){act(i);});
  });
}

function init(){
  theme();
  all('canvas.core').forEach(core);
  all('.navitem').forEach(megamenu);
  all('.mega').forEach(megatabs);
  all('.wwd').forEach(whatwedo);
  spy();
  all('.skills').forEach(litstrip);
  all('.hero,.cta').forEach(ashfall);
  all('.hero h1 .glow').forEach(forge);
  all('.chat').forEach(chat);
  all('.card').forEach(function(c){c.addEventListener('pointermove',function(e){var b=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-b.left)+'px');c.style.setProperty('--my',(e.clientY-b.top)+'px');});});
  all('.why p.big').forEach(words);
  all('.dash,.steps,.flow').forEach(function(el){if(!still)el.classList.add('anim');once(el);});
  if(!still)all('.head,.grid3>.card,.feature,.reasons>.card,.caps li,.also,.cta,.faq').forEach(function(el){
    var i=Array.prototype.indexOf.call(el.parentNode.children,el);
    el.classList.add('rv');el.style.transitionDelay=(i%3)*90+'ms';
    var done=false;seen(el,function(v){if(v&&!done){done=true;el.classList.add('in');
      setTimeout(function(){el.classList.remove('rv','in');el.style.transitionDelay='';},1200);}},{threshold:.08});
  });
}
init();
all('.menu a').forEach(function(a){a.addEventListener('click',function(){a.closest('details').open=false;});});
})();
