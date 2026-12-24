// Explicit developer-only mounting entry; never loads automatically in the classroom.
import {createPassiveAvatar} from './passive-avatar';
type Preview=Awaited<ReturnType<typeof createPassiveAvatar>>;
type PreviewWindow=Window & {RoboTeacherPcmPreview?:Preview};
let starting=false;
export async function mountClassroomAvatar(container:HTMLElement){
 const host=window as PreviewWindow;
 if(starting||host.RoboTeacherPcmPreview)throw Error('A PCM preview is already installed');
 starting=true;
 try{
   const preview=await createPassiveAvatar(container);
   if(host.RoboTeacherPcmPreview){preview.dispose();throw Error('A PCM preview is already installed')}
   host.RoboTeacherPcmPreview=preview;
   const unmount=()=>{
     if(host.RoboTeacherPcmPreview===preview)delete host.RoboTeacherPcmPreview;
     window.removeEventListener('pagehide',unmount);
     preview.dispose();
   };
   window.addEventListener('pagehide',unmount,{once:true});
   return unmount;
 }finally{starting=false}
}
