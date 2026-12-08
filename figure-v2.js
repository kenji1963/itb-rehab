'use strict';
const FIGURE_VERSION='9.0';
function rehabFigure(p,elapsed){
 if(['leg','clam','bridge'].includes(p.id))return studioFigure(p,elapsed);
 if(p.id==='leg'||p.id==='clam')return sideLyingReal(p,elapsed);
 if(p.id==='bridge')return bridgeReal(p,elapsed);
 const f=Math.max(0,Math.min(1,elapsed/(p.sec||1))),id=p.id,work=p.kind==='work',hold=p.kind==='hold',j=p.j??0;
 const a=work?(id==='band'?(j===0?f:1-f):id==='hike'?(j===0?f:j===1?1-f:0):j===0?f:(id==='step'?1-f:j===1?1:1-f)):hold?1:0;
 const S=[],navy='#45564e',active='#b68a70',shirt='#8b9d87',skin='#ddb295',outline='#46564e';
 const add=x=>S.push(x), P=(x,y)=>[x,y], mix=(x,y,t)=>x+(y-x)*t;
 const path=(pts,c,w,opacity=1)=>add(`<polyline points="${pts.map(q=>q.map(v=>Math.round(v*100)/100).join(',')).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${opacity}"/>`);
 const oval=(x,y,rx,ry,c,stroke='none')=>add(`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" stroke="${stroke}" stroke-width="1.5"/>`);
 const dot=(q,r,c)=>oval(q[0],q[1],r,r,c);
 const label=(x,y,t,color=outline,size=12,anchor='middle')=>add(`<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="700" fill="${color}">${t}</text>`);
 const rect=(x,y,w,h,c,stroke='none')=>add(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${c}" stroke="${stroke}" stroke-width="1.5"/>`);
 const limb=(pts,c,w=16)=>{path(pts,outline,w+2);path(pts,c,w);};
 const shoe=(q,dir=1,c=navy)=>{path([q,[q[0]+dir*15,q[1]+3]],outline,12);path([q,[q[0]+dir*15,q[1]+3]],c,9);};
 const leg=(h,k,ank,c,dir=1)=>{limb([h,k,ank],c,17);shoe(ank,dir,c);};
 const arm=(s,e,h)=>{limb([s,e],shirt,12);limb([e,h],skin,9);dot(h,6,skin);};
 const torso=(hip,shoulder,head,dir=1,front=false)=>{
   const dx=shoulder[0]-hip[0],dy=shoulder[1]-hip[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l;
   add(`<polygon points="${[[hip[0]+nx*18,hip[1]+ny*18],[shoulder[0]+nx*23,shoulder[1]+ny*23],[shoulder[0]-nx*23,shoulder[1]-ny*23],[hip[0]-nx*18,hip[1]-ny*18]].map(q=>q.join(',')).join(' ')}" fill="${shirt}" stroke="${outline}" stroke-width="2" stroke-linejoin="round"/>`);
   path([shoulder,[mix(shoulder[0],head[0],.55),mix(shoulder[1],head[1],.55)]],skin,12);
   oval(head[0],head[1],15,18,skin,outline);
   add(`<path d="M${head[0]-15} ${head[1]+1} Q${head[0]-20} ${head[1]-23} ${head[0]+4} ${head[1]-20} Q${head[0]+20} ${head[1]-19} ${head[0]+15} ${head[1]-1} Q${head[0]+5} ${head[1]-17} ${head[0]-7} ${head[1]-11}Z" fill="#423b36"/>`);
   if(front){oval(head[0]-5,head[1]+1,1.8,1.8,outline);oval(head[0]+5,head[1]+1,1.8,1.8,outline);}
   else {oval(head[0]+dir*7,head[1]+1,1.8,1.8,outline);add(`<path d="M${head[0]+dir*14} ${head[1]-1} l${dir*4} 5 l${-dir*4} 2" fill="${skin}" stroke="${outline}" stroke-width="1"/>`);}
 };
 const arrow=(x,y,x2,y2,c=active)=>{const dx=x2-x,dy=y2-y,L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L;path([[x,y],[x2,y2]],c,3);add(`<polygon points="${x2},${y2} ${x2-ux*10-uy*5},${y2-uy*10+ux*5} ${x2-ux*10+uy*5},${y2-uy*10-ux*5}" fill="${c}"/>`);};
 const knee=(h,ank,L1,L2,sign)=>{const dx=ank[0]-h[0],dy=ank[1]-h[1],d0=Math.hypot(dx,dy)||1,d=Math.max(Math.abs(L1-L2)+.01,Math.min(L1+L2-.01,d0)),u=dx/d0,v=dy/d0,x=(L1*L1-L2*L2+d*d)/(2*d),y=Math.sqrt(Math.max(0,L1*L1-x*x));return [h[0]+u*x-sign*v*y,h[1]+v*x+sign*u*y]};
 const mirror=p.side==='左脚'&&['band','hike','balance'].includes(id);
 const floor=252;add(`<rect x="0" y="0" width="420" height="310" rx="16" fill="#f4f5ef"/>`);
 const sideView=['leg','clam','bridge','step','squat'].includes(id);
 label(18,20,sideView?'横から見る':'正面から見る','#526e68',12,'start');
 add(`<g${mirror?' transform="translate(420 0) scale(-1 1)"':''}>`);
 path([[24,floor],[396,floor]],'#b4c9c2',2);
 if(['leg','clam','bridge'].includes(id))rect(28,243,364,10,'#b7d3c8');
 if(id==='leg'||id==='clam'){
   const h=[188,224],s=[112,225],head=[84,222];
   // lower arm supports head; lower knee remains flexed, heel is on the mat.
   arm([111,227],[97,238],[80,229]); 
   if(id==='leg'){
     leg([188,230],[250,234],[290,234],navy,1);
     torso(h,s,head,1,false);
     const ang=a*Math.PI/6,hh=[188,212],kk=[188+77*Math.cos(ang),212-77*Math.sin(ang)],ank=[188+148*Math.cos(ang),212-148*Math.sin(ang)];
     leg(hh,kk,ank,active,1);arm([112,216],[146,235],[171,235]);dot([188,215],6,'#f4ce8c');
     if(work&&j!==1)arrow(350,205+(j===2?-38:0),350,167+(j===2?38:0));
   }else{
     const hh=[187,216],heel=[324,237],k0=[258,231],k1=[248,177],kk=[mix(k0[0],k1[0],a),mix(k0[1],k1[1],a)];
     leg([187,229],[258,239],heel,navy,1);
     torso(h,s,head,1,false);
     leg(hh,kk,heel,active,1);arm([112,216],[143,236],[168,236]);dot(heel,5,'#fff0c3');
     if(work&&j!==1)arrow(263,j===0?221:173,263,j===0?173:221);
   }
 }else if(id==='bridge'){
   const h=[201,226-52*a],s=[115,225],head=[89,221],ank=[324,238],backAnk=[308,238];
   const k=knee(h,ank,72,74,-1),kb=knee([h[0]-7,h[1]+3],backAnk,72,74,-1);
   leg([h[0]-7,h[1]+3],kb,backAnk,navy);torso(h,s,head,1,false);leg(h,k,ank,active);arm(s,[154,239],[191,239]);dot(h,7,'#f4ce8c');
   if(work&&j!==1)arrow(200,j===0?219:161,200,j===0?161:219);
 }else if(id==='band'){
   const step=45,move=work?(j===0?0:step*f):0,right=work?(j===0?step*f:step):0;
   const lh=[185+move/2+right/2,143],rh=[215+move/2+right/2,143],lank=[166+move,242],rank=[234+right,242],lk=[mix(lh[0],lank[0],.5),193],rk=[mix(rh[0],rank[0],.5),193],h=[(lh[0]+rh[0])/2,145],s=[h[0],78];
   leg(lh,lk,lank,j===1&&work?active:navy,-1);leg(rh,rk,rank,j===1&&work?navy:active,1);torso(h,s,[s[0],49],1,true);arm([s[0]-20,82],[s[0]-37,115],[s[0]-23,140]);arm([s[0]+20,82],[s[0]+37,115],[s[0]+23,140]);path([[lk[0],183],[rk[0],183]],'#ae9a69',10);if(work)arrow(j===0?245:170,266,j===0?292:217,266);
 }else if(id==='hike'||id==='balance'){
   const hike=id==='hike', support=[222,hike?216:241],hy=hike?132:145,lh=[185,hy+(hike?15*a:0)],rh=[215,hy],h=[200,hy+(hike?7*a:0)],s=[200,hy-68];
   if(hike)rect(195,226,66,26,'#8daaa1');path([[302,78],[302,252]],'#78938c',6);path([[281,78],[323,78]],'#78938c',7);
   leg(rh,[222,(hy+support[1])/2],support,active,1);
   const freeAnk=hike?[174,214+15*a]:[166,220],freeK=hike?[174,hy+43+9*a]:[171,hy+35];
   leg(lh,freeK,freeAnk,navy,-1);torso(h,s,[s[0],s[1]-27],1,true);arm([s[0]+20,s[1]+5],[270,s[1]+22],[301,79]);arm([s[0]-19,s[1]+5],[163,s[1]+36],[164,hy-2]);
   path([lh,rh],'#f4ce8c',5);if(hike&&work&&j!==2)arrow(143,j===0?hy-10:hy+25,143,j===0?hy+25:hy-10);
 }else if(id==='step'||id==='squat'){
   const step=id==='step',ank=[204,step?219:242],h=[204-23*a,ank[1]-108+20*a],s=[h[0]+13*a,h[1]-63],head=[s[0]+4,s[1]-25],k=knee(h,ank,56,56,-1);
   if(step)rect(126,228,115,24,'#8daaa1');path([[320,79],[320,252]],'#78938c',6);path([[304,79],[338,79]],'#78938c',7);
   const free=[step?274:268,step?222+20*a:220+8*a],fk=knee([h[0]+7,h[1]+1],free,57,57,-1);
   leg([h[0]+7,h[1]+1],fk,free,navy,1);leg(h,k,ank,active,1);torso(h,s,head,1,false);arm([s[0]+8,s[1]+7],[s[0]+46,s[1]+27],[319,80]);
   if(work&&!(id==='squat'&&j===1))arrow(289,j===0?178:218,289,j===0?218:178);
 }
 add('</g>');
 const notes={leg:'上の脚を伸ばす・骨盤は固定',clam:'踵を合わせたまま、上の膝を開く',bridge:'肩と足は床につけたまま',band:'片足を開く → 反対の足を寄せる',hike:'台の上の脚で支え、反対側の骨盤を上下',balance:'床につく脚で支える・骨盤は水平',step:'台の上の脚で支え、反対の踵を床へ',squat:'支持脚の膝を浅く曲げる・膝とつま先を揃える'};
 label(210,289,notes[id]||'痛みのない範囲で',outline,13);
 const badge=['leg','clam'].includes(id)?'オレンジ：上の脚':id==='bridge'?'オレンジ：動作の目安':id==='band'?'オレンジ：動く脚':'オレンジ：支持脚';
 label(402,20,badge,'#9b5315',12,'end');return S.join('');
}

function sideLyingFigure(p,elapsed){
 const clam=p.id==='clam',j=p.j??0,f=Math.max(0,Math.min(1,elapsed/(p.sec||1))),work=p.kind==='work',a=work?(j===0?f:j===1?1:1-f):0;
 const C={ink:'#254a54',shirt:'#36847c',skin:'#e8b193',hair:'#423b36',lower:'#344c68',upper:'#e58a35',mat:'#c7ddd4'};
 const s=[],add=x=>s.push(x),fmt=v=>Math.round(v*10)/10,pt=q=>q.map(fmt).join(',');
 const path=(qs,col,w)=>add(`<polyline points="${qs.map(pt).join(' ')}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`);
 const poly=(qs,col)=>add(`<polygon points="${qs.map(pt).join(' ')}" fill="${col}" stroke="${C.ink}" stroke-width="1.4" stroke-linejoin="round"/>`);
 const dot=(q,r,col)=>add(`<circle cx="${fmt(q[0])}" cy="${fmt(q[1])}" r="${r}" fill="${col}"/>`);
 const text=(x,y,t,col=C.ink,size=13,anchor='middle')=>add(`<text x="${x}" y="${y}" fill="${col}" font-size="${size}" text-anchor="${anchor}" font-weight="700">${t}</text>`);
 const proj=([x,y,z])=>[x+.38*z,236-y+.32*z];
 const limb=(qs,col,w)=>{path(qs,C.ink,w+2);path(qs,col,w)};
 const arrow=(from,to)=>{const dx=to[0]-from[0],dy=to[1]-from[1],l=Math.hypot(dx,dy)||1,u=dx/l,v=dy/l;path([from,to],C.upper,3);poly([to,[to[0]-10*u-5*v,to[1]-10*v+5*u],[to[0]-10*u+5*v,to[1]-10*v-5*u]],C.upper)};
 const vadd=(a,b)=>a.map((x,i)=>x+b[i]),vsub=(a,b)=>a.map((x,i)=>x-b[i]),scale=(a,t)=>a.map(x=>x*t),len=a=>Math.hypot(...a),norm=a=>scale(a,1/(len(a)||1)),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
 function clamKnee(h,foot,angle){
   const delta=vsub(foot,h),d=len(delta),u=norm(delta),L=73,M=72,t=(L*L-M*M+d*d)/(2*d),radius=Math.sqrt(Math.max(0,L*L-t*t)),v=norm(cross([0,1,0],u).map(x=>-x)),w=norm(cross(v,u));
   return vadd(vadd(h,scale(u,t)),vadd(scale(v,radius*Math.cos(angle)),scale(w,radius*Math.sin(angle))));
 }
 function leg(h,k,foot,col){const q=proj(foot);limb([proj(h),proj(k),q],col,18);limb([q,[q[0]+8,q[1]+8]],col,11);}
 const flip=p.side==='右脚';
 add('<rect width="420" height="310" rx="16" fill="#f7fbf9"/>');
 text(18,20,'横向き・胸がこちらを向く','#526e68',12,'start');
 text(402,20,p.side==='左脚'?'左脚が上':p.side==='右脚'?'右脚が上':'上の脚を動かす','#9b5315',12,'end');
 add(`<g${flip?' transform="translate(420 0) scale(-1 1)"':''}>`);
 poly([[27,224],[340,224],[393,266],[79,266]],C.mat);
 path([[79,266],[393,266]],'#8daf9e',2);
 // The lower shoulder and hip lie on the mat, with the upper shoulder and hip directly above.
 const lowerHip=[187,10,0],upperHip=[187,41,0],lowerShoulder=[106,11,0],upperShoulder=[106,45,0];
 const lowerFoot=clam?[288,10,-5]:[270,10,-13];
 const lowerKnee=clam?clamKnee(lowerHip,lowerFoot,0):[234,10,53];
 leg(lowerHip,lowerKnee,lowerFoot,C.lower);
 // Lower arm is a pillow-like support under the side of the head.
 limb([[108,230],[91,245],[62,241]],C.shirt,13);
 limb([[91,245],[62,241]],C.skin,10);
 add('<rect x="42" y="231" width="54" height="12" rx="5" fill="#dce7ed" stroke="#8fa8b1"/>');
 poly([proj(lowerShoulder),proj(upperShoulder),proj(upperHip),proj(lowerHip)],C.shirt);
 // Front of the shirt, with a slanted neckline and a visible waist.
 path([[112,207],[126,220],[112,230]],'#72b3a9',2);
 path([proj([179,12,0]),proj([179,39,0])],'#20675e',2);
 // Head rotated 90 degrees: eyes are stacked vertically, face/chest look towards the viewer.
 add(`<g transform="translate(79 216) rotate(-90)"><ellipse rx="17" ry="20" fill="${C.skin}" stroke="${C.ink}" stroke-width="1.5"/><path d="M-17 2 Q-23-21 0-23 Q23-21 17 3 L11-7 Q0-15-10-7Z" fill="${C.hair}"/><circle cx="-6" cy="1" r="1.8" fill="${C.ink}"/><circle cx="6" cy="1" r="1.8" fill="${C.ink}"/><path d="M0 2 L-2 7 L2 7 M-5 12 Q0 15 5 12" fill="none" stroke="#9f6753" stroke-width="1.3" stroke-linecap="round"/></g>`);
 const h=proj(upperHip);
 if(clam){
   const foot=[288,10,-5],k=clamKnee(upperHip,foot,.72*a);
   leg(upperHip,k,foot,C.upper);
   dot(proj(foot),5,'#fff4cc');
   if(work&&j!==1){const q=proj(k);arrow([q[0]+32,q[1]+(j===0?16:-16)],[q[0]+32,q[1]+(j===0?-18:18)]);}
   path([proj(foot),[340,218]],'#8a6d4c',1.4);
 }else{
   const theta=a*Math.PI/6,k=vadd(upperHip,[76*Math.cos(theta),76*Math.sin(theta),0]),foot=vadd(upperHip,[148*Math.cos(theta),148*Math.sin(theta),0]);
   leg(upperHip,k,foot,C.upper);
   if(work&&j!==1){const q=proj(foot);arrow([q[0]+26,q[1]+(j===0?19:-19)],[q[0]+26,q[1]+(j===0?-19:19)]);}
 }
 // Upper arm rests in front of the chest, palm on the mat.
 limb([proj(upperShoulder),[143,219]],C.shirt,13);
 limb([[143,219],[124,249]],C.skin,10);dot([124,249],6,C.skin);
 // Vertical shoulder/hip stacking indicators, separate from the moving leg.
 for(const [x,y1,y2] of [[106,191,225],[187,195,226]]){
   path([[x,y1-9],[x,y2+9]],'#527e76',1.5);dot([x,y1],3,'#f5e5b0');dot([x,y2],3,'#f5e5b0');
 }
 add('</g>');
 const X=x=>flip?420-x:x;
 const leader=(x,y,x2,y2)=>path([[x,y],[x2,y2]],'#6a8b83',1.2);
 text(X(111),142,'肩を重ねる','#315e59',12);leader(X(111),148,X(106),184);
 text(X(190),114,'骨盤を重ねる','#315e59',12);leader(X(190),120,X(187),187);
 text(X(302),clam?104:70,clam?'上の膝を開く':'上の脚を伸ばす','#9b5315',14);
 text(X(301),280,clam?'踵は離さない':'下の膝は曲げる','#344c68',12);
 text(210,300,clam?'骨盤は回さず、踵を合わせたまま':'骨盤を固定し、つま先を正面へ','#254a54',13);
 return s.join('');
}

function sideLyingReal(p,elapsed){
 const clam=p.id==='clam',j=p.j??0,f=Math.max(0,Math.min(1,elapsed/(p.sec||1))),work=p.kind==='work',a=work?(j===0?f:j===1?1:1-f):0;
 const s=[],add=x=>s.push(x),fmt=v=>Math.round(v*10)/10,pt=q=>q.map(fmt).join(','),ink='#263d4b';
 // Positive z is the anatomical anterior direction, toward the viewer and the near edge of the mat.
 const proj=([x,y,z])=>[x-.92*z,235-y+.64*z];
 const path=(qs,c,w)=>add(`<polyline points="${qs.map(pt).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`);
 const circle=(q,r,c)=>add(`<circle cx="${fmt(q[0])}" cy="${fmt(q[1])}" r="${r}" fill="${c}"/>`);
 const text=(x,y,t,c=ink,size=13,anchor='middle')=>add(`<text x="${x}" y="${y}" fill="${c}" font-size="${size}" text-anchor="${anchor}" font-weight="700">${t}</text>`);
 const blend=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),plus=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),scale=(a,t)=>a.map(v=>v*t),dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),unit=a=>scale(a,1/(Math.hypot(...a)||1)),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
 function tapered(A,B,ra,rb,fill){const u=unit(sub(B,A)),n=[-u[1],u[0]],q=(p,r)=>plus(p,scale(n,r)); const a=q(A,ra),b=q(B,rb),c=q(B,-rb),d=q(A,-ra);add(`<path d="M${pt(a)} Q${pt(q(blend(A,B,.48),ra*.92+rb*.08))} ${pt(b)} Q${pt(plus(B,scale(u,rb)))} ${pt(c)} Q${pt(q(blend(A,B,.48),-(ra*.92+rb*.08)))} ${pt(d)} Q${pt(sub(A,scale(u,ra)))} ${pt(a)} Z" fill="${fill}" stroke="${ink}" stroke-width="1.1"/>`);}
 function leg(h,k,t,col){let H=proj(h),K=proj(k),T=proj(t);tapered(H,K,15,10,col);tapered(K,T,10,6,col);circle(K,9.1,col);const toe=proj(plus(t,[0,0,23]));tapered(T,toe,7,5,'#f5f6f4');}
 function arm(A,B,D){tapered(A,B,9,6,'url(#skin4)');tapered(B,D,6,4,'url(#skin4)');circle(B,5.6,'#dca789');}
 function kneeOnCircle(h,foot,angle){const v=sub(foot,h),d=Math.hypot(...v),u=unit(v),L=73,M=70,q=(L*L-M*M+d*d)/(2*d),r=Math.sqrt(Math.max(0,L*L-q*q)),front=unit(sub([0,0,1],scale(u,dot([0,0,1],u)))),up=unit(cross(front,u));return plus(plus(h,scale(u,q)),plus(scale(front,r*Math.cos(angle)),scale(up,r*Math.sin(angle))));}
 const flip=p.side==='右脚';
 add(`<defs><linearGradient id="skin4" x2="0.2" y2="1"><stop stop-color="#f8d2b4"/><stop offset="1" stop-color="#ce9477"/></linearGradient><linearGradient id="shirt4" x2="0" y2="1"><stop stop-color="#75b9ad"/><stop offset="1" stop-color="#34766f"/></linearGradient><linearGradient id="low4" x2="0" y2="1"><stop stop-color="#66829c"/><stop offset="1" stop-color="#30475d"/></linearGradient><linearGradient id="up4" x2="0" y2="1"><stop stop-color="#ffb65f"/><stop offset="1" stop-color="#c66b2d"/></linearGradient></defs><rect width="420" height="310" rx="16" fill="#f8fbfa"/>`);
 text(14,20,'横向き（胸が手前）','#526e68',12,'start');text(406,20,p.side==='右脚'?'右脚が上':p.side==='左脚'?'左脚が上':'上側の脚','#a25520',12,'end');
 add(`<g${flip?' transform="translate(420 0) scale(-1 1)"':''}>`);
 add('<path d="M19 226 H352 L406 268 H73 Z" fill="#d0e2db" stroke="#a1bcb1" stroke-width="1.3"/><path d="M73 268 H406 V272 H73Z" fill="#9ebcaf"/>');
 const lh=[188,15,0],uh=[188,44,0],foot=[283,15,0],lk=kneeOnCircle(lh,foot,0);
 leg(lh,lk,foot,'url(#low4)');
 arm([113,218],[72,233],[33,233]);add('<path d="M35 228 Q24 225 19 232 Q16 236 25 239 L35 237Z" fill="url(#skin4)" stroke="#9c6953"/>');
 add('<path d="M104 185 Q117 177 140 181 Q158 185 171 179 Q181 176 195 185 L199 215 Q185 228 164 224 Q143 219 126 226 L107 225 Q98 215 101 198Z" fill="url(#shirt4)" stroke="#263d4b" stroke-width="1.5"/><path d="M109 188 Q120 202 110 216 M155 184 Q150 199 156 220" fill="none" stroke="#b9ded4" stroke-width="1.3"/>');
 add('<path d="M173 181 Q187 177 203 185 L208 211 Q200 224 181 225 L172 219Z" fill="#667f93" stroke="#263d4b" stroke-width="1.3"/>');
 add('<g transform="translate(79 205) rotate(-90)"><path d="M-11 15 L-11 27 L11 27 L11 15" fill="url(#skin4)" stroke="#a97660"/><path d="M-21 0 Q-24-24 0-25 Q24-24 22 3 L17 18 Q12 27 3 24 L-14 20 Q-24 11-21 0Z" fill="#493b35"/><ellipse cx="-17" cy="5" rx="4" ry="6" fill="#dca789"/><ellipse cx="17" cy="5" rx="4" ry="6" fill="#dca789"/><path d="M-16-10 Q0-22 16-10 L17 7 Q15 18 4 21 Q0 23-5 20 Q-16 16-17 7Z" fill="url(#skin4)" stroke="#b17e68" stroke-width=".8"/><path d="M-18-5 Q-18-24 2-22 Q18-20 19-4 Q7-6 2-13 Q-7-5-18-5Z" fill="#493b35"/><path d="M-12-3 Q-8-6-4-3 M4-3 Q8-6 12-3" fill="none" stroke="#6b4a41" stroke-width="1.3" stroke-linecap="round"/><path d="M-12 1 Q-8-1-4 1 Q-8 4-12 1 M4 1 Q8-1 12 1 Q8 4 4 1" fill="#fff" stroke="#8b6255" stroke-width=".7"/><circle cx="-8" cy="1.4" r="1.7" fill="#45352e"/><circle cx="8" cy="1.4" r="1.7" fill="#45352e"/><path d="M0 1 L-2 9 Q0 11 3 9 M-5 14 Q0 17 6 14" fill="none" stroke="#a96c5b" stroke-width="1.3" stroke-linecap="round"/></g>');
 const k=clam?kneeOnCircle(uh,foot,.12+.78*a):plus(uh,[76*Math.cos(a*Math.PI/6),76*Math.sin(a*Math.PI/6),0]);const t=clam?foot:plus(uh,[148*Math.cos(a*Math.PI/6),148*Math.sin(a*Math.PI/6),0]);
 leg(uh,k,t,'url(#up4)');
 tapered([118,188],[126,202],11,8,'url(#shirt4)');arm([126,202],[143,222],[169,242]);add('<path d="M166 237 Q176 234 184 240 Q186 244 177 245 L166 245Z" fill="url(#skin4)" stroke="#a97660" stroke-width=".8"/>');
 if(work&&j!==1){const q=proj(clam?k:t),x=Math.min(394,q[0]+24),dy=j===0?-1:1,y=q[1]+(dy===-1?15:-15);path([[x,y],[x,y+dy*35]],'#b9672d',3);add(`<path d="M${x-5} ${y+dy*27} L${x} ${y+dy*35} L${x+5} ${y+dy*27}" fill="none" stroke="#b9672d" stroke-width="3" stroke-linecap="round"/>`);}
 add('</g>');
 const X=x=>flip?420-x:x;
 text(X(101),113,'頭を下の腕に乗せる','#526e68',12);path([[X(101),120],[X(80),174]],'#78988e',1.2);
 text(X(184),145,'肩・骨盤を重ねる','#315e59',12);path([[X(184),151],[X(188),177]],'#78988e',1.2);
 text(X(310),70,clam?'上の膝を開く':'上の脚をまっすぐ上げる','#a25520',13);
 // Top-view inset makes the actual anterior flexion obvious even if the main view overlaps.
 const insetX=flip?78:342,ix=v=>insetX+(flip?-1:1)*v;
 add(`<rect x="${insetX-65}" y="88" width="130" height="65" rx="7" fill="#fff" stroke="#b5ccc2"/>`);
 text(insetX,101,'床側の脚（上から）','#526e68',10);
 const ip=q=>[ix((q[0]-235)*.76),112+q[2]*.52];
 path([ip(lh),ip(lk),ip(foot)],'#344c68',7);circle(ip(lk),4,'#344c68');circle(ip(foot),3,'#344c68');
 text(insetX,148,'膝 ↓ 身体の前方','#344c68',10);
 text(X(310),285,clam?'踵を合わせる':'下の膝を前に曲げる','#344c68',12);
 if(!clam||a<.2){const Q=proj(lk);path([[X(156),263],[X(Q[0]),Q[1]+7]],'#587b91',1.3);text(X(156),280,'膝は身体の前方','#344c68',11);}
 text(210,303,clam?'骨盤を回さない':'骨盤を固定・つま先は正面',ink,12);return s.join('');
}

