window.kv21View=(src,pano,title)=>{
 const d=document.createElement('dialog')
 d.dir='rtl';d.style.cssText='padding:0;border:0;background:#10152d;color:white;border-radius:20px;width:min(1100px,96vw);max-width:96vw;max-height:96dvh;margin:auto;box-shadow:0 0 0 150vmax #070d27cc;font:14px inherit'
 d.innerHTML='<div style="display:flex;align-items:center;padding:12px;gap:8px"><b style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1"></b><button type="button">بستن ×</button></div><div style="position:relative;height:min(65dvh,650px);overflow:hidden;background:#050914"><img alt="" style="width:100%;height:100%;object-fit:contain;display:block"><canvas style="position:absolute;inset:0;touch-action:none;width:100%;height:100%;cursor:grab"></canvas></div><div class="kv21controls" style="display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:8px;padding:12px"><button>＋</button><button>−</button><button>مرکز</button><button>چرخش</button><span>برای چرخاندن، تصویر را بکشید</span></div>'
 const img=d.querySelector('img'),c=d.querySelector('canvas'),foot=d.querySelector('.kv21controls'),[close,plus,minus,reset,spin]=d.querySelectorAll('button')
 for(const b of d.querySelectorAll('button'))b.style.cssText='display:inline-flex;font:inherit;color:white;border:1px solid #ffffff42;cursor:pointer;border-radius:10px;background:#ffffff14;padding:8px 14px;min-height:40px'
 d.querySelector('b').textContent=img.alt=title;close.onclick=()=>d.close()
 if(!pano){foot.remove();c.remove()}
 let frame,obs;d.onclose=()=>{cancelAnimationFrame(frame);obs?.disconnect();d.remove()}
 document.body.append(d);d.showModal()
 img.onerror=()=>d.querySelector('b').textContent='تصویر در دسترس نیست'
 img.onload=()=>{
 if(!pano||!d.open)return
 const buffer=document.createElement('canvas'),w=buffer.width=Math.min(img.naturalWidth,4096),h=buffer.height=w/2,ctx=buffer.getContext('2d')
 ctx.drawImage(img,0,0,w,h)
 const pixels=new Uint32Array(ctx.getImageData(0,0,w,h).data.buffer),out=c.getContext('2d')
 let yaw=0,pitch=0,fov=78,start=null,auto=false,dirty=true,last=0
 const clamp=(a,b,x)=>Math.max(a,Math.min(x,b))
 function draw(t){
 if(!d.open)return
 if(auto&&t-last>50){yaw+=.012;dirty=true}
 if(dirty&&t-last>30){
 last=t;dirty=false
 let scale=Math.min(1.5,(start||auto?490:1050)/Math.max(c.clientWidth,c.clientHeight))
 const W=c.width=Math.max(1,Math.round(c.clientWidth*scale)),H=c.height=Math.max(1,Math.round(c.clientHeight*scale)),f=H/(2*Math.tan(fov*Math.PI/360)),co=Math.cos(pitch),si=Math.sin(pitch),im=out.createImageData(W,H),arr=new Uint32Array(im.data.buffer)
 for(let y=0,k=0;y<H;y++){
 let dy=H/2-y,z=f*co-dy*si,v=f*si+dy*co
 for(let x=0;x<W;x++,k++){
 let u=x-W/2,a=(.5+(yaw+Math.atan2(u,z))/(2*Math.PI)),b=.5-Math.atan2(v,Math.sqrt(u*u+z*z))/Math.PI
 arr[k]=pixels[Math.min(h-1,Math.floor(b*h))*w+Math.floor((a-Math.floor(a))*w)]
 }}
 out.putImageData(im,0,0)
 }
 if(auto||dirty)frame=requestAnimationFrame(draw)
 }
 function update(){dirty=true;cancelAnimationFrame(frame);frame=requestAnimationFrame(draw)}
 const stop=()=>{auto=false;spin.textContent='چرخش'}
 c.onpointerdown=e=>{stop();start=[e.clientX,e.clientY,yaw,pitch];c.setPointerCapture(e.pointerId)}
 c.onpointermove=e=>{if(!start)return;const ratio=fov*.01745/c.clientHeight;yaw=start[2]-(e.clientX-start[0])*ratio;pitch=clamp(-1.5,1.5,start[3]+(e.clientY-start[1])*ratio);update()}
 c.onpointerup=c.onpointercancel=()=>{start=null;update()}
 const zoom=n=>{fov=clamp(35,110,fov+n);update()}
 c.onwheel=e=>{e.preventDefault();zoom(Math.sign(e.deltaY)*5)}
 plus.onclick=()=>zoom(-10);minus.onclick=()=>zoom(10);reset.onclick=()=>{stop();yaw=pitch=0;fov=78;update()}
 spin.onclick=()=>{auto=!auto;spin.textContent=auto?'توقف':'چرخش';update()}
 d.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();yaw+=e.key==='ArrowRight'?.14:e.key==='ArrowLeft'?-.14:0;pitch=clamp(-1.5,1.5,pitch+(e.key==='ArrowUp'?.12:e.key==='ArrowDown'?-.12:0));update()}}
 obs=new ResizeObserver(update);obs.observe(d);update()
 }
 img.src=src
}
