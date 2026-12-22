// Isometric illustrations for the services page. All geometry is drawn locally.
const palettes = [
  ['#d9cbff','#9072dd','#6247af','#f2eaff','#eee8ff'],
  ['#bce4ff','#629fd8','#3866a6','#e4f5ff','#e8f2ff'],
  ['#ffd9c4','#e99b82','#b95f65','#fff0df','#fff0e9']
];
const point=(x,y,z)=>[0.866*(x-y),0.40*(x+y)-z];
const coords=p=>p.map(n=>n.toFixed(2)).join(',');
const poly=(points,fill,stroke='none')=>'<polygon points="'+points.map(p=>coords(point(...p))).join(' ')+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width=".7" stroke-linejoin="round"/>';
const front=(x,y,z,w,h,fill)=>poly([[x,y,z],[x+w,y,z],[x+w,y,z+h],[x,y,z+h]],fill);
const top=(x,y,z,w,d,fill)=>poly([[x,y,z],[x+w,y,z],[x+w,y+d,z],[x,y+d,z]],fill);
function box(x,y,z,w,d,h,id){
 return poly([[x+w,y,z],[x+w,y+d,z],[x+w,y+d,z+h],[x+w,y,z+h]],'url(#'+id+'-side)')+
  front(x,y+d,z,w,h,'url(#'+id+'-front)')+
  top(x,y,z+h,w,d,'url(#'+id+'-top)');
}
function dot(x,y,z,r,fill){
 const pts=Array.from({length:24},(_,i)=>[x+Math.cos(i*Math.PI/12)*r,y,z+Math.sin(i*Math.PI/12)*r]);
 return poly(pts,fill);
}
function panel(id,x,y,z,w,h){
 return box(x,y,z,w,7,h,id)+front(x+4,y+7.2,z+4,w-8,h-8,'#f9f6ff')+
  front(x+4,y+7.4,z+h-12,w-8,8,'#b5a3df')+
  [0,1,2].map(i=>dot(x+9+i*5,y+7.6,z+h-8,1.35,'#fff')).join('');
}
function scene(kind,id){
 const b=(x,y,z,w,d,h)=>box(x,y,z,w,d,h,id);
 const base=b(-48,-35,-5,96,70,5);
 switch(kind){
  case 'website':
   return base+panel(id,-49,-13,8,98,64)+
    front(-39,-5.4,22,36,29,'#cbbcf4')+front(3,-5.4,43,32,4,'#7961b6')+
    front(3,-5.4,35,24,3,'#b5a5db')+front(3,-5.4,28,29,3,'#b5a5db')+
    front(3,-5.4,19,17,5,'#8567ce');
  case 'webapp':
   return base+panel(id,-48,-16,8,96,65)+front(-39,-8.5,18,16,36,'#b9caec')+
    [0,1,2].map(i=>front(-17+i*17,-8.5,42,13,12,'#c4b7f0')).join('')+
    [10,17,24,31].map((h,i)=>front(-16+i*11,-8.5,18,7,h-6,'#9177ce')).join('');
  case 'mobile':
   return base+b(-24,-12,5,48,10,77)+front(-20,-1.8,10,40,67,'#f7f4ff')+
    front(-11,-1.6,70,22,3,'#b9a4df')+front(-16,-1.6,45,32,19,'#b9a4df')+
    [0,1,2].map(i=>front(-16,-1.6,34-i*7,29-i*3,3,'#9b8fc5')).join('');
  case 'ai': {
   const core=b(-21,-21,2,42,42,14)+b(-14,-14,16,28,28,18);
   const pins=Array.from({length:4},(_,i)=>b(-19+i*12,-29,3,5,8,4)+b(21,-19+i*12,3,8,5,4)).join('');
   return base+pins+core+top(-8,-8,34.2,16,16,'#f9efff')+top(-4,-4,34.4,8,8,'#9d83dc');
  }
  case 'chat':
   return base+b(-43,-15,12,55,9,38)+front(-39,-5.8,17,47,28,'#f9f6ff')+
    [0,1,2].map(i=>dot(-30+i*13,-5.6,31,3,'#957bd0')).join('')+
    b(1,7,5,39,8,28)+front(5,15.2,10,31,18,'#e6dcff')+
    front(10,15.4,17,20,3,'#9278c8');
  case 'automation':
   return base+b(-37,-19,3,24,24,14)+b(11,10,3,24,24,14)+
    b(-13,-7,7,23,8,5)+b(3,-1,7,8,12,5)+
    top(-31,-13,17.2,12,12,'#f8eaff')+top(17,16,17.2,12,12,'#f8eaff');
  case 'software':
   return base+b(-37,-23,1,29,29,22)+b(-3,-23,1,29,29,22)+b(-19,9,1,29,29,22)+b(-20,-12,23,29,29,22);
  case 'design':
   return base+b(-42,-20,2,57,39,5)+b(-32,-15,7,54,38,5)+b(-21,-10,12,52,36,5)+
    top(-16,-5,17.2,17,24,'#f7e5df')+top(4,-5,17.2,20,11,'#af99e2')+top(4,9,17.2,20,10,'#e5c6f4');
  case 'api':
   return base+b(-42,-25,2,22,22,21)+b(20,13,2,22,22,21)+b(-20,-10,7,27,7,5)+
    b(0,-4,7,8,22,5)+b(7,11,7,14,7,5)+top(-37,-20,23.2,12,12,'#f8eaff')+
    top(25,18,23.2,12,12,'#f8eaff');
  default:return base;
 }
}
module.exports=function serviceArt(kind,index,focused=false){
 const id='svc-art-'+index, [light,mid,dark,shine,bg]=palettes[index%palettes.length];
 return '<div class="service-art art-tone-'+(index%3)+'" aria-hidden="true"><svg viewBox="'+(focused?'65 10 170 140':'0 0 300 160')+'" focusable="false">'+
  '<defs><linearGradient id="'+id+'-top" x2="1" y2="1"><stop stop-color="'+shine+'"/><stop offset="1" stop-color="'+light+'"/></linearGradient>'+
  '<linearGradient id="'+id+'-front" x2=".9" y2="1"><stop stop-color="'+light+'"/><stop offset=".55" stop-color="'+mid+'"/><stop offset="1" stop-color="'+dark+'"/></linearGradient>'+
  '<linearGradient id="'+id+'-side" x2="1" y2="1"><stop stop-color="'+mid+'"/><stop offset="1" stop-color="'+dark+'"/></linearGradient>'+
  '<radialGradient id="'+id+'-shadow"><stop stop-color="'+dark+'" stop-opacity=".28"/><stop offset="1" stop-color="'+dark+'" stop-opacity="0"/></radialGradient></defs>'+
  '<ellipse cx="150" cy="132" rx="70" ry="17" fill="url(#'+id+'-shadow)"/>'+
  '<g transform="translate(150 101) scale(.84)"><g class="art-float">'+scene(kind,id)+'</g></g></svg></div>';
};
