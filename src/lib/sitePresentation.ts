export const safeLink=(s?:string,fallback='/')=>s&&(/^\/(?![\/\\])[^\\\s]*$/.test(s)||/^https?:\/\//i.test(s))?s:fallback;
export const safeImage=(s?:string,fallback='/images/fond2.png')=>safeLink(s,fallback);
