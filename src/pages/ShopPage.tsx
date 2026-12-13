import {useState} from 'react';
import {Link} from 'react-router';
import {BagConveyor} from '../components/BagConveyor';
import {products, formatPrice} from '../content';
import {bagStore} from '../lib/bag';

export function ShopPage() {
  const [filter, setFilter] = useState<'all' | 'Handbags' | 'Totes' | 'Backpacks'>('all');

  const filtered = filter === 'all' ? products : products.filter((p) => p.eyebrow === filter);

  return (
    <section className="py-20 px-5 md:px-10">
      <div className="mx-auto max-w-[1680px]">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
          <div>
            <p className="label text-burgundy">The Collection</p>
            <h1 className="display mt-2 text-[clamp(40px,6vw,72px)]">All bags</h1>
            <p className="mt-4 text-[13px] text-bone/60 max-w-[60ch]">
              Explore our handbags, totes and backpacks — each hand-finished in our leather workshop.
            </p>
          </div>
          <div className="flex gap-2">
            {(['all', 'Handbags', 'Totes', 'Backpacks'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`label h-9 px-4 rounded-full border transition-colors ${
                  filter === f ? 'bg-burgundy text-bone border-burgundy' : 'border-bone/20 text-bone/60 hover:text-bone hover:border-bone'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <BagConveyor
          items={filtered.map((p) => ({
            id: p.id,
            name: p.name.join(' '),
            description: p.description,
            price: formatPrice(p.price),
            tier: (p.index ? Number(p.index) % 5 + 1 : 3) as 1 | 2 | 3 | 4 | 5,
            image: p.image,
            details: p.specs.map(([k, v]) => `${k}: ${v}`),
          }))}
          heading="BagConveyor"
          eyebrow="The Collection"
          onAdd={(item) => {
            bagStore.add(item.id, 1);
            bagStore.flash(item.id);
          }}
        />

        <div className="mt-20 grid gap-8 md:grid-cols-3">
          {filtered.map((p) => (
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
              <h3 className="display mt-0 text-[clamp(24px,3vw,32px)] mb-2">
                {p.name[0]} <em>{p.name[1]}</em>
              </h3>
              <p className="text-[13px] text-bone/60 mb-4 line-clamp-2">{p.description}</p>
              <div className="mt-auto flex items-center justify-between">
                <div>
                  <p className="label text-bone/40">N°{p.index}</p>
                  <p className="text-[14px] tabular-nums text-bone">{formatPrice(p.price)}</p>
                </div>
                <Link
                  to={`/product/${p.id}`}
                  className="glint label h-10 rounded-full bg-burgundy px-5 text-bone"
                >
                  View
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}