// Add Halo photos here: { src: 'assets/halo-2.jpg', alt: 'Describe the photo' }.
// These photos follow the existing helmet photo in the Halo gallery.
const SITE_SETTINGS = { email: 'sionjking@gmail.com', haloPhotos: [{src:'assets/halo-working.jpg',alt:'Halo team developing and testing the helmet at the hackathon'},{src:'assets/halo-team.jpg',alt:'Halo team posing together with their awards'}] };
(() => {
 const root=document.getElementById('sion-dvd');
 root.querySelectorAll('a[href^="mailto:"]').forEach(a=>a.href='mailto:'+SITE_SETTINGS.email);
 // Real animation frames from the original website. Stop while hidden.
 const pre=root.querySelector('.lain'),wrap=root.querySelector('.lain-wrap'),data=window.LAIN_ASCII;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');let frame=0;
 function fitLain(){pre.style.fontSize=(Math.min(240,wrap.clientWidth||240)/(120*.61))+'px';}
 let danceTimer=0;
 function dance(){danceTimer=0;if(!data||root.querySelector('[data-view="about"]').hidden||document.hidden||reduced.matches)return;frame=(frame+1)%data.frames.length;pre.textContent=data.frames[frame];danceTimer=setTimeout(dance,Math.max(80,data.delays[frame]||100));}
 function syncDance(){clearTimeout(danceTimer);danceTimer=0;if(data&&!pre.textContent)pre.textContent=data.frames[frame];if(!root.querySelector('[data-view="about"]').hidden&&!document.hidden&&!reduced.matches) danceTimer=setTimeout(dance,Math.max(80,data?.delays[frame]||100));}
 new ResizeObserver(fitLain).observe(wrap);fitLain();syncDance();
 root.addEventListener('pagechange',syncDance);document.addEventListener('visibilitychange',syncDance);reduced.addEventListener('change',syncDance);
 // Halo has its own photo gallery; the other projects retain their ASCII art.
 const visual=root.querySelector('.project-art');visual.classList.add('project-visual');
 let dispose=()=>{},photoIndex=0;
 function key(){const title=root.querySelector('.project-copy h3').textContent;return title==='Verity'?'verity':title==='Halo'?'halo':title==='Graduate Admissions'?'grad':'social';}
 function sourcePhoto(){const a=window.PROJECT_ASCII_DATA.halo,c=document.createElement('canvas');c.width=a.w;c.height=a.h;const ctx=c.getContext('2d'),im=ctx.createImageData(a.w,a.h);for(let i=0;i<a.w*a.h;i++){im.data[i*4]=a.pixels[i*3];im.data[i*4+1]=a.pixels[i*3+1];im.data[i*4+2]=a.pixels[i*3+2];im.data[i*4+3]=255;}ctx.putImageData(im,0,0);return c.toDataURL();}
 const haloPhotos=[{src:sourcePhoto(),alt:'Halo prototype: bike helmet with electronics and sensors'},...SITE_SETTINGS.haloPhotos];
 function render(){dispose();dispose=()=>{};const k=key();const gallery=k==='halo'||k==='verity';const photos=k==='verity'?[{src:'assets/verity-team.jpg',alt:'Verity team with the robot at Knight Hacks'},{src:'assets/verity-stage.jpg',alt:'Verity presentation on the Knight Hacks stage'}]:haloPhotos;visual.replaceChildren();visual.classList.toggle('halo-gallery',gallery);
 if(!gallery){const canvas=document.createElement('canvas');canvas.setAttribute('role','img');canvas.setAttribute('aria-label',k==='social'?'ASCII actual versus predicted happiness':'ASCII CGPA-only fitted admission trend');visual.append(canvas);dispose=window.ProjectAscii.mount(canvas,k);return;}
 const stage=document.createElement('div');stage.className='halo-stage';const img=document.createElement('img');img.decoding='async';img.loading='lazy';img.src=photos[photoIndex].src;img.alt=photos[photoIndex].alt;stage.append(img);visual.append(stage);
 if(photos.length>1){const nav=document.createElement('div');nav.className='photo-nav';nav.setAttribute('aria-label',(k==='verity'?'Verity':'Halo')+' photos');const prev=document.createElement('button'),next=document.createElement('button'),count=document.createElement('span');prev.type=next.type='button';prev.textContent='←';next.textContent='→';prev.setAttribute('aria-label','Previous project photo');next.setAttribute('aria-label','Next project photo');count.textContent=(photoIndex+1)+' / '+photos.length;count.setAttribute('aria-live','polite');prev.onclick=()=>change(-1);next.onclick=()=>change(1);nav.append(prev,count,next);visual.append(nav);function change(delta){photoIndex=(photoIndex+delta+photos.length)%photos.length;img.src=photos[photoIndex].src;img.alt=photos[photoIndex].alt;count.textContent=(photoIndex+1)+' / '+photos.length;}}
 }
 new MutationObserver(()=>{photoIndex=0;render();}).observe(root.querySelector('.project-copy h3'),{childList:true,characterData:true,subtree:true});render();
 
 // Shirt mockups and accessible artwork captions.
 const design=root.querySelector('[data-view="design"]');
 const shirts=Array.from(design.querySelectorAll('.shirt-images img'));let shirtIndex=0;
 function changeShirt(delta){shirtIndex=(shirtIndex+delta+shirts.length)%shirts.length;shirts.forEach((img,i)=>img.hidden=i!==shirtIndex);design.querySelector('[data-shirt-count]').textContent=(shirtIndex+1)+' / '+shirts.length;}
 design.querySelector('[data-shirt-prev]').onclick=()=>changeShirt(-1);
 design.querySelector('[data-shirt-next]').onclick=()=>changeShirt(1);
 // Internal page navigation is URL-addressable and supports browser Back.
 const allowed=['home','experience','projects','about','nerd','photos','design'];
 root.addEventListener('click',e=>{const b=e.target.closest('[data-page]');if(b&&location.hash!=='#'+b.dataset.page)history.pushState(null,'','#'+b.dataset.page);});
 function route(){const p=location.hash.slice(1)||'home';if(allowed.includes(p)){const b=root.querySelector('[data-page="'+p+'"]');if(b)b.click();}}
 window.addEventListener('popstate',route);window.addEventListener('hashchange',route);route();
})();
