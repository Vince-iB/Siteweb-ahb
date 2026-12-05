export function point(p){if(p?.latitude==null||p?.longitude==null||p.latitude===''||p.longitude==='')return null;const lat=Number(p.latitude),lon=Number(p.longitude);return Number.isFinite(lat)&&Number.isFinite(lon)&&Math.abs(lat)<=85&&Math.abs(lon)<=180?[lon,lat]:null;}
export function pointLabel(p){return [p?.name,p?.address,p?.city].filter(Boolean).join(', ');}
export function travelLinks(t){const dest=point(t?.destination)?.slice().reverse().join(',')||pointLabel(t?.destination),origin=point(t?.origin)?.slice().reverse().join(',')||pointLabel(t?.origin);return dest?{google:'https://www.google.com/maps/dir/?api=1&travelmode=driving&destination='+encodeURIComponent(dest)+(origin?'&origin='+encodeURIComponent(origin):''),waze:'https://www.waze.com/ul?'+(point(t?.destination)?'ll='+encodeURIComponent(dest):'q='+encodeURIComponent(dest))+'&navigate=yes'}:null;}
export function routeResult(r){const coords=r?.geometry?.coordinates;if(r?.geometry?.type!=='LineString'||!Array.isArray(coords)||coords.length<2||coords.length>30000||!coords.every(c=>Array.isArray(c)&&c.length>=2&&point({longitude:c[0],latitude:c[1]})))throw Error('Géométrie IGN non reconnue.');const distance=Number(r.distance),duration=Number(r.duration);if(r.distance==null||r.duration==null||!Number.isFinite(distance)||!Number.isFinite(duration)||distance<0||duration<0)throw Error('Distance ou durée IGN invalide.');return {geometry:coords.map(c=>c.slice(0,2)),distance_km:distance,duration_min:duration};}

/** Complete the public RPC with only the fields already published on the match.
 * Do not infer the home/away side from club names (including conventions).
 * Do not display a route whose destination disagrees with the published points.
 */
export function matchTravel(match, travel) {
  const published = {name:match.venue,address:match.address,city:match.city,latitude:match.latitude,longitude:match.longitude};
  const supplied = travel?.destination || {};
  const coords = point(supplied) ? supplied : point(published) ? published : {};
  const destination = {...published,...Object.fromEntries(Object.entries(supplied).filter(([,v])=>v!=null&&v!=='')),latitude:coords.latitude,longitude:coords.longitude};
  const side = travel?.side || 'unknown';
  const origin = side==='away' ? travel?.origin : undefined;
  const route = origin && point(origin) && point(supplied) && point(destination) ? travel?.route : undefined;
  return {id:match.id,side,destination,origin,route,route_key:travel?.route_key};
}

export function mapGeometry(travel){
  const coordinates=travel?.route?.geometry;
  if(travel?.side!=='away'||!point(travel.origin)||!point(travel.destination)||!Array.isArray(coordinates)||coordinates.length<2||coordinates.length>30000)return [];
  return coordinates.every(c=>Array.isArray(c)&&c.length>=2&&point({longitude:c[0],latitude:c[1]}))?coordinates.map(c=>[Number(c[0]),Number(c[1])]):[];
}
