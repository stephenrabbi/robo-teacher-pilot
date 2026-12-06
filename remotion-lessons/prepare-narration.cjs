const fs=require("node:fs");
const path=require("node:path");
const root=__dirname;
fs.mkdirSync(path.join(root,"public/narration"),{recursive:true});
for(let i=0;i<5;i++){
 const b64=fs.readFileSync(path.join(root,"narration","step-"+i+".b64"),"utf8");
 fs.writeFileSync(path.join(root,"public/narration","step-"+i+".mp3"),Buffer.from(b64,"base64"));
}
