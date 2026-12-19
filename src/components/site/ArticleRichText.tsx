import {DescriptionText} from './DescriptionText';
import {hasRichText} from '@/lib/richDescription';
import {Fragment} from 'react';
import {richBlocks} from '@/lib/editorialModel';
type Token={type:string;text:string;href?:string};
type Block={type:string;lines:Token[][]};
function Inline({tokens}:{tokens:Token[]}){return <>{tokens.map((t,i)=>t.type==='bold'?<strong key={i}>{t.text}</strong>:t.type==='italic'?<em key={i}>{t.text}</em>:t.type==='link'&&t.href?<a key={i} href={t.href} className="text-club-gold underline break-words" rel="noreferrer">{t.text}</a>:<Fragment key={i}>{t.text}</Fragment>)}</>}
export function ArticleRichText({body,format}:{body?:string;format?:string}){if(hasRichText(body))return <div className="whitespace-pre-wrap leading-relaxed break-words"><DescriptionText value={body}/></div>;const blocks=richBlocks(body||'',format||'plain') as Block[];return <div className="space-y-5 leading-relaxed break-words">{blocks.map((b,i)=>{const inline=<Inline tokens={b.lines[0]}/>;if(b.type==='h2')return <h2 key={i} className="font-display text-4xl mt-8">{inline}</h2>;if(b.type==='h3')return <h3 key={i} className="font-display text-2xl mt-6">{inline}</h3>;if(b.type==='quote')return <blockquote key={i} className="border-l-4 border-club-yellow pl-4 italic">{inline}</blockquote>;if(b.type==='ul'||b.type==='ol'){const Tag=b.type;return <Tag key={i} className={`${b.type==='ul'?'list-disc':'list-decimal'} pl-6 space-y-2`}>{b.lines.map((l,j)=><li key={j}><Inline tokens={l}/></li>)}</Tag>}return <p key={i} className="whitespace-pre-wrap">{inline}</p>})}</div>}
