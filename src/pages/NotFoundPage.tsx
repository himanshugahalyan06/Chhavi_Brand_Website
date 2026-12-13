import {Link} from 'react-router';

export function NotFoundPage() {
  return (
    <section className="py-20 px-5 md:px-10 text-center">
      <div className="mx-auto max-w-[1680px]">
        <h1 className="display text-[clamp(60px,12vw,160px)] mb-4">404</h1>
        <p className="text-[13px] text-bone/60 mb-8 max-w-[60ch] mx-auto">
          Page not found. Return to the atelier.
        </p>
        <Link to="/" className="glint label h-12 rounded-full bg-burgundy px-8 text-bone">
          Back home
        </Link>
      </div>
    </section>
  );
}