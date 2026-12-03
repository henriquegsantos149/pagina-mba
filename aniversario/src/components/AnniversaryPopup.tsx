import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

export default function AnniversaryPopup() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<Element | null>(null);

  useEffect(() => {
    try {
      if (sessionStorage.getItem('mba-ida-anniversary-seen')) return;
    } catch { /* A apresentação funciona mesmo com armazenamento bloqueado. */ }
    const timer = window.setTimeout(() => {
      triggerRef.current = document.activeElement;
      dialogRef.current?.showModal();
    }, 1000);
    return () => window.clearTimeout(timer);
  }, []);

  const close = () => dialogRef.current?.close();
  const remember = () => {
    try { sessionStorage.setItem('mba-ida-anniversary-seen', 'true'); } catch { /* Opcional. */ }
    if (triggerRef.current instanceof HTMLElement) triggerRef.current.focus();
  };

  return (
    <dialog
      ref={dialogRef}
      className="anniversary-popup"
      aria-labelledby="anniversary-popup-title"
      aria-describedby="anniversary-popup-description"
      onClose={remember}
      onClick={(event) => { if (event.target === event.currentTarget) close(); }}
    >
      <div className="anniversary-popup-content">
        <button className="anniversary-popup-close" aria-label="Fechar aviso de aniversário" onClick={close} autoFocus>
          <X size={22} />
        </button>
        <h2 id="anniversary-popup-title">3 anos de MBA.<br />Uma história para celebrar!</h2>
        <p id="anniversary-popup-description">
          O MBA em Inteligência de Dados Ambientais está completando 3 anos!
          Esta ação celebra nossa trajetória de formação de profissionais para a transformação digital no setor ambiental.
        </p>
        <p>Você também pode fazer parte dessa história. Conheça o programa e descubra o que você vai aprender no MBA.</p>
        <button className="bg-brand-gradient anniversary-popup-cta" onClick={() => {
          close();
          document.getElementById('curriculo')?.scrollIntoView({
            behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
          });
        }}>Conhecer a ação de aniversário</button>
      </div>
    </dialog>
  );
}
