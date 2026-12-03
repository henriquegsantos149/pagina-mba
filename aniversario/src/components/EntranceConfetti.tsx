import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';

const colors = ['#9356F2', '#00CDBB', '#43A9F0', '#F64DC5', '#8ED85A', '#FFDC22', '#FF8A25', '#F43D58'];

export default function EntranceConfetti() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (preference.matches) return;
    const start = window.setTimeout(() => setVisible(true), 100);
    const finish = window.setTimeout(() => setVisible(false), 4200);
    const stop = () => { if (preference.matches) setVisible(false); };
    preference.addEventListener('change', stop);
    return () => {
      window.clearTimeout(start);
      window.clearTimeout(finish);
      preference.removeEventListener('change', stop);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className="entrance-confetti" aria-hidden="true">
      {Array.from({ length: 220 }, (_, index) => (
        <i key={index} style={{
          left: index % 2 === 0 ? '0' : '100%',
          '--travel': `${(index % 2 === 0 ? 1 : -1) * (4 + (index * 37) % 94)}vw`,
          '--height': `${40 + (index * 23) % 76}dvh`,
          '--drift': `${(index * 11) % 18 - 9}vw`,
          backgroundColor: colors[index % colors.length],
          animationDelay: `${(index % 16) * 0.025}s`,
          animationDuration: `${1.8 + (index % 9) * 0.15}s`,
          borderRadius: index % 3 === 0 ? '50%' : '1px',
        } as CSSProperties} />
      ))}
    </div>
  );
}
