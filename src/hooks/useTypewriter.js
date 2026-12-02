import { useEffect, useState } from 'react';

const reducedMotion = () =>
  typeof window !== 'undefined' && Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);

const firstPhrase = (arr) => arr.find((s) => typeof s === 'string' && s.length > 0) ?? '';

// Typewriter loop: ketik → jeda → hapus → frasa berikutnya.
// phrases: string[] | string. prefers-reduced-motion: frasa pertama tampil utuh, tanpa animasi.
export function useTypewriter(phrases, { typeSpeed = 70, deleteSpeed = 36, pause = 1400 } = {}) {
  const list = Array.isArray(phrases) ? phrases : [phrases];
  const listKey = JSON.stringify(list);
  const [text, setText] = useState(() => (reducedMotion() ? firstPhrase(list) : ''));
  const [prevKey, setPrevKey] = useState(listKey);

  // Reset saat daftar frasa (bahasa) berganti — pola "adjust state during render"
  // yang direkomendasikan React docs, bukan setState di dalam effect.
  if (prevKey !== listKey) {
    setPrevKey(listKey);
    setText(reducedMotion() ? firstPhrase(list) : '');
  }

  useEffect(() => {
    if (reducedMotion()) return undefined; // teks sudah diisi saat render
    const items = JSON.parse(listKey).filter((s) => typeof s === 'string' && s.length > 0);
    if (items.length === 0) return undefined;

    let phrase = 0;
    let char = 0;
    let deleting = false;
    let timer;

    const step = () => {
      const current = items[phrase];
      if (!deleting) {
        char += 1;
        setText(current.slice(0, char));
        if (char === current.length) {
          timer = setTimeout(() => {
            deleting = true;
            step();
          }, pause);
          return;
        }
        timer = setTimeout(step, typeSpeed);
      } else {
        char -= 1;
        setText(current.slice(0, char));
        if (char === 0) {
          deleting = false;
          phrase = (phrase + 1) % items.length;
          timer = setTimeout(step, 350);
          return;
        }
        timer = setTimeout(step, deleteSpeed);
      }
    };

    timer = setTimeout(step, 400);
    return () => clearTimeout(timer);
  }, [listKey, typeSpeed, deleteSpeed, pause]);

  return { text };
}
