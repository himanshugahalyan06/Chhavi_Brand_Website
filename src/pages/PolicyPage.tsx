type PolicyPageProps = {title: string};

export function PolicyPage({title}: PolicyPageProps) {
  return (
    <section className="py-20 px-5 md:px-10">
      <div className="mx-auto max-w-[1680px]">
        <p className="label text-burgundy mb-2">{title}</p>
        <h1 className="display mt-0 mb-8 text-[clamp(40px,6vw,64px)]">{title}</h1>
        <p className="text-[13px] text-bone/60 leading-relaxed max-w-[60ch]">
          {title} details for [BRAND]. Please contact us for more information.
        </p>
      </div>
    </section>
  );
}