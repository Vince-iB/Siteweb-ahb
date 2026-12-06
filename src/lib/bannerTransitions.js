export const effects=['fade','slide','vertical','zoom','crosszoom','diagonal','blur','curtain'];
export function resolveEffect(slide,settings,index){const name=slide?.transition&&slide.transition!=='inherit'?slide.transition:settings?.heroTransition||'fade';return name==='random'?effects[((index%effects.length)+effects.length)%effects.length]:effects.includes(name)?name:'fade';}
export function durationMs(slide,settings){return Math.max(200,Math.min(2500,Number(slide?.transition_ms||settings?.heroTransitionMs)||800));}
export function bannerVideo(url){return typeof url==='string'&&/^https:\/\/regie-assets\.avignonhandball\.fr\/files\/[a-f0-9]{2}\/[a-f0-9]{64}\/original\.(mp4|webm)$/.test(url)?url:'';}
export function bannerTime(slide,settings){return Math.max(2,Math.min(60,Number(slide?.duration||settings?.heroSeconds)||4))*1000;}
