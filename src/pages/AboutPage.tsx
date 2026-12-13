import {brand, products} from '../content';

export function AboutPage() {
  return (
    <section className="py-20 px-5 md:px-10">
      <div className="mx-auto max-w-[1680px]">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-24">
          <div>
            <p className="label text-burgundy">About</p>
            <h1 className="display mt-2 text-[clamp(40px,6vw,64px)] mb-6">
              Old-money quiet luxury from our leather workshop
            </h1>
            <p className="text-[13px] text-bone/60 leading-relaxed mb-6">
              {brand.name} is a premium bag house dedicated to the craft of leather. Every bag is cut
              from full-grain Italian leather, vegetable-tanned and hand-stitched at our workshop.
            </p>
            <p className="text-[13px] text-bone/60 leading-relaxed mb-6">
              We believe in quiet luxury — no logos, no noise, just beautiful things that age with
              grace. Handbags, totes and backpacks made to be carried for a lifetime.
            </p>
          </div>
          <div className="flex items-center justify-center">
            <div className="aspect-square overflow-hidden rounded-[24px] bg-[#cfcac5] shadow-2xl">
              <img src={products[0].image} alt="Atelier" className="h-full w-full object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}