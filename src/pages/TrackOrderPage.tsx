import {useState} from 'react';

export function TrackOrderPage() {
  const [tracking, setTracking] = useState('');

  return (
    <section className="py-20 px-5 md:px-10">
      <div className="mx-auto max-w-[1680px]">
        <p className="label text-burgundy mb-2">Track Order</p>
        <h1 className="display mt-0 mb-8 text-[clamp(40px,6vw,64px)]">Track your order</h1>
        <div className="max-w-[400px]">
          <input
            type="text"
            placeholder="Order number"
            value={tracking}
            onChange={(e) => setTracking(e.target.value)}
            className="w-full h-12 px-4 rounded-full border border-bone/20 bg-transparent text-bone placeholder:text-bone/35 focus:border-burgundy focus:outline-none"
          />
          <p className="mt-4 text-[11px] text-bone/35 text-center">
            Enter your order number to check shipping status.
          </p>
        </div>
      </div>
    </section>
  );
}