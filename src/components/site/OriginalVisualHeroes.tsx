"use client";
import {DescriptionText} from '@/components/site/DescriptionText';
import {cleanPosition} from '@/lib/visualPageModel';
import Image from 'next/image';
import {Container} from '@/components/ui/Container';
import {safeImage} from '@/lib/sitePresentation';
import {useVisualPage,StudioText} from './VisualPage';
import {ahKademieStages as stageDesign} from '@/data/ahkademie';
const projetLinks=[{href:'#histoire',label:'Histoire'},{href:'#projet-technique',label:'Projet technique'},{href:'#staff',label:'Le staff'},{href:'/installations',label:'Installations'}];
const academyLinks=stageDesign.map(stage=>({href:`#${stage.slug}`,label:stage.name}));

export function ProjetClubVisualHero(){const page=useVisualPage();return (<section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={safeImage(page?.cover_url,"/images/slider4.jpg")}
            alt=""
            aria-hidden
            fill
            priority
            sizes="100vw"
            className={`object-cover ${page?.mobile_cover_url?"hidden sm:block":""}`} style={{objectPosition:cleanPosition(page?.cover_position)}}
          />
          {page?.mobile_cover_url&&<Image src={safeImage(page.mobile_cover_url)} alt="" fill sizes="100vw" className="object-cover sm:hidden" style={{objectPosition:cleanPosition(page?.cover_position)}}/>}
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-club-blue-darkest via-club-blue-darkest/85 to-club-blue-darkest/40"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-r from-club-blue-darkest/90 via-club-blue-darkest/40 to-transparent"
          />
        </div>

        <Container className="relative py-28 sm:py-40">
          <span className="inline-block rounded-full border border-white/15 bg-club-blue-darkest/40 px-4 py-1.5 font-subtitle text-xs tracking-[0.2em] text-club-text uppercase backdrop-blur-sm">
            Histoire · Projet · Valeurs
          </span>
          <h1 className="font-display text-6xl sm:text-7xl leading-[0.95] text-white mt-5"><StudioText id="hero" field="title">{page?.title&&page.title!=='Le Projet Club'?page.title:<> 
            LE PROJET
            <br />
            <span className="text-club-yellow">CLUB</span>
           </>}</StudioText></h1>
          <p className="font-subtitle text-sm tracking-[0.3em] text-club-yellow uppercase mt-4">
            La Force d&apos;un Clan
          </p>
          <p className="font-sans text-lg text-club-text mt-4 max-w-xl leading-relaxed"><StudioText id="hero" field="intro">{page?.intro?<DescriptionText value={page.intro}/>:<>
            Du cœur du Vaucluse aux parquets de France — l&apos;histoire d&apos;un club qui grandit
            sans jamais oublier ses valeurs.
          </>}</StudioText></p>

          <nav className="flex flex-wrap gap-x-6 gap-y-2 mt-10 border-t border-white/10 pt-6 max-w-2xl">
            {projetLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-subtitle text-xs uppercase tracking-[0.15em] text-club-text-muted transition-colors hover:text-club-yellow"
              >
                {link.label} →
              </a>
            ))}
          </nav>
        </Container>
      </section>);}

export function AhkademieVisualHero(){const page=useVisualPage();return (<section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={safeImage(page?.cover_url,"/images/slider6.jpg")}
            alt=""
            aria-hidden
            fill
            priority
            sizes="100vw"
            className={`object-cover ${page?.mobile_cover_url?"hidden sm:block":""}`} style={{objectPosition:cleanPosition(page?.cover_position)}}
          />
          {page?.mobile_cover_url&&<Image src={safeImage(page.mobile_cover_url)} alt="" fill sizes="100vw" className="object-cover sm:hidden" style={{objectPosition:cleanPosition(page?.cover_position)}}/>}
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-club-blue-darkest via-club-blue-darkest/85 to-club-blue-darkest/40"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-r from-club-blue-darkest/90 via-club-blue-darkest/40 to-transparent"
          />
        </div>

        <Container className="relative py-28 sm:py-40">
          <span className="inline-block rounded-full border border-white/15 bg-club-blue-darkest/40 px-4 py-1.5 font-subtitle text-xs tracking-[0.2em] text-club-text uppercase backdrop-blur-sm">
            Saison 2026 / 2027
          </span>
          <h1 className="font-display text-6xl sm:text-7xl leading-[0.95] text-white mt-5"><StudioText id="hero" field="title">{page?.title&&!/^ah.kad[eé]mie$/i.test(page.title)?page.title:<> 
            L&apos;AH&apos;<span className="text-club-yellow">KADÉMIE</span>
           </>}</StudioText></h1>
          <p className="font-sans text-lg text-club-text mt-4 max-w-xl leading-relaxed"><StudioText id="hero" field="intro">{page?.intro?<DescriptionText value={page.intro}/>:<>
            L&apos;AH&apos;KADÉMIE accompagne les enfants et les adolescents au fil de leur découverte
            du handball, du BabyHand aux U18. Les ententes permettent à nos équipes engagées au niveau
            national de réunir les talents des clubs partenaires.
          </>}</StudioText></p>

          <nav className="flex flex-wrap gap-x-6 gap-y-2 mt-10 border-t border-white/10 pt-6 max-w-2xl">
            {academyLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-subtitle text-xs uppercase tracking-[0.15em] text-club-text-muted transition-colors hover:text-club-yellow"
              >
                {link.label} →
              </a>
            ))}
          </nav>
        </Container>
      </section>);}