function bridgeReal(p,elapsed){
 const j=p.j??0,f=Math.max(0,Math.min(1,elapsed/(p.sec||1))),work=p.kind==='work',a=work?(j===0?f:j===1?1:1-f):0;
 const ink='#36434b',out=[],add=x=>out.push(x),fmt=v=>Math.round(v*10)/10,pt=q=>q.map(fmt).join(','),plus=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),scale=(a,t)=>a.map(v=>v*t),unit=a=>scale(a,1/(Math.hypot(...a)||1)),mix=(a,b,t)=>plus(a,scale(sub(b,a),t));
 const line=(q,c,w=1.5,dash='')=>add(`<polyline points="${q.map(pt).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${dash?'stroke-dasharray="'+dash+'"':''}/>`);
 const txt=(x,y,t,c=ink,size=13,anchor='middle')=>add(`<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="700" fill="${c}">${t}</text>`);
 function tapered(A,B,ra,rb,fill){const u=unit(sub(B,A)),n=[-u[1],u[0]],q=(p,r)=>plus(p,scale(n,r));const a=q(A,ra),b=q(B,rb),c=q(B,-rb),d=q(A,-ra);add(`<path d="M${pt(a)} C${pt(q(mix(A,B,.3),ra*1.04))} ${pt(q(mix(A,B,.7),rb*1.15))} ${pt(b)} Q${pt(plus(B,scale(u,rb)))} ${pt(c)} C${pt(q(mix(A,B,.7),-rb*1.15))} ${pt(q(mix(A,B,.3),-ra*1.04))} ${pt(d)} Q${pt(sub(A,scale(u,ra)))} ${pt(a)}Z" fill="${fill}" stroke="${ink}" stroke-width="1.2"/>`);}
 function knee(h,b,L,M){const d=Math.hypot(...sub(b,h)),u=unit(sub(b,h)),x=(L*L-M*M+d*d)/(2*d),y=Math.sqrt(Math.max(0,L*L-x*x));return plus(plus(h,scale(u,x)),scale([u[1],-u[0]],y));}
 function leg(h,b,far){const k=knee(h,b,85,88),col=far?'url(#bFar)':'url(#bPants)';tapered(h,k,16,10,col);tapered(k,b,10,6.5,col);add(`<ellipse cx="${fmt(k[0])}" cy="${fmt(k[1])}" rx="9" ry="10" fill="${far?'#526d81':'#4b657a'}"/>`);line([mix(h,k,.17),mix(h,k,.83)],far?'#6d8594':'#9eb5c2',1.3);return k}
 function foot(b,far){const [x,y]=b;add(`<path d="M${x-7} ${y-8} Q${x+1} ${y-11} ${x+7} ${y-3} L${x+23} ${y+6} Q${x+34} ${y+6} ${x+35} ${y+12} L${x-9} ${y+12} Q${x-12} ${y+4} ${x-7} ${y-8}Z" fill="${far?'#c8d6d8':'#f8faf9'}" stroke="${ink}" stroke-width="1.1"/>`);line([[x-9,y+12],[x+35,y+12]],'#647c7b',2);}
 const angle=(4+25*a)*Math.PI/180,shoulder=[111,225],hip=[111+105*Math.cos(angle),225-105*Math.sin(angle)],ank=[281,232],farAnk=[272,226],farHip=plus(hip,[-5,-5]),K=knee(hip,ank,85,88);
 add(`<defs><linearGradient id="bSkin" x1="0%" y1="0%" x2="25%" y2="100%"><stop stop-color="#f8d3b8"/><stop offset="1" stop-color="#c99276"/></linearGradient><linearGradient id="bShirt" x2="0%" y2="100%"><stop stop-color="#85bfb1"/><stop offset=".55" stop-color="#438c80"/><stop offset="1" stop-color="#286b63"/></linearGradient><linearGradient id="bPants" x2="0%" y2="100%"><stop stop-color="#8299ac"/><stop offset=".6" stop-color="#4b657a"/><stop offset="1" stop-color="#31475b"/></linearGradient><linearGradient id="bFar" x2="0%" y2="100%"><stop stop-color="#718b9c"/><stop offset="1" stop-color="#3b5165"/></linearGradient></defs><rect width="420" height="310" rx="16" fill="#f8fbfa"/><rect x="22" y="244" width="370" height="10" rx="5" fill="#b9d5c9"/>`);
 txt(14,20,'側面から見る・仰向け','#526e68',12,'start');
 txt(406,20,'頭・肩・足裏を固定','#526e68',12,'end');
 // Far foot and leg, followed by torso and near leg. Both soles remain on the mat.
 foot(farAnk,true);leg(farHip,farAnk,true);
 const u=unit(sub(hip,shoulder)),n=[-u[1],u[0]],q=(x,y)=>plus(plus(shoulder,scale(u,x)),scale(n,y));
 add(`<path d="M${pt(q(-8,-12))} Q${pt(q(9,-27))} ${pt(q(28,-23))} Q${pt(q(48,-21))} ${pt(q(66,-15))} Q${pt(q(85,-14))} ${pt(q(98,-16))} L${pt(q(113,4))} Q${pt(q(111,22))} ${pt(q(87,19))} Q${pt(q(52,13))} ${pt(q(23,17))} Q${pt(q(0,22))} ${pt(q(-8,10))}Z" fill="url(#bShirt)" stroke="${ink}" stroke-width="1.4"/>`);
 line([q(18,-19),q(31,-14),q(47,-17)],'#abd7cb',1.5);
 add(`<path d="M${pt(q(88,-17))} Q${pt(q(109,-22))} ${pt(q(121,-6))} Q${pt(q(128,13))} ${pt(q(111,21))} L${pt(q(90,18))}Z" fill="url(#bPants)" stroke="${ink}" stroke-width="1.2"/>`);
 leg(hip,ank,false);foot(ank,false);
 // Neck stays attached to shoulder; back of skull is on the floor and nose points upward.
 add('<path d="M83 222 Q92 221 100 218 L115 227 Q105 241 88 238Z" fill="url(#bSkin)" stroke="#a5725b" stroke-width="1"/>');
 add(`<g transform="translate(68 224) rotate(-90)"><path d="M-18 13 L-16 27 L7 27 L14 14" fill="url(#bSkin)" stroke="#a5725b" stroke-width=".8"/><path d="M-19 11 Q-25-3-21-18 Q-17-28-3-27 Q9-28 14-17 Q20-11 19-5 L20 0 L25 5 Q26 8 19 10 L19 14 L16 17 Q18 21 10 22 Q2 23-5 19 L-11 19Z" fill="url(#bSkin)" stroke="#9a6c58" stroke-width="1.1"/><path d="M-19 15 Q-26 6-23-13 Q-22-26-5-28 Q11-28 15-17 Q5-21-1-13 Q-9-6-11 9 L-12 17Z" fill="#453832"/><ellipse cx="-2" cy="7" rx="4.5" ry="6" fill="#dca88a" stroke="#ad765e" stroke-width=".7"/><path d="M-3 5 Q1 3 0 10 M11-6 Q15-8 18-5 M13-2 Q15 0 18-2 M16 13 L19 13" fill="none" stroke="#714e42" stroke-width="1.2" stroke-linecap="round"/></g>`);
 // Arm rests on the mat. Fixed shoulder, elbow and hand; no floating forearm.
 tapered([114,227],[151,235],9,6,'url(#bSkin)');tapered([151,235],[190,237],6,4.5,'url(#bSkin)');
 add('<path d="M188 232 Q201 230 209 235 Q215 238 210 242 L190 242Z" fill="url(#bSkin)" stroke="#a5725b" stroke-width=".8"/><path d="M198 236 L209 237 M198 239 L207 240" stroke="#b17b64" stroke-width=".8" stroke-linecap="round"/>');
 // Reference guides: planted contact points and body alignment at top.
 for(const [x,y] of [[68,248],[110,248],[295,248]])add(`<circle cx="${x}" cy="${y}" r="3.5" fill="#318374"/>`);
 if(a>.90)line([shoulder,hip,K],'#c88638',1.5,'5 4');
 if(work&&j!==1){const x=220,y1=213,y2=156,from=j===0?y1:y2,to=j===0?y2:y1;line([[x,from],[x,to]],'#b56b29',3);line([[x-6,to+(j===0?9:-9)],[x,to],[x+6,to+(j===0?9:-9)]],'#b56b29',3);}
 txt(63,133,'顔は天井へ','#315e59',13);line([[63,140],[75,185]],'#82a79a');
 txt(182,80,'お尻を持ち上げる','#a25520',14);line([[182,88],[hip[0]-5,hip[1]-18]],'#b99a7a');
 txt(328,118,'膝を曲げる','#315e59',12);line([[320,124],[K[0]+12,K[1]-7]],'#82a79a');
 txt(210,280,'後頭部・肩・足裏は床から離さない','#315e59',13);
 txt(210,300,'腰を反らさず、肩から膝が自然につながる範囲で',ink,12);
 return out.join('');
}

