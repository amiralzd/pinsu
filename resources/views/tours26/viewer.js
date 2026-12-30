function viewer(box){
 const canvas=box.querySelector('canvas'),ctx=canvas.getContext('2d',{alpha:false}),note=box.querySelector('output'),play=box.querySelector('[data-do=play]')
 let yaw=0,pitch=0,fov=75,drag,pixels,sw,sh,img,tick=0,frame,playing=false,busy=false
 function draw(t){
 frame=0;if(!canvas.isConnected||!pixels||!canvas.clientWidth)return
 if(playing&&tick)yaw+=Math.min(75,t-tick)*.00014
 tick=t
 const w=Math.min(drag||playing?620:1160,Math.round(canvas.clientWidth*devicePixelRatio)),h=Math.max(1,Math.round(w*canvas.clientHeight/canvas.clientWidth))
 if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
 const data=ctx.createImageData(w,h),dst=new Uint32Array(data.data.buffer),d=2*Math.tan(fov*Math.PI/360)/Math.min(w,h),co=Math.cos(pitch),si=Math.sin(pitch)
 for(let j=0,k=0;j<h;j++){
 const y=(h/2-j)*d,up=y*co+si,z=co-y*si
 for(let i=0;i<w;i++,k++){
 const u=(i-w/2)*d,a=Math.floor((.5+(Math.atan2(u,z)+yaw)/(2*Math.PI))*sw+2*sw)%sw,b=Math.max(0,Math.min(sh-1,Math.floor((.5-Math.atan2(up,Math.sqrt(u*u+z*z))/Math.PI)*sh)))
 dst[k]=pixels[b*sw+a]
 }}
 ctx.putImageData(data,0,0);if(playing)refresh()
 }
 function refresh(){pitch=Math.max(-1.26,Math.min(1.26,pitch));yaw%=Math.PI*2;fov=Math.min(100,Math.max(32,fov));if(!frame)frame=requestAnimationFrame(draw)}
 function rotate(v){playing=v;tick=0;play.textContent=v?'توقف':'چرخش';play.setAttribute('aria-pressed',v);refresh()}
 function load(src,angle=0){
 rotate(false);pixels=null;ctx.clearRect(0,0,canvas.width,canvas.height);note.hidden=false;note.textContent=src?'در حال باز کردن تصویر…':'فضایی انتخاب نشده است'
 yaw=angle;pitch=0;fov=75;box.dataset.ready='no';img=new Image();const current=img
 if(!src)return
 img.onerror=()=>{if(current===img)note.textContent='تصویر در دسترس نیست'}
 img.onload=()=>{
 if(img!==current)return
 const tmp=document.createElement('canvas'),g=tmp.getContext('2d');sw=tmp.width=Math.min(img.naturalWidth,4096);sh=tmp.height=sw/2
 g.drawImage(img,0,0,sw,sh)
 try{pixels=new Uint32Array(g.getImageData(0,0,sw,sh).data.buffer)}catch{return img.onerror()}
 note.hidden=true;box.dataset.ready='yes';refresh()
 }
 img.src=src
 }
 canvas.onpointerdown=e=>{rotate(false);canvas.setPointerCapture(e.pointerId);drag=e}
 canvas.onpointermove=e=>{if(drag&&drag.pointerId===e.pointerId){yaw-=(e.clientX-drag.clientX)*.005;pitch+=(e.clientY-drag.clientY)*.005;drag=e;refresh()}}
 canvas.onlostpointercapture=()=>{drag=null;refresh()}
 canvas.onkeydown=e=>{if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','-'].includes(e.key))return;e.preventDefault();rotate(false);yaw+=({ArrowRight:.14,ArrowLeft:-.14})[e.key]||0;pitch+=({ArrowUp:.1,ArrowDown:-.1})[e.key]||0;fov+=({'+':-6,'-':6})[e.key]||0;refresh()}
 box.addEventListener('click',async e=>{
 const k=e.target.closest('[data-do]')?.dataset.do;if(!k)return
 if(k==='play')rotate(!playing)
 if(k==='in')fov-=8;if(k==='out')fov+=8
 if(k==='full'){try{if(document.fullscreenElement)await document.exitFullscreen();else if(box.requestFullscreen)await box.requestFullscreen();else box.classList.toggle('big26')}catch{box.classList.toggle('big26')}}
 refresh()
 })
 new ResizeObserver(refresh).observe(canvas)
 document.addEventListener('visibilitychange',()=>{if(document.hidden)rotate(false)})
 return load
}
