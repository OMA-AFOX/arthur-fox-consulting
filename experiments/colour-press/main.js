const $=id=>document.getElementById(id),photo=document.querySelector('canvas'),g=photo.getContext('2d',{willReadFrequently:true})
const samples=[
 ['#F4C795','#FFEDAE','#EE8259','#CA5541','#724450','#243F47','#327075','#16343A'],
 ['#E0E6EB','#FFFAD4','#A4BED5','#718EB8','#4C5F94','#323761','#557399','#18294D'],
 ['#F3DF90','#FFFFD7','#C1CE74','#6FAA78','#449574','#256655','#37837A','#0A4744']]
let pic=-1,colours=[],serial=0
function example(){
 serial++;pic=(pic+1)%samples.length
 const c=samples[pic];photo.width=1200;photo.height=480
 g.fillStyle=c[0];g.fillRect(0,0,1200,480)
 g.fillStyle=c[1];g.beginPath();g.arc(795,188,131,0,7);g.fill()
 const mountain=(pairs,colour)=>{g.fillStyle=colour;g.beginPath();g.moveTo(0,480);for(let [x,y] of pairs)g.lineTo(x,y);g.lineTo(1200,480);g.fill()}
 mountain([[0,200],[88,108],[155,145],[209,83],[255,140],[306,125],[410,234],[492,180],[550,230],[780,285],[980,176],[1010,190],[1200,120]],c[2])
 mountain([[0,180],[185,226],[365,151],[448,204],[510,197],[640,293],[840,301],[998,242],[1120,133],[1200,190]],c[3])
 mountain([[0,152],[119,214],[270,252],[325,229],[478,258],[585,310],[748,328],[934,257],[997,249],[1200,173]],c[4])
 g.fillStyle=c[6];g.fillRect(0,307,1200,173)
 for(let i=0;i<68;i++){g.fillStyle=i%3===0?c[1]:c[0];let w=12+(i*31)%149;g.fillRect(795-w/2+Math.sin(i*209)*44,308+i*2.6,w,1.4)}
 mountain([[0,249],[159,295],[320,329],[481,399],[550,433],[721,480],[951,388],[1047,354],[1200,306]],c[5])
 for(let i=0;i<130;i++){
  let x=(i*71)%1200,y=290+x*.32;if(x>610)y=330+(1200-x)*.34
  let h=60+Math.sin(i*13)*39
  g.fillStyle=c[7];g.beginPath();g.moveTo(x,y-h);g.lineTo(x+h/4,y+20);g.lineTo(x-h/4,y+20);g.fill();g.fillRect(x-h/4,y+20,h/2,250)
 }
 for(let i=0;i<7;i++){let x=555+i*27,y=113+Math.cos(i)*20;g.beginPath();g.moveTo(x-9,y-4);g.quadraticCurveTo(x-2,y-3,x,y+3);g.quadraticCurveTo(x+2,y-4,x+10,y-5);g.strokeStyle=c[5];g.lineWidth=2;g.stroke()}
 extract()
}
const rgb=v=>'#'+v.map(x=>Math.round(x).toString(16).padStart(2,'0')).join('').toUpperCase()
const dist=(a,b)=>(a[0]-b[0])**2+(a[1]-b[1])**2+(a[2]-b[2])**2
function extract(){
 let data=g.getImageData(0,0,photo.width,photo.height).data,pts=[]
 const stride=4*Math.max(1,Math.floor(data.length/60000))
 for(let i=0;i<data.length;i+=stride)pts.push([data[i],data[i+1],data[i+2]])
 let centers=[pts[0]],mins=pts.map(()=>Infinity)
 while(centers.length<+$('count').value){
  let max=0,idx=0
  for(let i=0;i<pts.length;i++){mins[i]=Math.min(mins[i],dist(pts[i],centers.at(-1)));if(mins[i]>max){max=mins[i];idx=i}}
  if(max===0)break
  centers.push(pts[idx])
 }
 for(let j=0;j<10;j++){
  const groups=centers.map(()=>[0,0,0,0])
  for(let p of pts){let d=Infinity,k=0
   for(let i=0;i<centers.length;i++){let a=dist(p,centers[i]);if(a<d){k=i;d=a}}
   for(let i=0;i<3;i++)groups[k][i]+=p[i];groups[k][3]++
  }
  centers=groups.filter(a=>a[3]).map(a=>a.slice(0,3).map(n=>n/a[3]))
 }
 const light=([r,g,b])=>.299*r+.587*g+.114*b
 centers.sort((a,b)=>light(a)-light(b));colours=centers.map(rgb)
 $('inks').replaceChildren()
 for(let [i,c] of colours.entries()){let b=document.createElement('button');b.style.background=c;b.style.color=light(centers[i])>148?'#121212':'white';b.textContent=c;b.onclick=()=>copy(c);$('inks').append(b)}
 $('msg').textContent=colours.length<+$('count').value?'This image has only '+colours.length+' distinct sampled colours.':''
}
async function copy(s){try{await navigator.clipboard.writeText(s);$('msg').textContent='Copied '+(s.startsWith('#')?s:'CSS variables')}catch{prompt('Copy this text',s)}}
async function open(f){
 if(!f)return
 let id=++serial,url=URL.createObjectURL(f)
 try{
  const image=new Image();image.src=url;await image.decode();if(id!==serial)return
  const scale=Math.min(1,1400/Math.max(image.width,image.height));photo.width=Math.max(1,Math.round(scale*image.width));photo.height=Math.max(1,Math.round(scale*image.height))
  g.fillStyle='#fff';g.fillRect(0,0,photo.width,photo.height);g.drawImage(image,0,0,photo.width,photo.height);extract()
 }catch{$('msg').textContent='Could not read this image. Try a JPEG or PNG.'}finally{URL.revokeObjectURL(url)}
}
$('file').onchange=e=>{open(e.target.files[0]);e.target.value=''}
window.addEventListener('paste',e=>open(e.clipboardData.files[0]))
window.addEventListener('dragover',e=>{e.preventDefault();document.body.className='drag'})
window.addEventListener('dragleave',()=>document.body.className='')
window.addEventListener('drop',e=>{e.preventDefault();document.body.className='';open(e.dataTransfer.files[0])})
$('sample').onclick=example;$('count').onchange=extract
$('copy').onclick=()=>copy(':root {\n'+colours.map((c,i)=>'  --colour-'+(i+1)+': '+c+';').join('\n')+'\n}')
$('save').onclick=()=>{
 let card=document.createElement('canvas');card.width=colours.length*240;card.height=400;let ctx=card.getContext('2d')
 ctx.fillStyle='#fff';ctx.fillRect(0,0,card.width,400)
 colours.forEach((c,i)=>{ctx.fillStyle=c;ctx.fillRect(240*i,0,240,320);ctx.fillStyle='#222';ctx.font='bold 26px monospace';ctx.textAlign='center';ctx.fillText(c,240*i+120,370)})
 let a=document.createElement('a');a.href=card.toDataURL();a.download='colour-press.png';a.click()
}
example()
