import Link from 'next/link';
import './voyage.css';
export function VoyageBanner(){return <Link className="ah-voyage-banner" href="/la-horde/grand-voyage">
 {/* eslint-disable-next-line @next/next/no-img-element */}
 <img src="/images/staff-avatars/h1.webp" alt="" width={64} height={64}/>
 <span><strong>Le Grand Voyage de la Horde</strong>Tous nos kilomètres mis bout à bout : jusqu’où la meute est-elle arrivée ?</span><b aria-hidden="true">→</b>
</Link>;}
