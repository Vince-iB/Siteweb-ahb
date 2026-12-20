import {getPublicCertificate} from '@/lib/site';
export const dynamic='force-dynamic';
export async function GET(){
 const pdf=await getPublicCertificate();
 const headers={'Cache-Control':'private, no-store, max-age=0','X-Content-Type-Options':'nosniff'};
 if(typeof pdf!=='string'||!pdf.startsWith('JVBERi0'))return new Response('Document non publié.',{status:404,headers});
 return new Response(new Uint8Array(Buffer.from(pdf,'base64')),{headers:{...headers,'Content-Type':'application/pdf','Content-Disposition':'inline; filename="attestation-ffhandball.pdf"'}});
}
