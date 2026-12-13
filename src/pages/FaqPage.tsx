const FAQS = [
  {
    q: 'Do you ship across India?',
    a: 'Yes — we now ship across India with complimentary insured delivery on all orders.',
  },
  {
    q: 'What materials do you use?',
    a: 'Every bag is cut from full-grain Italian leather, vegetable-tanned and hand-stitched at our workshop.',
  },
  {
    q: 'Can I return a bag?',
    a: 'Returns are accepted within 14 days of delivery, unused and in original packaging.',
  },
  {
    q: 'How long does delivery take?',
    a: 'Standard delivery across India takes 5–7 business days. Express options are available at checkout.',
  },
  {
    q: 'Do you offer bespoke orders?',
    a: 'Yes — contact the atelier for custom sizes, leathers and hardware.',
  },
];

export function FaqPage() {
  return (
    <section className="py-20 px-5 md:px-10">
      <div className="mx-auto max-w-[1680px]">
        <p className="label text-burgundy mb-2">FAQ</p>
        <h1 className="display mt-0 mb-12 text-[clamp(40px,6vw,64px)]">Frequently asked questions</h1>
        <div className="space-y-4">
          {FAQS.map(({q, a}, i) => (
            <div key={i} className="border-b border-bone/10 pb-6">
              <p className="text-[13px] text-bone mb-2">{q}</p>
              <p className="text-[13px] text-bone/60 leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}