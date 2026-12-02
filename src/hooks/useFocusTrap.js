import { useEffect, useRef } from 'react';

const FOCUSABLE = 'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

// Simpan fokus pembuka, kunci Tab di dalam dialog selama active,
// dan kembalikan fokus ke pemicunya saat dialog ditutup.
export default function useFocusTrap(ref, active) {
  const prevRef = useRef(null);

  useEffect(() => {
    if (!active) return undefined;
    prevRef.current = document.activeElement;
    const dialog = ref.current;
    const nodes = () =>
      Array.from(dialog?.querySelectorAll(FOCUSABLE) ?? []).filter(
        (el) => !el.hasAttribute('disabled') && el.offsetParent !== null
      );

    const onKey = (e) => {
      if (e.key !== 'Tab' || !dialog) return;
      const list = nodes();
      if (list.length === 0) {
        e.preventDefault();
        return;
      }
      const first = list[0];
      const last = list[list.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', onKey, true);
    nodes()[0]?.focus();

    return () => {
      window.removeEventListener('keydown', onKey, true);
      prevRef.current?.focus?.();
    };
  }, [ref, active]);
}
