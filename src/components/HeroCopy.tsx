import {type Ref} from 'react';
import {brand, formatPrice, products} from '../content';

/**
 * The hero frame's type: a restrained headline, one supporting line and
 * a compact bag preview for shoppers who arrive mid-scroll.
 * Every `[data-out]` node is blurred away by the Stage as the camera moves.
 */
export function HeroCopy({ref}: {ref?: Ref<HTMLDivElement>}) {
  const feature = products[2];
  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 z-10">
      <div
        data-out
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(60%_70%_at_0%_20%,rgb(8_7_6/0.7),transparent_70%),radial-gradient(45%_35%_at_0%_100%,rgb(8_7_6/0.65),transparent_75%)]"
      />

      <div className="absolute inset-x-0 top-0 mx-auto max-w-[1680px] px-5 pt-[clamp(124px,20vh,210px)] md:px-10">
        <p data-out className="label mb-5 text-bone/55">{brand.collection}</p>
        <h1 data-out className="display text-brass max-md:text-[clamp(48px,11vw,72px)] md:text-[clamp(68px,8vw,138px)]">
          Carry <em>what</em>
          <br />
          matters.
        </h1>
      </div>

      <div className="relative mx-auto flex h-full max-w-[1680px] items-end justify-between gap-10 px-5 pb-8 md:px-10 md:pb-12">
        <p data-out className="max-w-[30ch] text-[14px] leading-[1.5] text-bone/80 md:text-[15px]">
          {brand.line}
        </p>
        <div data-out className="flex shrink-0 items-center gap-4 max-md:hidden">
          <div className="text-right">
            <p className="label text-bone/55">N°{feature.index}</p>
            <p className="mt-1.5 text-[14px] font-medium text-bone">{feature.name.join(' ')}</p>
            <p className="display mt-1 text-[22px] text-bone">{formatPrice(feature.price)}</p>
          </div>
          <div className="size-[104px] overflow-hidden rounded-[22px] bg-ink-3 shadow-[0_24px_60px_-18px_rgb(177_117_71/0.28)]">
            <img src={feature.image} alt="" className="h-full w-full object-contain p-2" />
          </div>
        </div>
      </div>
    </div>
  );
}
