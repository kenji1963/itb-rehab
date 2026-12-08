'use strict';
const FIGURE_VERSION='11.0';
function pictogramFigure(p,elapsed){
 const id=p.id,j=p.j??0,work=p.kind==='work',t=Math.max(0,Math.min(1,elapsed/(p.sec||1))),f=t*t*(3-2*t),a=work?(id==='band'?(j===0?f:1-f):id==='hike'?(j===0?f:j===1?1-f:0):id==='step'?(j===0?f:1-f):j===0?f:j===1?1:1-f):id==='balance'?1:0;
 const C={ink:'#253F3B',shirt:'#83A097',base:'#365752',far:'#9AADA5',active:'#BA765D',skin:'#D6AD93',hair:'#31443F',mat:'#E3E9E2',line:'#BAC9BD',bg:'#FAFAF7'};
 const S=[],add=v=>S.push(v),R=v=>Math.round(v*100)/100,pt=q=>q.map(R).join(','),sum=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,t)=>a.map(x=>x*t),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),unit=a=>mul(a,1/(Math.hypot(...a)||1)),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],mix=(a,b,t)=>sum(a,mul(sub(b,a),t));
 const path=(d,fill,stroke='none',w=1)=>add(`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`);
 const line=(q,c,w=2,opacity=1,dash='')=>add(`<polyline points="${q.map(pt).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${opacity}"${dash?' stroke-dasharray="'+dash+'"':''}/>`);
 const disk=(q,r,c)=>add(`<circle cx="${R(q[0])}" cy="${R(q[1])}" r="${r}" fill="${c}"/>`);
 const text=(x,y,v,c=C.ink,size=12,anchor='middle')=>add(`<text x="${x}" y="${y}" fill="${c}" font-family="system-ui,sans-serif" font-size="${size}" font-weight="550" text-anchor="${anchor}">${v}</text>`);
 function torso(A,B){const u=unit(sub(B,A)),v=[-u[1],u[0]],L=Math.hypot(...sub(B,A)),q=(x,y)=>pt(sum(sum(A,mul(u,x)),mul(v,y)));path(`M${q(-3,-17)} Q${q(5,-21)} ${q(19,-19)} Q${q(L*.6,-13)} ${q(L-4,-15)} Q${q(L+10,-14)} ${q(L+12,0)} Q${q(L+10,16)} ${q(L-5,17)} Q${q(L*.6,13)} ${q(20,18)} Q${q(-6,21)} ${q(-8,5)} Q${q(-9,-8)} ${q(-3,-17)}Z`,C.shirt);path(`M${q(L-16,-14)} Q${q(L+10,-19)} ${q(L+13,0)} Q${q(L+10,19)} ${q(L-16,16)}Z`,C.base);}
 function head(q,rot=0,profile=false){add(`<g transform="translate(${R(q[0])} ${R(q[1])}) rotate(${rot})">`);path('M-7 9 H7 V22 H-7Z',C.skin);if(profile){path('M-14 8 Q-19 0 -15 -12 Q-11 -19 -2 -19 Q11 -19 15 -8 L17 -2 L21 3 L16 5 L15 11 Q10 18 2 16 L-8 13Z',C.skin);path('M-13 12 Q-22 2 -16 -12 Q-11 -21 2 -20 Q13 -19 15 -9 Q4 -15 -5 -7 L-8 13Z',C.hair);path('M9 -3 L13 -3','none',C.hair,1.4);}else{disk([0,-2],18,C.hair);disk([-13,-15],6,C.hair);path('M-13 -8 Q0 -15 13 -8 V4 Q12 14 0 17 Q-12 14 -13 4Z',C.skin);path('M-14 -7 Q-15 -18 0 -18 Q14 -17 14 -7 Q4 -11 0 -13 Q-8 -6 -14 -7Z',C.hair);path('M-7 1 H-4 M4 1 H7','none',C.hair,1.3);}add('</g>');}
 function arm(A,B,D,far=false){const c=far?'#C4A18B':C.skin;line([A,B],c,11);line([B,D],c,8);disk(D,4.4,c);}
 // One continuous rounded lower-leg silhouette; the foot is a short, neutral extension, never a separate white block.
 function leg(H,K,T,toe,col,mark=false){line([H,K],col,19);line([K,T],col,14);line([T,toe],col,10);if(mark){disk(K,3.2,'#FAFAF7');disk(H,3.2,'#FAFAF7');}}
 function arrow(A,B){const u=unit(sub(B,A)),v=[-u[1],u[0]],q=sum(B,mul(u,-7));line([A,B],C.active,2);line([sum(q,mul(v,4)),B,sum(q,mul(v,-4))],C.active,2);}
 function knee2(H,T,L,M,sign=-1){const d0=Math.hypot(...sub(T,H)),d=Math.max(Math.abs(L-M)+.01,Math.min(L+M-.01,d0)),u=unit(sub(T,H)),x=(L*L-M*M+d*d)/(2*d);return sum(sum(H,mul(u,x)),mul([-u[1],u[0]],sign*Math.sqrt(Math.max(0,L*L-x*x))));}
 function knee3(H,T,angle){const L=72,M=70,d=Math.hypot(...sub(T,H)),u=unit(sub(T,H)),x=(L*L-M*M+d*d)/(2*d),r=Math.sqrt(Math.max(0,L*L-x*x)),v=unit(sub([0,0,1],mul(u,dot([0,0,1],u)))),w=unit(cross(v,u));return sum(sum(H,mul(u,x)),sum(mul(v,r*Math.cos(angle)),mul(w,r*Math.sin(angle))));}
 add(`<rect width="420" height="310" rx="20" fill="${C.bg}"/>`);
 const lying=['leg','clam','bridge'].includes(id),flip=p.side==='左脚'&& !lying || p.side==='右脚'&&(id==='leg'||id==='clam');
 text(20,25,'MOVEMENT / GUIDE','#798C81',10,'start');text(400,25,lying?(id==='bridge'?'仰向け':'横向き'):(['step','squat'].includes(id)?'側面':'正面'),'#798C81',11,'end');
 add(`<g${flip?' transform="translate(420 0) scale(-1 1)"':''}>`);
 if(id==='leg'||id==='clam'){
   const clam=id==='clam',project=([x,y,z])=>[x-.87*z,218-y+.37*z],L=[190,13,0],H=[190,40,0],heel=[274,12,-3],lk=knee3(L,heel,0),uk=clam?knee3(H,heel,.08+.77*a):sum(H,[73*Math.cos(a*Math.PI/6),73*Math.sin(a*Math.PI/6),0]),ut=clam?heel:sum(H,[143*Math.cos(a*Math.PI/6),143*Math.sin(a*Math.PI/6),0]);
   const mat=[[45,0,-20],[383,0,-20],[383,0,95],[45,0,95]].map(project); // widen leading edge so all contact points are on the mat
   const m=[[35,210],[389,210],[310,253],[16,253]];path(`M${m.map(pt).join(' L')}Z`,C.mat);
   const foot3=(v)=>project(sum(v,[0,0,20]));
   arm([106,209],[78,220],[44,219],true);
   leg(project(L),project(lk),project(heel),foot3(heel),C.far);
   torso([111,186],[190,188]);head([76,191],-90,false);
   leg(project(H),project(uk),project(ut),foot3(ut),C.active,true);
   arm([114,181],[136,207],[152,238]);
   if(work&&j!==1){const q=project(clam?uk:ut),x=Math.min(392,q[0]+27);arrow([x,q[1]+(j===0?14:-14)],[x,q[1]+(j===0?-17:17)]);}
   if(clam)disk(project(heel),3,'#E7D6C9');
 }else if(id==='bridge'){
   path('M27 238 H393 V244 H27Z',C.mat);
   const S0=[111,221],angle=(3+27*a)*Math.PI/180,H=sum(S0,[105*Math.cos(angle),-105*Math.sin(angle)]),T=[295,233],T2=[282,229],H2=sum(H,[-5,-5]),K=knee2(H,T,83,85),K2=knee2(H2,T2,83,85);
   leg(H2,K2,T2,sum(T2,[23,0]),C.far);torso(S0,H);leg(H,K,T,sum(T,[23,0]),C.base);head([72,218],-90,true);arm([111,220],[152,232],[196,232]);
   disk(H,3.7,C.active);if(work&&j!==1)arrow([H[0],H[1]-22+(j===0?10:-10)],[H[0],H[1]-22+(j===0?-20:20)]);
 }else{
   line([[40,250],[380,250]],C.line,1.5);
   const supportBar=(x)=>{line([[x,82],[x,250]],C.line,5);line([[x-14,82],[x+14,82]],C.line,5);};
   if(id==='band'){
     const move=work&&j===1?40*f:0,lead=work?(j===0?40*f:40):0,center=194+(move+lead)/2,H=[center,143],S0=[center,83],L=[center-16,143],R0=[center+16,143],A=[162+move,243],B=[226+lead,243],K=[mix(L,A,.5)[0],195],K2=[mix(R0,B,.5)[0],195];
     leg(L,K,A,sum(A,[0,3]),j===1&&work?C.active:C.base);leg(R0,K2,B,sum(B,[0,3]),j===1&&work?C.base:C.active);
     torso(S0,H);head([center,54]);arm([center-17,84],[center-32,110],[center-20,137]);arm([center+17,84],[center+32,110],[center+20,137]);line([[K[0],185],[K2[0],185]],'#BDA47A',6);
     if(work)arrow([center+38,265],[center+65,265]);
   }else if(id==='hike'||id==='balance'){
     const hike=id==='hike',hy=hike?133:145,S0=[206,hy-65],H=[206,hy+(hike?6*a:0)],L=[190,hy+(hike?13*a:0)],R0=[222,hy],A=[226,hike?220:243],B=[179,hike?218+13*a:219],K=[226,hy+43],K2=[178,hy+38+(hike?7*a:0)];
     if(hike)path('M200 227 H263 V250 H200Z',C.mat,C.line,1);supportBar(296);
     leg(L,K2,B,sum(B,[0,3]),C.far);leg(R0,K,A,sum(A,[0,3]),C.active,true);torso(S0,H);head([206,S0[1]-27]);arm([223,S0[1]+1],[260,83],[296,82]);arm([189,S0[1]+2],[174,S0[1]+35],[181,hy]);line([L,R0],C.ink,2,.6,'3 3');if(hike&&work&&j!==2)arrow([155,hy+(j===0?-10:22)],[155,hy+(j===0?22:-10)]);
   }else{
     const step=id==='step',A=[198,step?219:243],H=[198-22*a,A[1]-108+20*a],S0=[H[0]+13*a,H[1]-65],K=knee2(H,A,56,56,-1),B=[270,step?220+23*a:218+6*a],K2=knee2(sum(H,[5,0]),B,58,58,-1);
     if(step)path('M139 226 H237 V250 H139Z',C.mat,C.line,1);supportBar(319);
     leg(sum(H,[5,0]),K2,B,sum(B,[18,0]),C.far);leg(H,K,A,sum(A,[19,0]),C.active,true);torso(S0,H);head([S0[0]+4,S0[1]-27],0,true);arm(sum(S0,[6,4]),[S0[0]+42,S0[1]+19],[319,82]);if(work&&!(id==='squat'&&j===1))arrow([286,j===0?167:199],[286,j===0?199:167]);
   }
 }
 add('</g>');
 const notes={leg:'上の脚を伸ばす · 骨盤は固定',clam:'踵を合わせたまま · 膝を開く',bridge:'肩と足裏を床につけたまま',band:'膝とつま先を正面に',hike:'支持脚で骨盤を水平に戻す',balance:'骨盤を水平に · 支えを使う',step:'反対の踵をゆっくり床へ',squat:'膝とつま先を同じ向きに'};
 text(210,285,notes[id]||'痛みのない範囲で',C.ink,13);
 return S.join('');
}
function rehabFigure(p,elapsed){return pictogramFigure(p,elapsed)}
