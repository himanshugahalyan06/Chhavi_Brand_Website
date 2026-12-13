import {useEffect, useRef} from 'react';
import {clamp, pinProgress, range} from '../lib/math';
import {onFrame} from '../lib/scroll';
import {CARDS, HERO_OUT, OUTRO_IN, REMAP, cardAmount, holdAmount} from '../lib/timeline';
import {products} from '../content';
import {FRAME_TIMES, OPENING_FRAME} from '../lib/frames';
import {HeroCopy} from './HeroCopy';
import {ProductCard} from './ProductCard';
import {Outro} from './Outro';
import {ChapterRail} from './ChapterRail';

type Props = {onProgress: (loaded: number) => void; reducedMotion: boolean};

export function Stage({onProgress, reducedMotion}: Props) {
  const root = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const outroRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const section = root.current!;
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d', {alpha: false})!;
    const sources = [OPENING_FRAME, ...products.map((product) => product.image)];
    const images: (HTMLImageElement | undefined)[] = new Array(sources.length);
    let loaded = 0;
    let cancelled = false;
    let dirty = true;

    sources.forEach((source, index) => {
      const image = new Image();
      image.decoding = 'async';
      image.onload = () => {
        if (cancelled || images[index]) return;
        images[index] = image;
        loaded += 1;
        onProgress(loaded / sources.length);
        dirty = true;
      };
      image.onerror = () => {
        if (cancelled) return;
        console.error(`Failed to load ${source}`);
        loaded += 1;
        onProgress(loaded / sources.length);
      };
      image.src = source;
    });

    const mobile = () => window.innerWidth < 768;

    let W = 0;
    let H = 0;
    let dpr = 1;
    const resize = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingQuality = 'high';
      dirty = true;
    };
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const imageFor = (index: number) => images[index] ?? images.find(Boolean);

    const draw = (image: HTMLImageElement, rx: number, ry: number, rw: number, rh: number, zoom: number, opacity = 1) => {
      const scale = Math.max(rw / image.naturalWidth, rh / image.naturalHeight) * zoom;
      const width = image.naturalWidth * scale;
      const height = image.naturalHeight * scale;
      const x = rx + (rw - width) / 2;
      const y = ry + (rh - height) / 2;
      ctx.globalAlpha = opacity;
      ctx.drawImage(image, x, y, width, height);
      ctx.globalAlpha = 1;
    };

    let playhead = 0;
    let last = performance.now();
    let lastKey = '';
    const cardE = [0, 0, 0];
    const heroEls = () => Array.from(heroRef.current?.querySelectorAll<HTMLElement>('[data-out]') ?? []);
    let heroNodes = heroEls();
    let heroK = -1;
    let outroK = -1;
    let railState = '';

    const styleCard = (el: HTMLElement, e: number, side: 'left' | 'right', isMobile: boolean) => {
      const off = (1 - e) * 100;
      el.style.transform = isMobile
        ? `translate3d(0, ${off}%, 0)`
        : `translate3d(${side === 'left' ? -off : off}%, 0, 0)`;
      el.style.visibility = e < 0.002 ? 'hidden' : 'visible';
      el.style.pointerEvents = e > 0.6 ? 'auto' : 'none';
      el.querySelectorAll<HTMLElement>('[data-k]').forEach((node, i) => {
        const t = clamp((e - 0.3 - i * 0.06) / 0.45);
        node.style.opacity = String(t);
        node.style.transform = `translate3d(0, ${(1 - t) * 22}px, 0)`;
      });
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const {p: u, rect} = pinProgress(section);
      const onScreen = rect.bottom > 0 && rect.top < window.innerHeight;
      const isMobile = mobile();

      const target = REMAP.at(u);
      const diff = target - playhead;
      if (reducedMotion) {
        playhead = target;
      } else {
        const step = Math.max(1.25, Math.abs(diff) * 3.2) * dt;
        playhead = Math.abs(diff) <= step ? target : playhead + Math.sign(diff) * step;
      }

      let active = -1;
      let activeE = 0;
      CARDS.forEach((window, index) => {
        const e = cardAmount(u, window);
        if (e !== cardE[index]) {
          cardE[index] = e;
          const element = cardRefs.current[index];
          if (element) styleCard(element, e, window.side, isMobile);
          dirty = true;
        }
        if (e > activeE) {
          activeE = e;
          active = index;
        }
      });

      const hk = range(u, HERO_OUT[0], HERO_OUT[1]);
      if (hk !== heroK) {
        heroK = hk;
        if (!heroNodes.length) heroNodes = heroEls();
        const stagger = 0.4 / Math.max(1, heroNodes.length - 1);
        heroNodes.forEach((node, index) => {
          const k = clamp((hk - index * stagger) / 0.6);
          node.style.opacity = String(1 - k);
          node.style.filter = k > 0.001 ? `blur(${(k * 14).toFixed(2)}px)` : 'none';
          node.style.transform = `translate3d(0, ${(-k * 26).toFixed(1)}px, 0)`;
        });
        if (heroRef.current) heroRef.current.style.visibility = hk >= 1 ? 'hidden' : 'visible';
      }

      const ok = range(u, OUTRO_IN[0], OUTRO_IN[1]);
      if (ok !== outroK && outroRef.current) {
        outroK = ok;
        outroRef.current.style.visibility = ok <= 0 ? 'hidden' : 'visible';
        outroRef.current.querySelectorAll<HTMLElement>('[data-line]').forEach((node, index) => {
          const t = clamp((ok - index * 0.18) / 0.7);
          const e = 1 - Math.pow(1 - t, 3);
          node.style.transform = `translate3d(0, ${(1 - e) * 110}%, 0)`;
        });
        dirty = true;
      }

      const chapter = u < 0.12 || u > 0.9 ? -1 : u < 0.39 ? 0 : u < 0.63 ? 1 : 2;
      const fill = range(u, 0.12, 0.88);
      const state = `${chapter}|${fill.toFixed(3)}`;
      if (state !== railState && railRef.current) {
        railState = state;
        const rail = railRef.current;
        rail.style.opacity = chapter < 0 ? '0' : '1';
        rail.style.setProperty('--fill', fill.toFixed(4));
        rail.querySelectorAll<HTMLElement>('[data-ch]').forEach((node, index) => node.toggleAttribute('data-on', index === chapter));
      }

      if (!onScreen || !W) return;

      const key = `${playhead.toFixed(3)}|${active}|${activeE.toFixed(4)}|${ok.toFixed(3)}|${u.toFixed(4)}`;
      if (!dirty && key === lastKey) return;
      lastKey = key;
      dirty = false;

      let rx = 0;
      let ry = 0;
      let rw = W;
      let rh = H;
      if (active >= 0) {
        const card = cardRefs.current[active];
        if (isMobile) {
          rh = H - (card?.offsetHeight ?? H * 0.66) * activeE;
        } else {
          const cardWidth = (card?.offsetWidth ?? W * 0.42) * activeE;
          rw = W - cardWidth;
          if (CARDS[active].side === 'left') rx = cardWidth;
        }
      }

      ctx.fillStyle = '#080706';
      ctx.fillRect(0, 0, W, H);
      const glow = ctx.createRadialGradient(rx + rw * 0.5, ry + rh * 0.48, 0, rx + rw * 0.5, ry + rh * 0.48, Math.max(rw, rh) * 0.72);
      glow.addColorStop(0, 'rgba(125, 72, 39, 0.3)');
      glow.addColorStop(1, 'rgba(8, 7, 6, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(rx, ry, rw, rh);

      const hold = active >= 0 ? holdAmount(u, CARDS[active]) : 0;
      const travelZoom = playhead < 5 ? 1 + (playhead / 5) * 0.18 : 1.18 - ((playhead - 5) / 15) * 0.12;
      const zoom = travelZoom + 0.04 * activeE + 0.03 * hold * activeE;
      const fade = 0.6;
      let from = 0;
      let to = 0;
      let mix = 0;
      for (let index = 1; index < FRAME_TIMES.length; index += 1) {
        const boundary = FRAME_TIMES[index];
        if (playhead < boundary - fade) break;
        if (playhead <= boundary + fade) {
          from = index - 1;
          to = index;
          mix = clamp((playhead - (boundary - fade)) / (2 * fade));
          break;
        }
        from = index;
        to = index;
      }
      const fromImage = imageFor(from);
      if (fromImage) draw(fromImage, rx, ry, rw, rh, zoom, from === to ? 1 : 1 - mix);
      if (from !== to) {
        const toImage = imageFor(to);
        if (toImage) draw(toImage, rx, ry, rw, rh, zoom, mix);
      }

      if (ok > 0) {
        ctx.fillStyle = `rgba(8, 7, 6, ${(ok * 0.48).toFixed(3)})`;
        ctx.fillRect(0, 0, W, H);
      }
    };

    const off = onFrame(tick);
    const onResize = () => {
      cardE.fill(-1);
      dirty = true;
    };
    window.addEventListener('resize', onResize);
    return () => {
      off();
      cancelled = true;
      ro.disconnect();
      window.removeEventListener('resize', onResize);
    };
  }, [onProgress, reducedMotion]);

  return (
    <section ref={root} id="film" aria-label="The Atelier Collection" className="relative h-[1500svh] max-md:h-[1300svh]">
      <div className="sticky top-0 h-svh overflow-hidden bg-ink">
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_45%,transparent_55%,rgb(8_7_6/0.55))]"
        />
        <HeroCopy ref={heroRef} />
        <Outro ref={outroRef} />
        {products.map((product, index) => (
          <ProductCard
            key={product.id}
            ref={(element) => {
              cardRefs.current[index] = element;
            }}
            product={product}
            side={CARDS[index].side}
          />
        ))}
        <ChapterRail ref={railRef} />
      </div>
    </section>
  );
}
