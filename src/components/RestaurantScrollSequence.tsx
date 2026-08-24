import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const FRAME_COUNT = 192;
const FRAME_URL = (index: number) => `/restaurant-sequence/frame-${String(index).padStart(4, '0')}.webp`;

export const RestaurantScrollSequence: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const text1Ref = useRef<HTMLDivElement>(null);
  const text2Ref = useRef<HTMLDivElement>(null);
  const text3Ref = useRef<HTMLDivElement>(null);
  
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const imagesRef = useRef<(HTMLImageElement | null)[]>(new Array(FRAME_COUNT + 1).fill(null));
  const progressRef = useRef({ value: 0 });
  const currentFrameRef = useRef(1);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || !canvasRef.current || !containerRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let renderTask: number;
    let resizeTask: number;

    // Load an image and return a promise
    const loadImage = (index: number): Promise<HTMLImageElement> => {
      return new Promise((resolve, reject) => {
        if (imagesRef.current[index]) {
          resolve(imagesRef.current[index]!);
          return;
        }
        const img = new Image();
        img.src = FRAME_URL(index);
        img.onload = () => {
          imagesRef.current[index] = img;
          resolve(img);
        };
        img.onerror = reject;
      });
    };

    // Load first frame immediately
    loadImage(1).then((img) => {
      resizeCanvas();
      drawFrame(img);
      // Load next batch
      loadBatch(2, 20);
    });

    // Lazy load the rest in batches
    const loadBatch = async (start: number, count: number) => {
      const end = Math.min(start + count - 1, FRAME_COUNT);
      if (start > FRAME_COUNT) return;
      
      const promises = [];
      for (let i = start; i <= end; i++) {
        promises.push(loadImage(i));
      }
      await Promise.allSettled(promises);
      loadBatch(end + 1, count);
    };

    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      
      const width = parent.clientWidth;
      const height = parent.clientHeight;
      
      // Cap device pixel ratio for performance
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      
      ctx.scale(dpr, dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      
      // Redraw current frame
      const currentImage = imagesRef.current[currentFrameRef.current];
      if (currentImage) {
        drawFrame(currentImage);
      }
    };

    const drawFrame = (img: HTMLImageElement) => {
      if (!ctx || !canvas) return;
      
      const canvasWidth = canvas.clientWidth;
      const canvasHeight = canvas.clientHeight;
      const imgWidth = img.width;
      const imgHeight = img.height;
      
      // Cover algorithm
      const scale = Math.max(canvasWidth / imgWidth, canvasHeight / imgHeight);
      const x = (canvasWidth / 2) - (imgWidth / 2) * scale;
      const y = (canvasHeight / 2) - (imgHeight / 2) * scale;
      
      ctx.fillStyle = '#0a0a0a';
      ctx.fillRect(0, 0, canvasWidth, canvasHeight);
      ctx.drawImage(img, x, y, imgWidth * scale, imgHeight * scale);
    };

    const updateFrame = () => {
      // Map progress (0-1) to frame (1-FRAME_COUNT)
      let frameIndex = Math.max(1, Math.min(FRAME_COUNT, Math.round(progressRef.current.value * (FRAME_COUNT - 1)) + 1));
      
      if (frameIndex !== currentFrameRef.current) {
        currentFrameRef.current = frameIndex;
        // Search backwards for the most recently loaded frame if this one isn't ready
        let imageToDraw = null;
        for (let i = frameIndex; i >= 1; i--) {
          if (imagesRef.current[i]) {
            imageToDraw = imagesRef.current[i];
            break;
          }
        }
        
        if (imageToDraw) {
          drawFrame(imageToDraw);
        }
      }
      
      renderTask = requestAnimationFrame(updateFrame);
    };

    // Setup ScrollTrigger for Canvas Sequence
    const st = ScrollTrigger.create({
      trigger: containerRef.current,
      start: 'top top',
      end: '+=400%',
      pin: true,
      scrub: 0.5,
      onUpdate: (self) => {
        progressRef.current.value = self.progress;
      },
    });

    // Setup ScrollTrigger for Text Overlay 1
    if (text1Ref.current) {
      gsap.to(text1Ref.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=75%',
          scrub: 0.5,
        },
        y: -50,
        opacity: 1,
        ease: 'power2.inOut',
      });
      gsap.to(text1Ref.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: '+=75%',
          end: '+=150%',
          scrub: 0.5,
        },
        opacity: 0,
        y: -100,
        ease: 'power2.inOut',
      });
    }

    // Text Overlay 2
    if (text2Ref.current) {
      gsap.fromTo(text2Ref.current, 
        { opacity: 0, y: 50 },
        {
          scrollTrigger: {
            trigger: containerRef.current,
            start: '+=150%',
            end: '+=225%',
            scrub: 0.5,
          },
          opacity: 1,
          y: -50,
          ease: 'power2.inOut',
        }
      );
      gsap.to(text2Ref.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: '+=250%',
          end: '+=325%',
          scrub: 0.5,
        },
        opacity: 0,
        y: -100,
        ease: 'power2.inOut',
      });
    }

    // Text Overlay 3 (Final)
    if (text3Ref.current) {
      gsap.fromTo(text3Ref.current,
        { opacity: 0, y: 50 },
        {
          scrollTrigger: {
            trigger: containerRef.current,
            start: '+=325%',
            end: '+=400%',
            scrub: 0.5,
          },
          opacity: 1,
          y: -20,
          ease: 'power2.out',
        }
      );
    }

    window.addEventListener('resize', () => {
      clearTimeout(resizeTask);
      resizeTask = window.setTimeout(resizeCanvas, 150);
    });
    
    renderTask = requestAnimationFrame(updateFrame);

    return () => {
      cancelAnimationFrame(renderTask);
      clearTimeout(resizeTask);
      window.removeEventListener('resize', resizeCanvas);
      st.kill();
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) {
    return (
      <section className="sequence-fallback" style={{ backgroundImage: `url(${FRAME_URL(FRAME_COUNT)})` }}>
        <div className="sequence-fallback-content">
          <h2>Made to be remembered.</h2>
          <p>Experience the timeless Italian tradition.</p>
          <a href="#menu" className="btn btn-primary" style={{ marginTop: '2rem' }}>Explore Our Menu</a>
        </div>
      </section>
    );
  }

  return (
    <section ref={containerRef} className="sequence-container" aria-label="Italian café experience animation showing pasta preparation">
      <div className="sequence-sticky">
        <canvas ref={canvasRef} className="sequence-canvas" />
        <div className="sequence-overlay"></div>
        
        <div className="sequence-text-container">
          <div ref={text1Ref} className="sequence-text">
            <h2>Crafted in Italy</h2>
            <p>Every ingredient tells a story.</p>
          </div>
          
          <div ref={text2Ref} className="sequence-text">
            <h2>Fresh. Simple. Timeless.</h2>
            <p>True flavor needs no complication.</p>
          </div>
          
          <div ref={text3Ref} className="sequence-text" style={{ pointerEvents: 'auto' }}>
            <h2>Made to be remembered.</h2>
            <a href="#menu" className="btn btn-primary">Explore Our Menu</a>
          </div>
        </div>
      </div>
    </section>
  );
};
