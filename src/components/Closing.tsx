import {type CSSProperties} from 'react';
import {brand, formatPrice, products, set} from '../content';
import {bagStore} from '../lib/bag';
import {useReveals} from '../hooks/useReveals';
import {BagConveyor} from './BagConveyor';

export function Closing() {
  const ref = useReveals<HTMLElement>();
  const total = products.reduce((sum, product) => sum + product.price, 0);
  const conveyorItems = products.map((product, index) => ({
    id: product.id,
    name: product.name.join(' '),
    description: product.description,
    price: formatPrice(product.price),
    tier: (index + 1) as 1 | 2 | 3,
    image: product.image,
    details: product.specs.map(([label, value]) => `${label}: ${value}`),
  }));

  const addSet = () => {
    products.forEach((product) => bagStore.add(product.id, 1));
    bagStore.flash('set');
  };

  return (
    <section
      ref={ref}
      id="collection"
      className="relative z-10 -mt-[12svh] rounded-t-[clamp(28px,4vw,64px)] bg-bone px-5 pt-[clamp(72px,12vh,140px)] pb-[clamp(64px,10vh,120px)] text-ink md:px-10"
    >
      <div className="mx-auto max-w-[1680px]">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p data-reveal className="label text-cognac">{brand.collection}</p>
            <h2 data-reveal style={{'--d': '80ms'} as CSSProperties} className="display mt-4 text-[clamp(52px,8.6vw,164px)]">
              <span className="uppercase">Made to</span>
              <br />
              <em>be carried.</em>
            </h2>
          </div>
          <p data-reveal style={{'--d': '160ms'} as CSSProperties} className="max-w-[40ch] text-[14px] leading-[1.7] text-ink/60 md:col-span-4 md:justify-self-end">
            Three enduring silhouettes, cut from beautiful leather and finished by hand. Find your everyday piece on the moving atelier line.
          </p>
        </div>

        <div
          data-reveal
          className="mt-[clamp(42px,8vh,96px)]"
          style={{
            '--color-background': '#eee7dc',
            '--color-foreground': '#2b1d13',
            '--color-card': '#e0d2c1',
            '--color-card-foreground': '#2b1d13',
            '--color-muted-foreground': '#725f4d',
            '--color-border': '#c1ad97',
            '--color-ring': '#8c512e',
            '--color-chart-1': '#a45b37',
            '--color-chart-2': '#c49a68',
            '--color-chart-3': '#73513b',
            '--color-chart-4': '#d8c3a6',
            '--color-chart-5': '#8c512e',
          } as CSSProperties}
        >
          <BagConveyor
            items={conveyorItems}
            eyebrow="A closer look"
            heading="The pieces"
            caption="Full-grain leather. Considered for years, not seasons."
            legend={{1: 'Everyday', 2: 'City', 3: 'Travel'}}
            onAdd={(item) => {
              bagStore.add(item.id);
              bagStore.flash(item.id);
            }}
            action={
              <button
                type="button"
                onClick={addSet}
                className="label rounded-full border border-ink/20 px-5 py-3 text-ink transition-colors hover:bg-ink hover:text-bone focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cognac"
              >
                Add the carry set · {formatPrice(total)}
              </button>
            }
          />
        </div>

        <div
          id="atelier"
          data-reveal
          className="mt-[clamp(58px,10vh,120px)] grid gap-8 border-t border-ink/15 pt-8 md:grid-cols-12 md:items-end"
        >
          <div className="md:col-span-7">
            <p className="label text-cognac">A slower kind of making</p>
            <h3 className="display mt-4 text-[clamp(40px,6vw,88px)]">
              Made by hand.
              <br />
              <em>Made to stay.</em>
            </h3>
          </div>
          <div className="md:col-span-5 md:justify-self-end">
            <p className="max-w-[48ch] text-[14px] leading-[1.7] text-ink/60">
              {set.body} Each hide is chosen for its character, then cut, stitched and finished with care in our atelier.
            </p>
            <a href="#contact" className="label mt-6 inline-flex min-h-11 items-center border-b border-cognac/50 text-cognac transition-colors hover:border-cognac hover:text-ink">
              Discover the atelier
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