function studioFigure(p,elapsed){
 const id=p.id,j=p.j??0,work=p.kind==='work',f=Math.max(0,Math.min(1,elapsed/(p.sec||1))),smooth=f*f*(3-2*f),a=work?(j===0?smooth:j===1?1:1-smooth):0;
 const C={bg:'url(#studioBackdrop9)',mat:'#DBDDD4',edge:'#BDC6BA',shirt:'url(#studioTop9)',shirtLight:'#D9E2D4',pants:'url(#studioLeg9)',far:'#77817D',accent:'url(#studioActive9)',skin:'url(#studioSkin9)',skinFar:'#BE967F',hair:'#343B37',ink:'#34443E'};
 const s=[],add=x=>s.push(x),n=v=>Math.round(v*100)/100,pt=q=>q.map(n).join(','),plus=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,t)=>a.map(v=>v*t),unit=a=>mul(a,1/(Math.hypot(...a)||1)),dot=(a,b)=>a.reduce((sum,v,i)=>sum+v*b[i],0),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],mix=(a,b,t)=>plus(a,mul(sub(b,a),t));
 const path=(d,fill,stroke='none',w=1)=>add(`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`);
 const line=(q,c,w=1.5,opacity=1,dash='')=>add(`<polyline points="${q.map(pt).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${opacity}" ${dash?`stroke-dasharray="${dash}"`:''}/>`);
 const ellipse=(x,y,rx,ry,c)=>add(`<ellipse cx="${n(x)}" cy="${n(y)}" rx="${rx}" ry="${ry}" fill="${c}"/>`);
 const text=(x,y,t,color=C.ink,size=12,anchor='middle',weight=500)=>add(`<text x="${x}" y="${y}" fill="${color}" font-size="${size}" text-anchor="${anchor}" font-weight="${weight}" font-family="system-ui,sans-serif">${t}</text>`);
 // Each segment is a smooth tapered contour, not a stick or outlined joint.
 function seg(A,B,r1,r2,col){
   const u=unit(sub(B,A)),v=[-u[1],u[0]],q=(p,r)=>plus(p,mul(v,r)),a=q(A,r1),b=q(B,r2),c=q(B,-r2),d=q(A,-r1);
   path(`M${pt(a)} C${pt(q(mix(A,B,.26),r1*1.03))} ${pt(q(mix(A,B,.77),r2*1.1))} ${pt(b)} Q${pt(plus(B,mul(u,r2)))} ${pt(c)} C${pt(q(mix(A,B,.77),-r2*1.1))} ${pt(q(mix(A,B,.26),-r1*1.03))} ${pt(d)} Q${pt(sub(A,mul(u,r1)))} ${pt(a)}Z`,col);
 }
 function body(A,B,back=false){
   const u=unit(sub(B,A)),v=[-u[1],u[0]],q=(x,y)=>pt(plus(plus(A,mul(u,x)),mul(v,y))),L=Math.hypot(...sub(B,A));
   path(`M${q(-8,-15)} Q${q(0,-24)} ${q(22,-23)} C${q(43,-22)} ${q(L-37,-17)} ${q(L-15,-16)} Q${q(L+6,-19)} ${q(L+13,0)} Q${q(L+8,19)} ${q(L-13,19)} C${q(L-37,17)} ${q(38,16)} ${q(20,20)} Q${q(-5,23)} ${q(-8,8)}Z`,C.shirt);
   path(`M${q(L-16,-16)} Q${q(L+5,-21)} ${q(L+16,-7)} L${q(L+19,9)} Q${q(L+7,23)} ${q(L-16,19)}Z`,C.pants);
   line([plus(A,mul(v,-15)),plus(plus(A,mul(u,22)),mul(v,-14))],C.shirtLight,1.2,.9);
 }
 function arm(A,B,D,far=false){const c=far?C.skinFar:C.skin;seg(A,B,8,6,c);seg(B,D,6,4.5,c);ellipse(D[0],D[1],6,4.8,c);}
 function leg(H,K,T,col,toe){seg(H,K,14,10,col);seg(K,T,10,6.6,col);seg(T,toe,6.7,5.5,'#FBF8F0');line([mix(H,K,.22),mix(H,K,.80)],'#FFFFFF',1,.18);}
 function head(x,y,kind){
  add(`<g transform="translate(${x} ${y}) rotate(-90)">`);
  if(kind==='front'){
    ellipse(-13,-21,9,9,C.hair);ellipse(-1,-1,18,22,C.hair);
    path('M-12 8 L-11 24 L11 24 L12 8Z',C.skin);
    path('M-15 -11 Q0 -20 15 -10 L16 4 Q15 17 0 20 Q-15 17 -16 4Z',C.skin);
    path('M-18 -5 Q-19 -22 0 -23 Q19 -22 19 -4 Q7 -7 1 -14 Q-7 -5 -18 -5Z',C.hair);
    ellipse(-6,2,1.25,1.3,C.hair);ellipse(6,2,1.25,1.3,C.hair);
    path('M-3 13 Q0 15 3 13','none','#9B6F5C',1.1);
  }else{
    path('M-10 12 L-10 27 L10 27 L15 12Z',C.skin);
    path('M-17 13 Q-24 3 -22 -12 Q-19 -24 -5 -25 Q10 -25 16 -13 L18 -4 L24 2 Q25 5 18 7 L18 12 Q17 20 7 20 Q-2 21 -10 17Z',C.skin);
    ellipse(-17,-19,8,8,C.hair);path('M-17 15 Q-26 3 -22 -13 Q-20 -26 -5 -27 Q12 -27 17 -13 Q5 -18 0 -9 Q-9 -5 -10 12Z',C.hair);
    ellipse(-1,6,3.7,5.1,C.skinFar);path('M11 -3 Q14 -1 17 -3','none',C.hair,1.3);
  }
  add('</g>');
 }
 function arrow(A,B){const u=unit(sub(B,A)),v=[-u[1],u[0]],q=plus(B,mul(u,-7));line([A,B],'#A26F55',1.8,.9);line([plus(q,mul(v,4)),B,plus(q,mul(v,-4))],'#A26F55',1.8,.9);}
 add(`<defs><linearGradient id="studioBackdrop9" x1="0%" y1="0%" x2="100%" y2="100%"><stop stop-color="#FBFAF6"/><stop offset="1" stop-color="#EBEEE7"/></linearGradient><linearGradient id="studioTop9" x1="0%" y1="0%" x2="10%" y2="100%"><stop stop-color="#ABB8A5"/><stop offset="1" stop-color="#708675"/></linearGradient><linearGradient id="studioLeg9" x1="0%" y1="0%" x2="10%" y2="100%"><stop stop-color="#53635D"/><stop offset="1" stop-color="#34443E"/></linearGradient><linearGradient id="studioActive9" x1="0%" y1="0%" x2="10%" y2="100%"><stop stop-color="#C39C81"/><stop offset="1" stop-color="#A4755C"/></linearGradient><linearGradient id="studioSkin9" x1="0%" y1="0%" x2="25%" y2="100%"><stop stop-color="#F1CFB4"/><stop offset="1" stop-color="#C99A80"/></linearGradient><radialGradient id="studioHalo9"><stop stop-color="#FFFFFF" stop-opacity=".72"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></radialGradient></defs><rect width="420" height="310" rx="22" fill="${C.bg}"/><ellipse cx="210" cy="156" rx="182" ry="117" fill="url(#studioHalo9)"/><path d="M34 76 H386" stroke="#D7DCD3" stroke-width=".8"/>`);
 text(23,26,'S T U D I O  /  M O V E', '#748477',9,'start',550);
 text(397,26,id==='bridge'?'仰向け':'横向き', '#748477',11,'end',500);
 if(id==='bridge'){
   const shoulder=[111,223],angle=(3+27*a)*Math.PI/180,hip=plus(shoulder,[104*Math.cos(angle),-104*Math.sin(angle)]),ank=[294,235],ank2=[283,229];
   function k(H,T){const d=Math.hypot(...sub(T,H)),u=unit(sub(T,H)),L=84,M=85,x=(L*L-M*M+d*d)/(2*d);return plus(plus(H,mul(u,x)),mul([u[1],-u[0]],Math.sqrt(Math.max(0,L*L-x*x))));}
   const K=k(hip,ank),H2=plus(hip,[-6,-5]),K2=k(H2,ank2);
   ellipse(208,253,171,6,'#D7DCD3');path('M25 244 H382 Q388 244 388 249 V251 H25Z',C.mat);
   leg(H2,K2,ank2,C.far,[ank2[0]+24,ank2[1]+7]);body(shoulder,hip);leg(hip,K,ank,C.pants,[ank[0]+26,ank[1]+6]);head(71,222,'profile');
   arm([114,224],[153,235],[199,238]);
   if(work&&j!==1){const y=hip[1]-25;arrow([hip[0]+2,y+(j===0?13:-13)],[hip[0]+2,y+(j===0?-18:18)]);}
   text(210,282,'頭・肩・足裏をマットにつけたまま',C.ink,13);
 }else{
   const clam=id==='clam',flip=p.side==='右脚';
   // Anatomical axes: +x toward feet, +y toward ceiling, +z toward chest/anterior.
   const project=([x,y,z])=>[x-.58*z,222-y+.50*z];
   const lh=[187,13,0],uh=[187,42,0],heel=[276,13,-6];
   function flex(H,T,ang){const d=Math.hypot(...sub(T,H)),u=unit(sub(T,H)),L=73,M=72,k=(L*L-M*M+d*d)/(2*d),r=Math.sqrt(Math.max(0,L*L-k*k)),v=unit(sub([0,0,1],mul(u,dot([0,0,1],u)))),w=unit(cross(v,u));return plus(plus(H,mul(u,k)),plus(mul(v,r*Math.cos(ang)),mul(w,r*Math.sin(ang))));}
   const lk=flex(lh,heel,0),uk=clam?flex(uh,heel,.10+.75*a):plus(uh,[74*Math.cos(a*Math.PI/6),74*Math.sin(a*Math.PI/6),0]),ut=clam?heel:plus(uh,[145*Math.cos(a*Math.PI/6),145*Math.sin(a*Math.PI/6),0]);
   const L=project(lh),H=project(uh),K=project(uk),T=project(ut);
   add(`<g${flip?' transform="translate(420 0) scale(-1 1)"':''}>`);
   ellipse(219,262,165,7,'#D7DCD3');path('M30 219 H344 L398 259 H76Z',C.mat);path('M76 259 H398 V263 H76Z',C.edge);
   leg(L,project(lk),project(heel),C.far,project(plus(heel,[0,0,21])));
   arm([104,213],[76,232],[38,232],true);
   body([109,194],[187,196]);head(76,200,'front');
   leg(H,K,T,C.accent,project(plus(ut,[0,0,21])));
   seg([111,184],[126,199],10,8,C.shirt);arm([126,199],[145,218],[158,243]);
   if(work&&j!==1){const q=clam?K:T,x=q[0]+(clam?31:17),dy=j===0?-1:1;arrow([x,q[1]-dy*9],[x,q[1]+dy*22]);}
   if(clam)ellipse(project(heel)[0],project(heel)[1],3.6,3.6,'#F4D7AE');
   add('</g>');
   text(210,282,clam?'踵を合わせ、骨盤を動かさず膝を開く':'下の膝は前方に曲げ、上の脚は伸ばす',C.ink,13);
 }
 const phase=work?(id==='clam'?(j===0?'開く':j===1?'キープ':'閉じる'):(j===0?'上げる':j===1?'キープ':'下ろす')):'開始姿勢';
 add('<rect x="152" y="41" width="116" height="29" rx="14.5" fill="#FFFFFF" fill-opacity=".88" stroke="#D8DDD3" stroke-width=".8"/>');
 text(210,60,phase,C.ink,12,'middle',550);
 return s.join('');
}
