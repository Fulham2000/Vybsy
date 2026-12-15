let frame
function weather(mode){
 cancelAnimationFrame(frame)
 fx.hidden=true
 if(!mode||!state.effects||matchMedia('(prefers-reduced-motion: reduce)').matches)return
 const scene=document.querySelector('#jump svg')
 if(!scene)return
 const c=fx.getContext('2d')
 let t0=performance.now(),particles=Array.from({length:96},(_,i)=>[Math.random(),Math.random(),Math.random(),i%3])
 function draw(now){
 let t=(now-t0)/1000;
 if(t>=1.3||!scene.isConnected){fx.hidden=true;return}
 const {left,top,width:w,height:h}=scene.getBoundingClientRect()
 const scale=Math.min(window.devicePixelRatio||1,3)
 const width=Math.round(w*scale),height=Math.round(h*scale)
 if(fx.width!==width||fx.height!==height){fx.width=width;fx.height=height}
 Object.assign(fx.style,{left:left+'px',top:top+'px',width:w+'px',height:h+'px'})
 fx.hidden=false
 c.setTransform(scale,0,0,scale,0,0)
 c.clearRect(0,0,w,h)
 c.globalAlpha=Math.min(.8,(1.3-t)*2)
 for(let [a,b,d,k] of particles){
 let z=t-k*.22;if(z<0||z>1)continue
 let rad=(1-Math.exp(-4*z))*(40+b*115),x=w*[.18,.83,.5][k]+Math.cos(a*6.28)*rad,y=h*[.35,.3,.2][k]+Math.sin(a*6.28)*rad+95*z*z
 c.fillStyle=['#ffd052','#ff7864','#48e6db'][k];c.fillRect(x,y,4,5)
 }frame=requestAnimationFrame(draw)}
 frame=requestAnimationFrame(draw)
}
