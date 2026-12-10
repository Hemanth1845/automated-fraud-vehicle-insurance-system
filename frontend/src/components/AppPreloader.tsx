import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';
import { BadgeCheck, CarFront, ScanLine, ShieldCheck, Sparkles, Star } from 'lucide-react';

export default function AppPreloader({ children }: { children: React.ReactNode }) {
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const leave = window.setTimeout(() => setLeaving(true), reducedMotion ? 450 : 3250);
    const complete = window.setTimeout(() => setVisible(false), reducedMotion ? 500 : 3850);
    return () => {
      window.clearTimeout(leave);
      window.clearTimeout(complete);
    };
  }, []);

  if (visible) {
    return (
      <div
        className={`app-preloader${leaving ? ' app-preloader-leaving' : ''}`}
        role="status"
        aria-label="Preparing your secure insurance claims portal"
      >
        <div className="preloader-colorwash" />
        <div className="preloader-colorwash preloader-colorwash-two" />
        <div className="preloader-grid" />
        <div className="preloader-confetti" aria-hidden="true">
          {Array.from({ length: 22 }, (_, index) => (
            <span
              className="confetti-piece"
              key={index}
              style={{
                left: `${(index * 37) % 100}%`,
                animationDelay: `${-((index * 7) % 31) / 10}s`,
                '--confetti-hue': `${(index * 47) % 360}deg`,
              } as CSSProperties}
            />
          ))}
        </div>
        <div className="firework-burst firework-burst-left" aria-hidden="true" />
        <div className="firework-burst firework-burst-right" aria-hidden="true" />
        <div className="firework-burst firework-burst-top" aria-hidden="true" />
        <div className="preloader-scene" aria-hidden="true">
          <div className="scene-aura" />
          <div className="scene-orbit scene-orbit-rainbow" />
          <div className="scene-orbit scene-orbit-gold" />
          <div className="scene-podium">
            <div className="podium-top">
              <div className="podium-emblem">
                <div className="emblem-face">
                  <ShieldCheck className="emblem-shield" size={53} strokeWidth={1.5} />
                  <span className="emblem-spark"><Sparkles size={17} /></span>
                </div>
              </div>
            </div>
            <div className="podium-side" />
          </div>
          <div className="claim-chip claim-chip-one">
            <CarFront size={20} />
            <span>VEHICLE</span>
          </div>
          <div className="claim-chip claim-chip-two">
            <BadgeCheck size={19} />
            <span>PROTECTED</span>
          </div>
          <div className="scene-star scene-star-one"><Star size={15} fill="currentColor" /></div>
          <div className="scene-star scene-star-two"><Sparkles size={18} /></div>
          <div className="scene-star scene-star-three"><Star size={11} fill="currentColor" /></div>
          <div className="scene-floor" />
          <div className="scene-light-ray" />
          <div className="scene-label">
            <span>VERICLAIM</span>
            <span className="scene-label-dot" />
            <span>EST. FOR YOUR PEACE OF MIND</span>
          </div>
        </div>
        <div className="preloader-content">
          <div className="preloader-brandline">
            <span className="brandline-rule" />
            <span>WELCOME TO YOUR PROTECTION</span>
            <span className="brandline-rule" />
          </div>
          <h1><span className="title-veri">Veri</span>Claim <span className="title-insurance">Insurance Agency</span></h1>
          <p className="preloader-subtitle">Every journey deserves a little more peace of mind.</p>
          <div className="preloader-status">
            <span className="status-pulse" />
            <span>Opening your secure claims experience</span>
            <ScanLine size={15} />
          </div>
          <div className="preloader-track" aria-hidden="true">
            <div className="preloader-progress" />
          </div>
          <div className="preloader-footnote">
            <span>TRUSTED CLAIMS</span>
            <span className="footnote-divider" />
            <span>SECURE BY DESIGN</span>
            <span className="footnote-divider" />
            <span>HUMAN VERIFIED</span>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
