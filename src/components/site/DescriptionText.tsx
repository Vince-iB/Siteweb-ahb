import {richRuns,richFontCss} from '@/lib/richDescription';
export function DescriptionText({value}:{value?:string|null}){
 const css=richFontCss(value);
 return <>{css&&<style>{css}</style>}{richRuns(value).map((run:{text:string;style:React.CSSProperties},i:number)=><span key={i} style={run.style}>{run.text}</span>)}</>;
}