export function SeniorsVisualHero({count}:{count:number}){const page=useVisualPage();return (<section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={safeImage(page?.cover_url,"/images/slider5.jpg")}
            alt=""
            aria-hidden
            fill
            priority
            sizes="100vw"
            className={`object-cover ${page?.mobile_cover_url?"hidden sm:block":""}`} style={{objectPosition:cleanPosition(page?.cover_position)}}
          />
          {page?.mobile_cover_url&&<Image src={safeImage(page.mobile_cover_url)} alt="" fill sizes="100vw" className="object-cover sm:hidden" style={{objectPosition:cleanPosition(page?.cover_position)}}/>}
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-club-blue-darkest via-club-blue-darkest/85 to-club-blue-darkest/40"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-r from-club-blue-darkest/90 via-club-blue-darkest/40 to-transparent"
          />
        </div>

        <Container className="relative py-28 sm:py-40">
          <span className="inline-block rounded-full border border-white/15 bg-club-blue-darkest/40 px-4 py-1.5 font-subtitle text-xs tracking-[0.2em] text-club-text uppercase backdrop-blur-sm">
            {count} équipe{count!==1?'s':''}, un seul état d&apos;esprit
          </span>
          <h1 className="font-display text-6xl sm:text-7xl leading-[0.95] text-white mt-5"><StudioText id="hero" field="title">{page?.title&&!/^les s[eé]niors$/i.test(page.title)?page.title:<> 
            LES <span className="text-club-yellow">SENIORS</span>
           </>}</StudioText></h1>
          <p className="font-sans text-lg text-club-text mt-4 max-w-xl leading-relaxed"><StudioText id="hero" field="intro">{page?.intro?<DescriptionText value={page.intro}/>:<>
            Nos équipes seniors représentent le club en championnat, de la Départementale à la
            Nationale 3. Les groupes loisirs mixtes retrouvent le plaisir du jeu et participent à des
            rencontres.
          </>}</StudioText></p>
        </Container>
      </section>);}

export function ActualitesVisualHero(){const page=useVisualPage();return (<section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={safeImage(page?.cover_url,"/images/slider3.jpg")}
            alt=""
            aria-hidden
            fill
            priority
            sizes="100vw"
            className={`object-cover ${page?.mobile_cover_url?"hidden sm:block":""}`} style={{objectPosition:cleanPosition(page?.cover_position)}}
          />
          {page?.mobile_cover_url&&<Image src={safeImage(page.mobile_cover_url)} alt="" fill sizes="100vw" className="object-cover sm:hidden" style={{objectPosition:cleanPosition(page?.cover_position)}}/>}
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-club-blue-darkest via-club-blue-darkest/85 to-club-blue-darkest/40"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-r from-club-blue-darkest/90 via-club-blue-darkest/40 to-transparent"
          />
        </div>

        <Container className="relative py-28 sm:py-40">
          <span className="inline-block rounded-full border border-white/15 bg-club-blue-darkest/40 px-4 py-1.5 font-subtitle text-xs tracking-[0.2em] text-club-text uppercase backdrop-blur-sm">
            Le club en action
          </span>
          <h1 className="font-display text-6xl sm:text-7xl leading-[0.95] text-white mt-5"><StudioText id="hero" field="title">{page?.title&&page.title!=='Actualités'?page.title:<> 
            ACTUALITÉS
           </>}</StudioText></h1>
          <p className="font-sans text-lg text-club-text mt-4 max-w-xl leading-relaxed"><StudioText id="hero" field="intro">{page?.intro?<DescriptionText value={page.intro}/>:<>
            Vie du club, équipes, événements&nbsp;: tout ce qui se passe à l&apos;Avignon Handball,
            saison après saison.
          </>}</StudioText></p>
        </Container>
      </section>);}

