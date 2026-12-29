// Undefined preserves the historical stylesheet; 0 deliberately removes the shade.
export function verticalBannerOpacity(value){return typeof value==='number'&&Number.isFinite(value)?Math.min(100,Math.max(0,value))/100:undefined;}
