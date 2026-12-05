// Explicit archive route keeps the CMS page and the new detail routes compatible.
import EditorialPage,{generateMetadata as editorialMetadata} from '../[slug]/page';
type Props={searchParams:Promise<{__studio?:string}>};
const params=Promise.resolve({slug:'paroles-coachs'});
export function generateMetadata({searchParams}:Props){return editorialMetadata({params,searchParams});}
export default function CoachArchivePage({searchParams}:Props){return EditorialPage({params,searchParams});}
