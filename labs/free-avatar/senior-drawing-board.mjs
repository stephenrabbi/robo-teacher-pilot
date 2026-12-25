// Original vector sketches rendered locally; no network requests or imported art.
// The sketches illustrate worked examples, not fabrication-ready engineering drawings.
const descriptions={
 'p19-ss1-drawing-2':'Two horizontal edges: actual 60 mm, drawing 30 mm, scale 1:2.',
 'p19-ss1-drawing-5':'A circle with centre O, radius 15 mm and diameter 30 mm.',
 'p19-ss1-drawing-6':'A rectangle with adjacent perpendicular edges and opposite parallel edges.',
 'p19-ss2-drawing-1':'Three separate orthographic views of a 60 by 40 by 20 mm rectangular block: front 60 by 20, top 60 by 40, side 40 by 20. Layout is illustrative, not a projection convention.',
 'p19-ss2-drawing-6':'Six equal squares connected as a cross-shaped cube net.',
 'p19-ss3-drawing-2':'A circle with radius OP meeting a vertical tangent at P at 90 degrees.',
 'p20-jss1-creative-2':'A border of alternating triangles and circles, repeated three times.',
 'p20-jss2-creative-3':'A large dark teal circle beside two smaller orange shapes, showing visual emphasis.',
 'p20-ss1-visual-arts-1':'Five square grayscale swatches from dark to light.',
 'p20-ss1-visual-arts-2':'Two matching circles reflected across a vertical dashed symmetry axis.',
 'p20-ss2-visual-arts-1':'Two receding edges of a road drawing converge at a labelled vanishing point on the horizon.'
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
 const solidCircle=(x,y,r,color)=>{ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()};
 const triangle=(x,y,size,color)=>{ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(x,y-size/2);ctx.lineTo(x-size/2,y+size/2);ctx.lineTo(x+size/2,y+size/2);ctx.closePath();ctx.fill()};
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
 case 'p20-jss1-creative-2':
  rect(12,57,296,86);
  for(let i=0;i<3;i++){triangle(38+96*i,100,38,'#176b63');solidCircle(86+96*i,100,18,'#cb7638')}
  ctx.fillStyle='#18343a';label('Triangle, circle — repeat',160,173);break;
 case 'p20-jss2-creative-3':
  rect(15,20,290,145);solidCircle(103,92,51,'#176b63');solidCircle(223,58,22,'#cb7638');
  ctx.fillStyle='#cb7638';ctx.fillRect(203,107,40,40);ctx.fillStyle='#18343a';label('Size creates emphasis',160,185);break;
 case 'p20-ss1-visual-arts-1':
  for(const [i,color] of ['#252525','#595959','#888888','#bcbcbc','#ededed'].entries()){
   ctx.fillStyle=color;ctx.fillRect(23+i*55,65,54,70);rect(23+i*55,65,54,70);
  }
  ctx.fillStyle='#18343a';label('Dark',50,153);label('Light',270,153);break;
 case 'p20-ss1-visual-arts-2':
  solidCircle(82,93,39,'#176b63');solidCircle(238,93,39,'#176b63');
  ctx.setLineDash([7,5]);line(160,20,160,165);ctx.setLineDash([]);
  ctx.fillStyle='#18343a';label('Axis of symmetry',160,185);break;
 case 'p20-ss2-visual-arts-1':
  ctx.fillStyle='#e8efed';ctx.beginPath();ctx.moveTo(35,180);ctx.lineTo(160,52);ctx.lineTo(285,180);ctx.closePath();ctx.fill();
  line(15,52,305,52);line(35,180,160,52);line(285,180,160,52);
  solidCircle(160,52,4,'#cb7638');ctx.fillStyle='#18343a';label('Vanishing point',160,31);label('Horizon',277,45);break;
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
