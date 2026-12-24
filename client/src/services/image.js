const MAX_BYTES=8*1024*1024;
const ACCEPTED_TYPES=new Set(['image/jpeg','image/png','image/webp']);

export async function prepareMealImage(file){
 if(!file||!ACCEPTED_TYPES.has(file.type))throw new Error('Choose a JPEG, PNG or WebP photo.');
 if(file.size>MAX_BYTES)throw new Error('Choose an image smaller than 8 MB.');
 let bitmap;
 try{bitmap=await createImageBitmap(file)}catch{throw new Error('This image could not be opened. Choose a JPEG, PNG or WebP photo.')}
 try{
  const longest=Math.max(bitmap.width,bitmap.height);
  if(file.size<=1.25*1024*1024&&longest<=1600)return file;
  const scale=Math.min(1,1600/longest);
  const canvas=document.createElement('canvas');
  canvas.width=Math.max(1,Math.round(bitmap.width*scale));
  canvas.height=Math.max(1,Math.round(bitmap.height*scale));
  const context=canvas.getContext('2d');
  if(!context)throw new Error('Image preparation is unavailable in this browser.');
  context.fillStyle='#fff';context.fillRect(0,0,canvas.width,canvas.height);context.drawImage(bitmap,0,0,canvas.width,canvas.height);
  const blob=await new Promise((resolve,reject)=>canvas.toBlob(result=>result?resolve(result):reject(new Error('Could not prepare this photo.')),'image/jpeg',0.8));
  return new File([blob],file.name.replace(/\.[^.]+$/,'')+'.jpg',{type:'image/jpeg',lastModified:Date.now()});
 }finally{bitmap.close?.()}
}
