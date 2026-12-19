export async function compressMatchPhoto(file){
 if(!file||file.size>20000000||!/^image\/(jpeg|png|webp|heic|heif|avif)$/i.test(file.type||''))throw new Error('Choisissez une image de moins de 20 Mo (JPEG, PNG ou WebP conseillé).');
 let bitmap;
 try{bitmap=await createImageBitmap(file)}catch{throw new Error('Photo non lisible sur cet appareil. Utilisez le format JPEG.')}
 try{
  let scale=Math.min(1,1400/Math.max(bitmap.width,bitmap.height));
  const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d',{alpha:false});
  if(!ctx)throw new Error('Compression indisponible');
  for(let i=0;i<8;i++){
   canvas.width=Math.max(1,Math.round(bitmap.width*scale));canvas.height=Math.max(1,Math.round(bitmap.height*scale));
   ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(bitmap,0,0,canvas.width,canvas.height);
   const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',Math.max(.5,.84-i*.06)));
   if(blob&&blob.size<=340000)return blob;
   scale*=.85;
  }
  throw new Error('La photo reste trop volumineuse.');
 }finally{bitmap.close()}
}