export function PartenairesVisualHero(){const page=useVisualPage();return (<section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={safeImage(page?.cover_url,"/images/slider2.jpg")}
            alt=""
            aria-hidden
            fill
            priority
            sizes="100vw"
            className={`object-cover ${page?.mobile_cover_url?"hidden sm:block":""}`} style={{objectPosition:cleanPosition(page?.cover_position)}}
          />
          {page?.mobile_cover_url&&<Image src={safeImage(page.mobile_cover_url)} alt="" fill sizes="100vw" className="object-cover sm:hidden" style={{objectPosition:cleanPosition(page?.cover_position)}}/>}
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-club-blue-darkest via-club-blue-darkest/85 to-club-blue-darkest/40"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-r from-club-blue-darkest/90 via-club-blue-darkest/40 to-transparent"
          />
        </div>

        <Container className="relative py-28 sm:py-40">
          <span className="inline-block rounded-full border border-white/15 bg-club-blue-darkest/40 px-4 py-1.5 font-subtitle text-xs tracking-[0.2em] text-club-text uppercase backdrop-blur-sm">
            Ils nous soutiennent
          </span>
          <h1 className="font-display text-6xl sm:text-7xl leading-[0.95] text-white mt-5"><StudioText id="hero" field="title">{page?.title&&page.title!=='Nos partenaires'?page.title:<> 
            NOS PARTENAIRES
           </>}</StudioText></h1>
          <p className="font-sans text-lg text-club-text mt-4 max-w-xl leading-relaxed"><StudioText id="hero" field="intro">{page?.intro?<DescriptionText value={page.intro}/>:<>
            Merci aux collectivités, entreprises et commerçants qui accompagnent Avignon Handball.
            Découvrez leurs activités, leurs coordonnées et les avantages réservés aux licenciés
            lorsqu&apos;ils en proposent.
          </>}</StudioText></p>
        </Container>
      </section>);}

export function ContactVisualHero(){const page=useVisualPage();return (<section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={safeImage(page?.cover_url,"/images/slider7.jpg")}
            alt=""
            aria-hidden
            fill
            priority
            sizes="100vw"
            className={`object-cover ${page?.mobile_cover_url?"hidden sm:block":""}`} style={{objectPosition:cleanPosition(page?.cover_position)}}
          />
          {page?.mobile_cover_url&&<Image src={safeImage(page.mobile_cover_url)} alt="" fill sizes="100vw" className="object-cover sm:hidden" style={{objectPosition:cleanPosition(page?.cover_position)}}/>}
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-club-blue-darkest via-club-blue-darkest/85 to-club-blue-darkest/40"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-r from-club-blue-darkest/90 via-club-blue-darkest/40 to-transparent"
          />
        </div>

        <Container className="relative py-28 sm:py-40">
          <span className="inline-block rounded-full border border-white/15 bg-club-blue-darkest/40 px-4 py-1.5 font-subtitle text-xs tracking-[0.2em] text-club-text uppercase backdrop-blur-sm">
            Écrivez-nous
          </span>
          <h1 className="font-display text-6xl sm:text-7xl leading-[0.95] text-white mt-5"><StudioText id="hero" field="title">{page?.title&&page.title!=='Contact'?page.title:<> 
            NOUS <span className="text-club-yellow">CONTACTER</span>
           </>}</StudioText></h1>
          <p className="font-sans text-lg text-club-text mt-4 max-w-xl leading-relaxed"><StudioText id="hero" field="intro">{page?.intro?<DescriptionText value={page.intro}/>:<>
            Une question sur les inscriptions, les matchs, les entraînements, le bénévolat ou les
            partenariats&nbsp;? Choisissez le motif de votre demande, nous la transmettrons à la
            personne concernée.
          </>}</StudioText></p>
        </Container>
      </section>);}
