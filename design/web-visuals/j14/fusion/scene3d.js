/* GUANGYAN J14 — local, dependency-free 3D scene. Metric model units.
 * World axes X=4.8 m, Y=3.6 m, Z=2.7 m. True camera perspective (divide
 * by optical-axis depth); open near walls and face-depth sorting.
 * API: J143D.setView(azimuthDegrees, elevationDegrees); J143D.project([x,y,z]);
 */
(function(){
'use strict';
const L=4.8,W=3.6,H=2.7, TARGET=[L/2,W/2,H/2], DIST=13.5;
const DEG=Math.PI/180; let angle=225,pitch=32,cam;
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const sub=(a,b)=>a.map((x,i)=>x-b[i]); const add=(a,b)=>a.map((x,i)=>x+b[i]);
const mul=(a,s)=>a.map(x=>x*s);const f=n=>Number(n.toFixed(2)); const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const allCorners=[[0,0,0],[L,0,0],[L,W,0],[0,W,0],[0,0,H],[L,0,H],[L,W,H],[0,W,H]];
function calc(){
  let a=angle*DEG,p=pitch*DEG, D=[Math.cos(a)*Math.cos(p),Math.sin(a)*Math.cos(p),Math.sin(p)];
  let right=[-Math.sin(a),Math.cos(a),0],up=[-Math.cos(a)*Math.sin(p),-Math.sin(a)*Math.sin(p),Math.cos(p)];
  let eye=add(TARGET,mul(D,DIST));
  const raw=point=>{let rel=sub(point,TARGET),depth=DIST-dot(rel,D);return [dot(rel,right)/depth,-dot(rel,up)/depth]};
  let projected=allCorners.map(raw),rx=projected.map(p=>p[0]),ry=projected.map(p=>p[1]);
  const minx=Math.min(...rx),maxx=Math.max(...rx),miny=Math.min(...ry),maxy=Math.max(...ry);
  let scale=Math.min(748/(maxx-minx),462/(maxy-miny));
  cam={D,eye,right,up,scale,mx:(minx+maxx)/2,my:(miny+maxy)/2,raw,
    showX:D[0]<0?L:0,showY:D[1]<0?W:0};
}
function setView(a,p){
  if(Number.isFinite(Number(a)))angle=(Number(a)%360+360)%360;
  if(Number.isFinite(Number(p)))pitch=clamp(Number(p),18,56);
  calc();return getView();
}
function getView(){return {angle,pitch}}
function project(point){const r=cam.raw(point);return [f(460+(r[0]-cam.mx)*cam.scale),f(280+(r[1]-cam.my)*cam.scale)]}
const pt=p=>project(p).join(',');
const poly=(pts,attrs='')=>'<polygon points="'+pts.map(pt).join(' ')+'" '+attrs+'/>';
const path=(pts,attrs='')=>'<polyline points="'+pts.map(pt).join(' ')+'" '+attrs+'/>';
function line(a,b,attrs=''){let p=project(a),q=project(b);return '<line x1="'+p[0]+'" y1="'+p[1]+'" x2="'+q[0]+'" y2="'+q[1]+'" '+attrs+'/>'}
function planeY(x0,x1,z0,z1,y,attr){return poly([[x0,y,z0],[x1,y,z0],[x1,y,z1],[x0,y,z1]],attr)}
function planeX(y0,y1,z0,z1,x,attr){return poly([[x,y0,z0],[x,y1,z0],[x,y1,z1],[x,y0,z1]],attr)}
function planeZ(x0,x1,y0,y1,z,attr){return poly([[x0,y0,z],[x1,y0,z],[x1,y1,z],[x0,y1,z]],attr)}
function depth(p){return dot(sub(p,cam.eye),mul(cam.D,-1))}
const centroid=pts=>pts.reduce((a,p)=>a.map((v,i)=>v+p[i]/pts.length),[0,0,0]);
const faces=[];
function box(x,y,z,w,d,h,style,edge='#697376'){
  const p=[x,y,z],q=[x+w,y,z],r=[x+w,y+d,z],s=[x,y+d,z],t=[x,y,z+h],u=[x+w,y,z+h],v=[x+w,y+d,z+h],k=[x,y+d,z+h];
  let specs=[[[p,q,u,t],[0,-1,0],style.front||style.side],
   [[q,r,v,u],[1,0,0],style.right||style.side],
   [[r,s,k,v],[0,1,0],style.back||style.side],
   [[s,p,t,k],[-1,0,0],style.left||style.side],
   [[t,u,v,k],[0,0,1],style.top||style.side]];
  for(let [pts,n,fill] of specs){let c=centroid(pts);if(dot(sub(cam.eye,c),n)>1e-9)faces.push({depth:depth(c),str:poly(pts,'fill="'+fill+'" stroke="'+edge+'" stroke-width=".64" vector-effect="non-scaling-stroke" stroke-linejoin="round"')})}
}
function faceDeco(pts,n,attr) {const c=centroid(pts);if(dot(sub(cam.eye,c),n)>0)faces.push({depth:depth(c)-.006,str:poly(pts,attr)})}
function decorLine(pts,n,attrs) {const c=centroid(pts);if(dot(sub(cam.eye,c),n)>0)faces.push({depth:depth(c)-.012,str:path(pts,attrs)})}
function markup(){
 const floor=[[0,0,0],[L,0,0],[L,W,0],[0,W,0]], bottom=floor.map(p=>[p[0],p[1],-.09]);
 let s='<defs>'+
 '<linearGradient id="j14c-bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#eef4f6"/><stop offset=".52" stop-color="#f8fafb"/><stop offset="1" stop-color="#e1ebee"/></linearGradient>'+
 '<linearGradient id="j14c-floor" x1=".14" y1="0" x2=".8" y2="1"><stop stop-color="#d5c2a8"/><stop offset=".54" stop-color="#e8d9bf"/><stop offset="1" stop-color="#c2ac8e"/></linearGradient>'+
 '<linearGradient id="j14c-wallX" x1="0" y1="0" x2="1" y2=".75"><stop stop-color="#f2f4f0"/><stop offset=".65" stop-color="#e1e6e2"/><stop offset="1" stop-color="#ccd7d5"/></linearGradient>'+
 '<linearGradient id="j14c-wallY" x1=".1" y1="0" x2=".9" y2="1"><stop stop-color="#ffffff"/><stop offset=".52" stop-color="#f3f2e9"/><stop offset="1" stop-color="#dbded6"/></linearGradient>'+
 '<linearGradient id="j14c-glass" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#e2f2f5"/><stop offset=".52" stop-color="#c8dfe1"/><stop offset=".55" stop-color="#dbecee"/><stop offset="1" stop-color="#a9c7d0"/></linearGradient>'+
 '<linearGradient id="j14c-oak" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#c9a47e"/><stop offset=".45" stop-color="#b3906c"/><stop offset="1" stop-color="#876b52"/></linearGradient>'+
 '<linearGradient id="j14c-oakTop" x1="0" y1="0" x2=".85" y2="1"><stop stop-color="#e3c8a7"/><stop offset="1" stop-color="#b79975"/></linearGradient>'+
 '<linearGradient id="j14c-cushion" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#a8b8b3"/><stop offset="1" stop-color="#778e8b"/></linearGradient>'+
 '<radialGradient id="j14c-shadow" cx=".5" cy=".5" r=".5"><stop stop-color="#536b72" stop-opacity=".25"/><stop offset="1" stop-color="#536b72" stop-opacity="0"/></radialGradient>'+
 '<filter id="j14c-blur"><feGaussianBlur stdDeviation="9"/></filter>'+
 '<pattern id="j14c-grid" width="26" height="26" patternUnits="userSpaceOnUse"><path d="M26 0H0V26" stroke="#577586" stroke-opacity=".075" fill="none"/></pattern>'+
 '<clipPath id="j14c-fclip">'+poly(floor)+'</clipPath></defs>';
 s+='<rect width="920" height="565" fill="url(#j14c-bg)"/><rect width="920" height="565" fill="url(#j14c-grid)"/>';
 const center=project([L/2,W/2,-.13]);s+='<ellipse cx="'+center[0]+'" cy="'+(center[1]+52)+'" rx="350" ry="110" fill="url(#j14c-shadow)"/>';
 // Cutaway floor block. Show the two nearest vertical thickness faces.
 for(let i=0;i<4;i++){let j=(i+1)%4,n=[[0,-1,0],[1,0,0],[0,1,0],[-1,0,0]][i];if(dot(n,cam.D)>0)s+=poly([floor[i],floor[j],bottom[j],bottom[i]],'fill="#8a9b9e" stroke="#657e87" stroke-width=".8"')}
 s+=poly(floor,'fill="url(#j14c-floor)" stroke="#8f9e9e" stroke-width="1.4" stroke-linejoin="round"');
 // Repeating real-world floorboard spacing; alternate length stagger, restrained grain.
 s+='<g clip-path="url(#j14c-fclip)">';
 for(let iy=0;iy<18;iy++){
   let ya=iy*.2,yb=Math.min(W,ya+.2);
   for(let j=-2;j<6;j++){
     let xa=j*.97+(iy%4)*.235,xb=xa+.97;
     if(xb>0&&xa<L){let u=Math.max(0,xa),v=Math.min(L,xb);let op=[.04,.08,.02,.06][(j+iy+12)%4];s+=planeZ(u,v,ya,yb,.002,'fill="#906c48" fill-opacity="'+op+'" stroke="#917755" stroke-opacity=".28" stroke-width=".6"');}
   }
 }
 // Subtle daylight patch is world-space so it rotates with the model.
 s+=poly([[.25,2.38,.006],[2.05,2.38,.006],[2.75,1.10,.006],[.95,1.10,.006]],'fill="#fff5c8" opacity=".20"');
 s+='</g>';
 // Show the two far walls. All metric dimensions remain intact even in cutaway.
 let X=cam.showX,Y=cam.showY;
 let nx=X===L?-1:1,ny=Y===W?-1:1;
 const wallX=planeX(0,W,0,H,X,'fill="url(#j14c-wallX)" stroke="#a2afad" stroke-width="1.4" stroke-linejoin="round"');
 const wallY=planeY(0,L,0,H,Y,'fill="url(#j14c-wallY)" stroke="#a4b0ae" stroke-width="1.4" stroke-linejoin="round"');
 const wallParts=[{d:depth([X,W/2,H/2]),html:wallX},{d:depth([L/2,Y,H/2]),html:wallY}].sort((a,b)=>b.d-a.d);
 s+=wallParts.map(p=>p.html).join('');
 // Slightly thicker capped exterior edges, without fake extra measured volume.
 s+=planeX(0,W,H,H+.035,X,'fill="#82969b" opacity=".72"');
 s+=planeY(0,L,H,H+.035,Y,'fill="#82969b" opacity=".72"');
 s+=planeX(0,W,.02,.095,X+nx*.008,'fill="#92a5a7" opacity=".9"');
 s+=planeY(0,L,.02,.095,Y+ny*.008,'fill="#92a5a7" opacity=".9"');
 s+=line([X,Y,.095],[X,Y,H],'stroke="#879b9c" stroke-width=".75" opacity=".6"');
 // The window occupies a fixed part of the y=3.6 wall only; never moves with the camera.
 if(Y===W) {
   s+=planeY(.43,2.16,.94,2.40,W-.006,'fill="#849a9e" opacity=".28"');
   s+=planeY(.47,2.12,.99,2.36,W-.009,'fill="#f9fcfa" stroke="#a0b0ae" stroke-width=".7"');
   s+=planeY(.55,2.04,1.07,2.28,W-.012,'fill="url(#j14c-glass)" stroke="#96b0b2" stroke-width=".65"');
   s+=planeY(1.27,1.32,1.07,2.28,W-.014,'fill="#e8efed"');
   s+=planeY(.55,2.04,1.65,1.70,W-.014,'fill="#e6eeec"');
   s+=poly([[.40,W-.11,.96],[2.20,W-.11,.96],[2.20,W-.007,.96],[.40,W-.007,.96]],'fill="#e6e7dd" stroke="#b9c6c1" stroke-width=".6"');
 }
 // A restrained architectural wall painting on x=4.8.
 if(X===L){
   s+=planeX(1.90,3.17,1.33,2.06,L-.006,'fill="#a8aaa0" opacity=".22"');
   s+=planeX(1.98,3.10,1.37,2.02,L-.011,'fill="#8b8980" stroke="#777e78" stroke-width=".7"');
   s+=planeX(2.04,3.04,1.43,1.96,L-.015,'fill="#e6e8dc"');
   s+=poly([[L-.016,2.04,1.49],[L-.016,2.37,1.80],[L-.016,2.58,1.60],[L-.016,3.04,1.90],[L-.016,3.04,1.43],[L-.016,2.04,1.43]],'fill="#a2b1ac"');
 }
 // Room-model furnishing contact shadows. Cabinet and seating are physical boxes.
 s+=planeZ(.52,2.14,2.83,3.47,.011,'fill="#5f6458" opacity=".16" filter="url(#j14c-blur)"');
 s+=planeZ(3.40,4.43,1.64,2.72,.011,'fill="#3d575a" opacity=".14" filter="url(#j14c-blur)"');
 faces.length=0;
 const wood={front:'url(#j14c-oak)',side:'#967657',top:'url(#j14c-oakTop)',back:'#9d8060'};
 const leg={side:'#485052',top:'#657072'};
 for(let xx of [.62,1.97])for(let yy of [2.83,3.27])box(xx,yy,0,.065,.065,.13,leg,'#5f615a');
 box(.55,2.77,.12,1.55,.59,.61,wood,'#897558');
 box(.51,2.73,.73,1.63,.67,.045,wood,'#88735b');
 // Cabinet fronts and handles on fixed front side y=2.77.
 for(let z=.23;z<.72;z+=.17){
   faceDeco([[.59,2.758,z],[2.06,2.758,z],[2.06,2.758,z+.125],[.59,2.758,z+.125]],[0,-1,0],'fill="#bd9872" stroke="#836b54" stroke-width=".75"');
   decorLine([[1.19,2.748,z+.082],[1.46,2.748,z+.082]],[0,-1,0],'fill="none" stroke="#4d5150" stroke-width="2.7" stroke-linecap="round"');
 }
 box(1.70,2.95,.775,.22,.22,.17,{side:'#b6c2bc',top:'#dde2d9'},'#9ca9a2');
 // Two closed books.
 box(.66,2.94,.775,.33,.22,.047,{side:'#5a7579',top:'#8ea4a4'},'#657f81');
 box(.70,2.99,.822,.25,.17,.035,{side:'#c2b8a1',top:'#ede5d0'},'#a6a58f');
 const seat={front:'#728a88',side:'#849b97',top:'url(#j14c-cushion)',back:'#9aadaa'};
 for(let xx of [3.55,4.20])for(let yy of [1.84,2.47])box(xx,yy,0,.063,.063,.20,leg);
 box(3.49,1.79,.20,.84,.77,.15,{side:'#5a716e',top:'#728784'},'#607674');
 box(3.52,1.82,.35,.78,.71,.22,seat,'#67817d');
 box(3.51,2.43,.52,.80,.13,.52,seat,'#66807d');
 box(3.49,1.79,.52,.11,.74,.13,seat,'#67817d');
 box(4.22,1.79,.52,.11,.74,.13,seat,'#67817d');
 s+=faces.sort((a,b)=>b.depth-a.depth).map(x=>x.str).join('');
 // Open wall footprints remain visible as restrained cutaways, not solid walls.
 for(let i=0;i<4;i++){const j=(i+1)%4,n=[[0,-1,0],[1,0,0],[0,1,0],[-1,0,0]][i];if(dot(cam.D,n)>0)s+=line(floor[i],floor[j],'stroke="#647e88" stroke-opacity=".62" stroke-width="2" stroke-dasharray="8 5" stroke-linecap="round"')}
 // Compact camera triad and fixed explanatory footer, separate from parent overlays.
 const o=[75,484],ftri=p=>{const r=cam.raw(add(TARGET,p)),q=cam.raw(TARGET);return [f(o[0]+(r[0]-q[0])*650),f(o[1]+(r[1]-q[1])*650)]};
 s+='<g font-family="Arial,sans-serif" font-size="11" font-weight="700">';
 for(let [v,col,l] of [[[.52,0,0],'#be7543','X'],[[0,.52,0],'#328aad','Y'],[[0,0,.52],'#418b77','Z']]){const q=ftri(v);s+='<line x1="'+o[0]+'" y1="'+o[1]+'" x2="'+q[0]+'" y2="'+q[1]+'" stroke="'+col+'" stroke-width="2" stroke-linecap="round"/><text x="'+(q[0]+5)+'" y="'+(q[1]-4)+'" fill="'+col+'">'+l+'</text>'}
 s+='<circle cx="'+o[0]+'" cy="'+o[1]+'" r="2.5" fill="#6c8187"/><text x="29" y="539" fill="#607786" font-size="9" letter-spacing="1.2">3D CAMERA / CUTAWAY</text></g>';
 return s;
}
calc(); window.J143D={project,markup,setView,getView};
})();
