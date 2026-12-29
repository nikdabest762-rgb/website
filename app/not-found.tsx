import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-x grid min-h-[80vh] place-items-center pt-[76px] text-center">
      <div>
        <p className="eyebrow justify-center">404</p>
        <h1 className="h-display mt-4 text-5xl">This page went up in smoke.</h1>
        <p className="mt-4 text-stone-light">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-primary">Back to home</Link>
          <Link href="/contact" className="btn-ghost">Contact us</Link>
        </div>
      </div>
    </section>
  );
}
