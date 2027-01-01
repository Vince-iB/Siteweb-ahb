import type {NextConfig} from "next";
import {oldAddressRedirects} from "./src/lib/oldAddress.js";
const nextConfig:NextConfig={images:{unoptimized:true},async redirects(){return oldAddressRedirects(process.env.SITE_URL)},async rewrites(){return {beforeFiles:["fond2.png","pont-avignon-coucher-soleil.jpg"].map(f=>({source:"/images/"+f,destination:"/images/"+f.replace(/\.\w+$/,".webp")})),afterFiles:[],fallback:[]}},async headers(){return [{source:"/images/:path*",headers:[{key:"Access-Control-Allow-Origin",value:"*"}]},{source:"/:path*",has:[{type:"query",key:"__studio",value:"1"}],headers:[{key:"X-Robots-Tag",value:"noindex, nofollow"}]}]},turbopack:{rules:{"*.css":{loaders:["@tailwindcss/turbopack"],as:"*.css"}}}};
export default nextConfig;
