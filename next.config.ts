import type {NextConfig} from "next";
const nextConfig:NextConfig={images:{unoptimized:true},async headers(){return [{source:"/images/:path*",headers:[{key:"Access-Control-Allow-Origin",value:"*"}]},{source:"/:path*",has:[{type:"query",key:"__studio",value:"1"}],headers:[{key:"X-Robots-Tag",value:"noindex, nofollow"}]}]},turbopack:{rules:{"*.css":{loaders:["@tailwindcss/turbopack"],as:"*.css"}}}};
export default nextConfig;
