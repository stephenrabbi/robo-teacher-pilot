import {Audio} from "@remotion/media";
import {AbsoluteFill, Composition, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig} from "remotion";

export const lessonSteps = [
  {start:0,end:11,title:"One half",caption:"Imagine a whole divided into two equal parts. One shaded part represents one half.",numerator:1,denominator:2},
  {start:11,end:21.2,title:"Two quarters",caption:"Divide each half into two equal parts. The same shaded amount now covers two quarters.",numerator:2,denominator:4},
  {start:21.2,end:30.4,title:"Four eighths",caption:"Divide each quarter into two equal parts. Four eighths are still equal to one half.",numerator:4,denominator:8},
  {start:30.4,end:43.9,title:"The rule",caption:"Multiply the numerator and denominator by the same non-zero whole number. The value of the fraction stays the same.",numerator:4,denominator:8},
  {start:43.9,end:56,title:"Your turn",caption:"Which fraction is equivalent to one half: three sixths or three eighths? Three sixths is correct.",numerator:3,denominator:6},
] as const;

const teal="#087e78", ink="#163541";
export const EquivalentFractions: React.FC = () => {
  const frame=useCurrentFrame();
  const {fps}=useVideoConfig();
  const t=frame/fps;
  const step=lessonSteps.find(s=>t>=s.start&&t<s.end)??lessonSteps[lessonSteps.length-1];
  const local=t-step.start;
  const reveal=interpolate(local,[0,0.6],[0,1],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
  const quiz=t>=43.9, answer=t>=53.5;
  return <AbsoluteFill style={{backgroundColor:"#f2f7f6",fontFamily:"Arial, sans-serif",color:ink,padding:48}}>
    {lessonSteps.map((s,i)=><Sequence key={i} from={Math.round(s.start*fps)} durationInFrames={Math.round((s.end-s.start)*fps)} premountFor={fps}><Audio src={staticFile("narration/step-"+i+".mp3")} premountFor={fps}/></Sequence>)}
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:20,fontWeight:700,letterSpacing:2}}>
      <span>ROBO-TEACHER · MATHEMATICS</span><span>JSS · FRACTIONS</span>
    </div>
    <h1 style={{fontSize:54,margin:"24px 0 4px"}}>Equivalent fractions</h1>
    <div style={{fontSize:25,color:"#48666e"}}>{step.title}</div>
    <div style={{marginTop:30,background:"white",borderRadius:24,padding:30,display:"flex",gap:36,alignItems:"center",height:300}}>
      <div style={{flex:1}}>
        <div style={{display:"flex",height:82,border:"3px solid "+ink,borderRadius:10,overflow:"hidden"}}>
          {Array.from({length:2},(_,i)=><div key={i} style={{flex:1,background:i===0?teal:"#edf1f1",borderRight:i===0?"3px solid "+ink:undefined}}/>)}
        </div>
        <div style={{fontSize:34,textAlign:"center",fontWeight:700,marginTop:10}}>1 / 2</div>
        <div style={{display:"flex",height:82,border:"3px solid "+ink,borderRadius:10,overflow:"hidden",marginTop:18,opacity:reveal}}>
          {Array.from({length:step.denominator},(_,i)=><div key={i} style={{flex:1,background:i<step.numerator?teal:"#edf1f1",borderRight:i<step.denominator-1?"3px solid "+ink:undefined}}/>)}
        </div>
        <div style={{fontSize:34,textAlign:"center",fontWeight:700,marginTop:10,opacity:reveal}}>{step.numerator} / {step.denominator}</div>
      </div>
      <div style={{width:400,background:"#e3f3ef",borderRadius:18,padding:24,textAlign:"center",fontSize:30,fontWeight:700}}>
        {quiz?<><div>3 / 6 or 3 / 8?</div><div style={{marginTop:22,color:teal}}>{answer?"3 / 6 = 1 / 2":"Think before answering"}</div></>:<><div style={{fontSize:48}}>1/2 = {step.numerator}/{step.denominator}</div><div style={{marginTop:18,fontSize:25}}>{t>=30.4?"Same multiplier, same value":"Same shaded amount"}</div></>}
      </div>
    </div>
    <div style={{marginTop:22,padding:20,borderRadius:14,background:ink,color:"white",fontSize:28,lineHeight:1.35,minHeight:110}}>
      {quiz&&!answer?"Which fraction is equivalent to one half: three sixths or three eighths?":step.caption}
    </div>
    <div style={{height:8,marginTop:20,background:"#d2e1df",borderRadius:9,overflow:"hidden"}}><div style={{height:"100%",width:(t/56*100)+"%",background:teal}}/></div>
  </AbsoluteFill>;
};
export const MyComposition=()=> <Composition id="EquivalentFractions" component={EquivalentFractions} durationInFrames={1680} fps={30} width={1280} height={720}/>;
