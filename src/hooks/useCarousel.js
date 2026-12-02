import { useCallback, useEffect, useRef, useState } from 'react';

// State slider bersama (Projects & Certifications): index dengan clamp wrap,
// autoplay, dan swipe sentuh. Keyboard/lightbox/mode modal tetap di komponen.
export default function useCarousel({ length, visible, paused = false, disabled = false, interval = 5000 }) {
  const [index, setIndex] = useState(0);
  const touchX = useRef(null);

  const maxIndex = Math.max(0, length - visible);
  // Clamp otomatis tanpa setState di effect (aman untuk lint + resize)
  const safeIndex = Math.min(index, maxIndex);

  const goTo = useCallback((i) => {
    setIndex(() => {
      if (i < 0) return maxIndex;
      if (i > maxIndex) return 0;
      return i;
    });
  }, [maxIndex]);

  const next = useCallback(() => goTo(safeIndex + 1), [goTo, safeIndex]);
  const prev = useCallback(() => goTo(safeIndex - 1), [goTo, safeIndex]);
  const reset = useCallback(() => setIndex(0), []);

  useEffect(() => {
    if (paused || disabled || length <= visible) return undefined;
    const id = setInterval(() => {
      setIndex((i) => (i >= maxIndex ? 0 : i + 1));
    }, interval);
    return () => clearInterval(id);
  }, [paused, disabled, length, visible, maxIndex, interval]);

  const onTouchStart = (e) => { touchX.current = e.touches[0].clientX; };
  const onTouchEnd = (e) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 40) {
      if (dx < 0) next();
      else prev();
    }
    touchX.current = null;
  };

  return { safeIndex, maxIndex, goTo, next, prev, reset, onTouchStart, onTouchEnd };
}
