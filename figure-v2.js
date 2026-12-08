'use strict';
function rehabFigure(p,elapsed){
 if(p.id==='leg'||p.id==='clam')return sideLyingFigure(p,elapsed);
 const f=Math.max(0,Math.min(1,elapsed/(p.sec||1))),id=p.id,work=p.kind==='work',hold=p.kind==='hold',j=p.j??0;
 const a=work?(id==='band'?(j===0?f:1-f):id==='hike'?(j===0?f:j===1?1-f:0):j===0?f:(id==='step'?1-f:j===1?1:1-f)):hold?1:0;
 const S=[],navy='#344c68',active='#e58a35',shirt='#36847c',skin='#e8b193',outline='#254a54';
 const add=x=>S.push(x), P=(x,y)=>[x,y], mix=(x,y,t)=>x+(y-x)*t;
 const path=(pts,c,w,opacity=1)=>add(`<polyline points="${pts.map(q=>q.map(v=>Math.round(v*100)/100).join(',')).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${opacity}"/>`);
 const oval=(x,y,rx,ry,c,stroke='none')=>add(`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" stroke="${stroke}" stroke-width="1.5"/>`);
 const dot=(q,r,c)=>oval(q[0],q[1],r,r,c);
 const label=(x,y,t,color=outline,size=13,anchor='middle')=>add(`<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="700" fill="${color}">${t}</text>`);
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
 const floor=252;add(`<rect x="0" y="0" width="420" height="310" rx="16" fill="#f7fbf9"/>`);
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
   leg(lh,lk,lank,j===1&&work?active:navy,-1);leg(rh,rk,rank,j===1&&work?navy:active,1);torso(h,s,[s[0],49],1,true);arm([s[0]-20,82],[s[0]-37,115],[s[0]-23,140]);arm([s[0]+20,82],[s[0]+37,115],[s[0]+23,140]);path([[lk[0],183],[rk[0],183]],'#d0a345',10);if(work)arrow(j===0?245:170,266,j===0?292:217,266);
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
