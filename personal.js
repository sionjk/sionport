(() => {
 const root=document.getElementById('sion-dvd'),content=window.PERSONAL_CONTENT;
 const shelves=root.querySelector('.favorite-shelves');
 const categories={manga:'Manga',games:'Games',horror:'Horror movies'};
 Object.entries(categories).forEach(([key,label])=>{
  const items=content.favorites.filter(item=>item.category===key);
  const shelf=document.createElement('section');shelf.className='favorite-shelf';shelf.dataset.shelf=key;
  const heading=document.createElement('div');heading.className='shelf-heading';
  const h=document.createElement('h3');h.textContent=label;const count=document.createElement('span');count.textContent=items.length+' favorites';heading.append(h,count);shelf.append(heading);
  const row=document.createElement('div');row.className='favorite-row';
  items.forEach(item=>{const figure=document.createElement('figure');figure.className='favorite-item';const a=document.createElement('a');a.href=item.url;a.target='_blank';a.rel='noopener';const image=document.createElement('img');image.decoding='async';image.loading='lazy';image.src=item.image;image.alt=item.title+' cover';image.loading='lazy';const caption=document.createElement('figcaption');caption.textContent=item.title;a.append(image,caption);figure.append(a);row.append(figure);});
  shelf.append(row);shelves.append(shelf);
 });
 let city='Spain',index=0,renderedCity='';
 const frame=root.querySelector('.travel-frame'),all=root.querySelector('.all-frames');
 function draw(){
  const photos=content.travel[city];root.querySelectorAll('.travel-tabs [data-city]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.city===city)));
  frame.replaceChildren();
  if(photos.length){const image=document.createElement('img');image.decoding='async';image.loading='lazy';image.src=photos[index].src;image.alt=photos[index].alt||city+' photo '+(index+1);frame.append(image);frame.removeAttribute('role');frame.removeAttribute('aria-label');}
  else{const place=document.createElement('span');place.className='frame-place';place.textContent=city;const note=document.createElement('span');note.textContent='Your travel photos go here';frame.append(place,note);frame.setAttribute('role','img');frame.setAttribute('aria-label',city+' photo placeholder');}
  root.querySelector('.travel-caption').hidden=photos.length>0&&!photos[index].caption;
  root.querySelector('.travel-caption-place').textContent=city;
  root.querySelector('.travel-caption span:last-child').textContent=photos.length?(photos[index].caption||''):'Photo preview · images coming soon';
  root.querySelectorAll('[data-travel-prev],[data-travel-next],.travel-count').forEach(e=>e.hidden=photos.length<2);
  root.querySelector('.travel-count').textContent=(index+1)+' / '+photos.length;
  if(renderedCity!==city){
  all.replaceChildren();
  photos.forEach((photo,i)=>{const button=document.createElement('button');button.className='travel-thumb';button.dataset.frameIndex=String(i);button.setAttribute('aria-label','Show photo '+(i+1)+'');button.setAttribute('aria-pressed',String(i===index));const image=document.createElement('img');image.decoding='async';image.loading='lazy';image.src=photo.src;image.alt=photo.alt||city+' photo '+(i+1);image.loading='lazy';button.append(image);all.append(button);});
  renderedCity=city;
  }
  all.querySelectorAll('[data-frame-index]').forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
  const allButton=root.querySelector('[data-all-frames]');allButton.hidden=photos.length===0;
  if(!photos.length){all.hidden=true;allButton.setAttribute('aria-expanded','false');allButton.textContent='see all photos';}
 }
 root.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.topic){const section=shelves.querySelector('[data-shelf="'+b.dataset.topic+'"]');if(section)section.scrollIntoView({block:'nearest',behavior:'instant'});}
  if(b.dataset.city){city=b.dataset.city;index=0;draw();}
  if(b.dataset.frameIndex!==undefined){index=Number(b.dataset.frameIndex);draw();}
  if(b.hasAttribute('data-all-frames')){all.hidden=!all.hidden;b.setAttribute('aria-expanded',String(!all.hidden));b.textContent=all.hidden?'see all photos':'hide all photos';}
  const photos=content.travel[city];if(photos.length&&(b.hasAttribute('data-travel-next')||b.hasAttribute('data-travel-prev'))){index=(index+(b.hasAttribute('data-travel-next')?1:photos.length-1))%photos.length;draw();}
 });
 draw();
})();
