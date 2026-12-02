import { useEffect, useState } from 'react';

// breakpoints: [[minWidth, count], ...] diurutkan menurun, diakhiri [0, count]
// sebagai fallback (mis. [[1024, 3], [640, 2], [0, 1]] -> 3/2/1).
export default function useVisibleCount(breakpoints) {
  const fallback = breakpoints[breakpoints.length - 1][1];
  const [count, setCount] = useState(fallback);

  useEffect(() => {
    const update = () => {
      const hit = breakpoints.find(([w]) => window.innerWidth >= w);
      setCount(hit ? hit[1] : fallback);
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [breakpoints, fallback]);

  return count;
}
