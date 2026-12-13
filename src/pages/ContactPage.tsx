export function ContactPage() {
  return (
    <section className="py-20 px-5 md:px-10">
      <div className="mx-auto max-w-[1680px]">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-24">
          <div>
            <p className="label text-burgundy">Contact</p>
            <h1 className="display mt-2 text-[clamp(40px,6vw,64px)] mb-6">Talk to the atelier</h1>
            <p className="text-[13px] text-bone/60 leading-relaxed mb-6">
              Have a question about our bags, bespoke orders or a private viewing? Get in touch.
            </p>
            <p className="text-[13px] text-bone/60 leading-relaxed mb-6">
              Now shipping across India. All orders are sent with complimentary insured delivery.
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <a href="mailto:hello@[brand].com" className="label h-10 flex items-center gap-3 border-b border-bone/10 pb-2 hover:border-bone transition-colors">
              <span>hello@[brand].com</span>
            </a>
            <a href="https://instagram.com/[brand]" className="label h-10 flex items-center gap-3 border-b border-bone/10 pb-2 hover:border-bone transition-colors">
              <span>Instagram</span>
            </a>
            <a href="https://wa.me/+919999999999" className="label h-10 flex items-center gap-3 border-b border-bone/10 pb-2 hover:border-bone transition-colors">
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}