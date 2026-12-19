import {richRuns} from '@/lib/richDescription';
export function DescriptionText({value}:{value?:string|null}){
 return <>{richRuns(value).map((run:{text:string;style:React.CSSProperties},i:number)=><span key={i} style={run.style}>{run.text}</span>)}</>;
}
