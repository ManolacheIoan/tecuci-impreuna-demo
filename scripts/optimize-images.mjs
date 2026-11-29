import sharp from "sharp"; import fs from "fs";
const d = process.argv[2]; const files = fs.readdirSync(d).filter(f=>f.endsWith(".jpg"));
const thumbs=[];
for (const f of files){ const b=f.replace(".jpg","");
  for (const w of [800,1600]) await sharp(`${d}/${f}`).resize({width:w, height:Math.round(w*0.66), fit:"cover"}).webp({quality:72}).toFile(`${d}/${b}-${w}.webp`);
  thumbs.push({input: await sharp(`${d}/${f}`).resize(300,200).toBuffer()}); fs.unlinkSync(`${d}/${f}`);}
await sharp({create:{width:1500,height:400,channels:3,background:"#fff"}}).composite(thumbs.map((t,i)=>({...t,left:(i%5)*300,top:Math.floor(i/5)*200}))).jpeg().toFile(process.argv[3]);
console.log(files.join(" "));
