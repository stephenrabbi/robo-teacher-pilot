export function fractionRows(numerator, denominator) {
 if (!Number.isInteger(numerator)||!Number.isInteger(denominator)||denominator<2||denominator>4||numerator<1||numerator>=denominator) throw new RangeError('Choose a proper fraction with denominator 2–4');
 return [1,2,3].map(scale=>({numerator:numerator*scale,denominator:denominator*scale}));
}
export function mountFractionBoard({numerator,denominator,diagram,equation}) {
 const ns='http://www.w3.org/2000/svg';
 function draw(){
  const rows=fractionRows(Number(numerator.value),Number(denominator.value));
  diagram.replaceChildren();
  const element=(name,attrs,label)=>{const node=document.createElementNS(ns,name);for(const [key,value] of Object.entries(attrs))node.setAttribute(key,String(value));if(label)node.textContent=label;diagram.append(node);};
  rows.forEach((row,i)=>{
   const y=8+i*44,width=216/row.denominator;
   for(let j=0;j<row.denominator;j++)element('rect',{x:12+j*width,y,width,height:30,fill:j<row.numerator?'#64c9b6':'#fff',stroke:'#183647','stroke-width':1});
   element('text',{x:248,y:y+21,'font-size':17,fill:'#183647'},row.numerator+'/'+row.denominator);
  });
  const equality=rows.map(r=>r.numerator+'/'+r.denominator).join(' = ');
  equation.textContent=equality;
  diagram.setAttribute('aria-label',equality+'; equal shaded areas of the same whole');
 }
 function adjust(){const old=Number(numerator.value);numerator.replaceChildren();for(let i=1;i<Number(denominator.value);i++){const option=document.createElement('option');option.value=String(i);option.textContent=String(i);numerator.append(option);}numerator.value=String(Math.min(old||1,Number(denominator.value)-1));draw();}
 denominator.addEventListener('change',adjust);
 numerator.addEventListener('change',draw);
 adjust();
 return {snapshot(){return {type:'fraction_board',numerator:Number(numerator.value),denominator:Number(denominator.value)};},apply(command){
  if(command?.type!=='fraction_board')return false;
  try{fractionRows(command.numerator,command.denominator);}catch{return false;}
  denominator.value=String(command.denominator);adjust();numerator.value=String(command.numerator);draw();return true;
 }};
}
