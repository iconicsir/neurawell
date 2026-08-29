import React, { useRef, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import './PersistentVideoHero.css';

/**
 * PersistentVideoHero
 *
 * Renders a single <video> element as a fixed, full-screen layer
 * that exists OUTSIDE the route tree. This guarantees the video
 * never unmounts, never restarts, and plays continuously across
 * all page navigations.
 *
 * Route-specific overlay opacity is applied via CSS classes so that
 * dark-hero pages (Home, About) get the full brand toning, while
 * lighter pages (Product) get a reduced overlay.
 */

/** Map each pathname to an overlay density class */
const ROUTE_OVERLAY_MAP = {
  '/':         'persistent-video-hero__overlay--dark',     // opacity: 0.82
  '/about':    'persistent-video-hero__overlay--dark',     // opacity: 0.75
  '/product':  'persistent-video-hero__overlay--medium',   // opacity: 0.65
  '/business': 'persistent-video-hero__overlay--heavy',    // opacity: 0.88
  '/rewards':  'persistent-video-hero__overlay--medium',   // opacity: 0.70
  '/contact':  'persistent-video-hero__overlay--dark',     // opacity: 0.75
};

const DEFAULT_OVERLAY_CLASS = 'persistent-video-hero__overlay--dark';

export default function PersistentVideoHero() {
  const videoRef = useRef(null);
  const { pathname } = useLocation();

  /* Ensure playback resumes if the browser ever paused it
     (e.g. tab switch, visibility change). */
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleVisibilityChange = () => {
      if (!document.hidden && video.paused) {
        video.play().catch(() => {
          // Autoplay was blocked — silently fail; video shows poster.
        });
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  const overlayClass = ROUTE_OVERLAY_MAP[pathname] ?? DEFAULT_OVERLAY_CLASS;

  return (
    <div className="persistent-video-hero" aria-hidden="true">
      <video
        ref={videoRef}
        className="persistent-video-hero__video"
        src="/showcase.webm"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        /* poster="/showcase-poster.jpg" — add a poster frame if available */
      />
      <div className={`persistent-video-hero__overlay ${overlayClass}`} />
    </div>
  );
}
