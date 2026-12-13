import {useParams} from 'react-router';
import {products, formatPrice} from '../content';
import {bagStore} from '../lib/bag';

export function ProductPage() {
  const {handle} = useParams();
  const product = products.find((p) => p.id === handle);

  if (!product) {
    return (
      <section className="py-20 px-5 md:px-10 text-center">
        <div className="mx-auto max-w-[1680px]">
          <h1 className="display text-[clamp(40px,6vw,72px)] mb-4">Bag not found</h1>
          <p className="text-[13px] text-bone/60 max-w-[60ch] mx-auto">
            The bag you're looking for doesn't exist.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 px-5 md:px-10">
      <div className="mx-auto max-w-[1680px]">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
          <div>
            <div className="aspect-square overflow-hidden rounded-[24px] bg-[#cfcac5] mb-6">
              <img
                src={product.image}
                alt={product.name.join(' ')}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex gap-4">
              {product.specs.map(([k, v]) => (
                <button key={k} className="label px-3 py-2 rounded-full border border-bone/15 text-bone/70 hover:border-bone hover:text-bone">
                  {v}
                </button>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-6">
            <p className="label text-burgundy">{product.eyebrow}</p>
            <h1 className="display text-[clamp(40px,6vw,64px)] mb-4">
              {product.name[0]} <em>{product.name[1]}</em>
            </h1>
            <p className="text-[13px] text-bone/60 leading-relaxed mb-6">{product.description}</p>
            <p className="text-[13px] text-bone/60 mb-2">
              <span className="font-medium text-bone">Material:</span> {product.material}
            </p>
            <dl className="grid grid-cols-2 gap-4 border-t border-bone/10 pt-4">
              {product.specs.map(([k, v]) => (
                <div key={k} className="col-span-2">
                  <dt className="label text-bone/40 mb-1">{k}</dt>
                  <dd className="text-[13px] text-bone">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-auto flex flex-col gap-4">
              <div className="flex items-baseline justify-between gap-4">
                <p className="label text-bone/50">Price</p>
                <p className="display text-[32px] tabular-nums text-bone">{formatPrice(product.price)}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  bagStore.add(product.id, 1);
                  bagStore.flash(product.id);
                }}
                className="glint label h-13 rounded-full bg-burgundy text-bone"
              >
                <span className="relative z-10">Add to bag</span>
              </button>
              <p className="text-[11px] text-bone/35 text-center">
                Complimentary insured delivery across India.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-20 border-t border-bone/10 pt-8">
          <h2 className="display mb-8 text-[clamp(32px,5vw,48px)]">Related bags</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {products
              .filter((p) => p.id !== product.id)
              .map((p) => (
                <article key={p.id} data-reveal className="group relative overflow-hidden rounded-[24px] bg-card border border-border p-6">
                  <div className="aspect-[4/5] overflow-hidden rounded-[20px] mb-4 bg-[#cfcac5]">
                    <img
                      src={p.image}
                      alt={p.name.join(' ')}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                      loading="lazy"
                    />
                  </div>
                  <p className="label text-bone/50 mb-1">{p.eyebrow}</p>
                  <h3 className="display mt-0 text-[24px] mb-2">
                    {p.name[0]} <em>{p.name[1]}</em>
                  </h3>
                  <p className="text-[14px] tabular-nums text-bone font-medium">{formatPrice(p.price)}</p>
                </article>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}