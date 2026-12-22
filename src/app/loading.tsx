import Image from 'next/image';

export default function Loading() {
  return (
    <main id="main-content" className="ah-club-loader" aria-busy="true">
      <div className="ah-club-loader__content">
        <Image src="/images/staff-avatars/h1.webp" alt="" width={148} height={148} unoptimized loading="eager" className="ah-club-loader__wolf" />
        <p className="ah-club-loader__name" aria-hidden="true">Avignon Handball</p>
        <div className="ah-club-loader__track" aria-hidden="true"><span /></div>
        <p className="ah-club-loader__status" role="status">Chargement de la page…</p>
      </div>
    </main>
  );
}
