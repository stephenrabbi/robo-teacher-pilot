// Original vector sketches rendered locally; no network requests or imported art.
// The sketches illustrate worked examples, not fabrication-ready engineering drawings.
const descriptions={
 'p19-ss1-drawing-2':'Two horizontal edges: actual 60 mm, drawing 30 mm, scale 1:2.',
 'p19-ss1-drawing-5':'A circle with centre O, radius 15 mm and diameter 30 mm.',
 'p19-ss1-drawing-6':'A rectangle with adjacent perpendicular edges and opposite parallel edges.',
 'p19-ss2-drawing-1':'Three separate orthographic views of a 60 by 40 by 20 mm rectangular block: front 60 by 20, top 60 by 40, side 40 by 20. Layout is illustrative, not a projection convention.',
 'p19-ss2-drawing-6':'Six equal squares connected as a cross-shaped cube net.',
 'p19-ss3-drawing-2':'A circle with radius OP meeting a vertical tangent at P at 90 degrees.'
};
export function drawingForStep(lessonId,position){return position===1&&Object.hasOwn(descriptions,lessonId)?{id:lessonId,description:descriptions[lessonId]}:null}
export function paintDrawing(ctx,id){
 if(!Object.hasOwn(descriptions,id)||!ctx)return false;
 ctx.clearRect(0,0,320,200);ctx.fillStyle='#fff';ctx.fillRect(0,0,320,200);
 ctx.strokeStyle='#174e49';ctx.fillStyle='#18343a';ctx.lineWidth=2;ctx.font='13px system-ui, sans-serif';ctx.textAlign='center';
 const line=(x1,y1,x2,y2)=>{ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke()};
 const label=(s,x,y)=>ctx.fillText(s,x,y);
 const circle=(x,y,r)=>{ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.stroke()};
 const rect=(x,y,w,h)=>ctx.strokeRect(x,y,w,h);
 const dim=(x1,y,x2,caption)=>{line(x1,y,x2,y);line(x1,y-5,x1,y+5);line(x2,y-5,x2,y+5);label(caption,(x1+x2)/2,y-9)};
 switch(id){
 case 'p19-ss1-drawing-2':
  label('Actual: 60 mm',160,35);line(40,55,280,55);dim(40,75,280,'60 mm');
  label('Drawing: 30 mm',160,118);line(100,138,220,138);dim(100,158,220,'30 mm');
  label('Scale 1:2',160,190);break;
 case 'p19-ss1-drawing-5':
  circle(160,100,70);line(90,100,230,100);label('O',160,93);label('15 mm',195,86);
  dim(90,183,230,'diameter 30 mm');break;
 case 'p19-ss1-drawing-6':
  rect(68,45,184,100);rect(68,45,14,14);label('90°',99,68);
  label('Opposite horizontal edges parallel',160,174);break;
 case 'p19-ss2-drawing-1':
  label('Front',75,23);rect(15,36,120,40);label('60 × 20',75,94);
  label('Side',230,23);rect(190,36,80,40);label('40 × 20',230,94);
  label('Top',75,111);rect(15,116,120,80);label('60 × 40',235,159);label('separate views',235,178);break;
 case 'p19-ss2-drawing-6':
  for(const [x,y] of [[1,0],[0,1],[1,1],[2,1],[3,1],[1,2]])rect(64+48*x,20+48*y,48,48);
  label('Six equal square faces',160,187);break;
 case 'p19-ss3-drawing-2':
  circle(132,97,65);line(132,97,197,97);line(197,12,197,182);rect(184,84,13,13);
  label('O',132,115);label('P',208,104);label('90°',170,83);label('Tangent',243,34);break;
 }
 return true;
}
export function showDrawing(canvas,lessonId,position){
 const diagram=drawingForStep(lessonId,position);
 canvas.hidden=!diagram;
 if(!diagram){canvas.removeAttribute('aria-label');return}
 canvas.setAttribute('aria-label',diagram.description);
 paintDrawing(canvas.getContext('2d'),diagram.id);
}
