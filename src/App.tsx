import {useCallback, useEffect, useState} from 'react';
import {startScroll} from './lib/scroll';
import {useReducedMotion} from './hooks/useReducedMotion';
import {Nav} from './components/Nav';
import {Stage} from './components/Stage';
import {Closing} from './components/Closing';
import PushpinTearFooter from './components/Footer';
import {BagDrawer} from './components/BagDrawer';
import {Preloader} from './components/Preloader';
import {brand, footer} from './content';

export default function App() {
  const reduced = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const onProgress = useCallback((p: number) => setProgress((cur) => Math.max(cur, p)), []);

  useEffect(() => startScroll(reduced), [reduced]);

  return (
    <div id="top">
      <Preloader progress={progress} />
      <Nav />
      <main>
        <Stage onProgress={onProgress} reducedMotion={reduced} />
        <Closing />
      </main>
      <div id="contact">
        <PushpinTearFooter
          brand={`${brand.name.toLowerCase()}.`}
          name={brand.name}
          logo={<span className="display text-[clamp(44px,7vw,92px)] tracking-[0.12em]">{brand.name}</span>}
          logoHref="#top"
          socials={[]}
          email={footer.email}
          newsletter={null}
          status={{label: 'Hand-finished in our atelier'}}
          mark="The Atelier Collection"
          timeZone="Asia/Kolkata"
          timeLabel="IST"
          columns={[
            {
              title: 'The collection',
              links: [
                {label: 'Atelier Tote', href: '#collection'},
                {label: 'Town Satchel', href: '#collection'},
                {label: 'Field Backpack', href: '#collection'},
              ],
              cta: {label: 'Shop the pieces', href: '#collection'},
            },
            {
              title: 'The house',
              links: [
                {label: 'Our atelier', href: '#atelier'},
                {label: 'Leather care', href: '#atelier'},
                {label: 'Private viewing', href: `mailto:${footer.email}`},
              ],
              cta: {label: 'Write to us', href: `mailto:${footer.email}`},
            },
          ]}
          chat={{label: 'Speak with the atelier', href: `mailto:${footer.email}`}}
          sideLinks={[
            {icon: 'mail', label: 'concierge', href: `mailto:${footer.email}`},
            {icon: 'shield', label: 'care & repairs', href: '#atelier'},
          ]}
          copyright="© 2026 CHHAVI Atelier"
          credit="Considered leather goods, made to be carried"
          handle={{label: '@chhavi.atelier', href: '#top'}}
          sheet="#3a2016"
          paper="#eee5d8"
          sheetInk="#f4eadc"
          paperInk="#21140e"
        />
      </div>
      <BagDrawer />
      <div className="grain" aria-hidden />
    </div>
  );
}
