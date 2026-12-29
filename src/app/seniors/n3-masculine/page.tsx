import {teamHref} from '@/lib/teamLinks';
import {getSite} from "@/lib/site";import {redirect,notFound} from "next/navigation";
export default async function LegacyTeam(){const d=await getSite();const team=d.teams.find(t=>/n\s*3/i.test(t.name)&&/masc|homme/i.test(`${t.name} ${t.category}`));if(!team)notFound();redirect(teamHref(team))}
