import {EditorialNews} from '@/components/site/EditorialFilters';
import {VisualPage} from '@/components/site/VisualPage';
import {ActualitesVisualHero} from '@/components/site/OriginalVisualHeroes';
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { DotPattern } from "@/components/ui/DotPattern";
import { Watermark } from "@/components/ui/Watermark";
import {getSite,pageOf} from "@/lib/site";

const defaultMetadata: Metadata = {
  title: "Actualités",
  description: "Toute l'actualité de l'Avignon Handball : vie du club, équipes et événements.",
  alternates: { canonical: "/actualites" },
};
export async function generateMetadata():Promise<Metadata>{const page=pageOf(await getSite(),"actualites");return {...defaultMetadata,title:page?.seo_title||page?.title||defaultMetadata.title,description:page?.seo_description||page?.intro||defaultMetadata.description};}




export default async function ActualitesPage() {const data=await getSite();const page=pageOf(data,"actualites");
  return (
    <VisualPage slug="actualites" page={page} hero={<ActualitesVisualHero/>} slots={{'native-1':(<div className="ah-editorial-surface relative overflow-hidden py-20 sm:py-28">
        <Watermark word="ACTUS" />
        <DotPattern />

        <Container className="relative">
          <EditorialNews posts={data.posts} teams={data.teams} quotes={data.quotes}/>
        </Container>
      </div>)}}/>
  );
}
