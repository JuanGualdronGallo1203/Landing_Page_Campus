import { useEffect, type FC } from 'react';
import { ShieldCheck, X } from 'lucide-react';

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PrivacyModal: FC<PrivacyModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg rounded-2xl border border-white/20 bg-[#1E1F29] p-6 text-left shadow-2xl sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar políticas de privacidad"
          className="absolute top-4 right-4 rounded-lg p-1.5 text-[#B8BBC8] transition-colors hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6C5CE7]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mb-4 flex items-center gap-2.5 text-[#9B8CFF]">
          <ShieldCheck className="h-6 w-6 shrink-0" />
          <h3 id="privacy-modal-title" className="text-lg font-bold text-white sm:text-xl">
            Política de Tratamiento de Datos Personales
          </h3>
        </div>

        <div className="max-h-[60vh] space-y-3 overflow-y-auto pr-1 text-sm leading-relaxed text-[#B8BBC8]">
          <p>
            En cumplimiento de la <strong className="text-white">Ley Estatutaria 1581 de 2012</strong>{' '}
            y el Decreto 1377 de 2013 de la República de Colombia, <strong className="text-white">Campuslands</strong>{' '}
            informa que los datos personales suministrados a través de este formulario (nombre completo, número de WhatsApp,
            correo electrónico y ciudad) serán recolectados, almacenados y tratados de forma segura y confidencial.
          </p>
          <p>
            <strong className="text-white">Finalidad del tratamiento:</strong> contactarte vía WhatsApp, correo
            electrónico o llamada telefónica para brindarte información sobre nuestros programas de formación tecnológica,
            gestionar tu proceso de admisión o coordinar tu participación en el programa de embajadores y referidos.
          </p>
          <p>
            <strong className="text-white">Derechos del titular (ARCO):</strong> como titular de los datos puedes
            conocer, actualizar, rectificar y solicitar la supresión de tu información, así como revocar la autorización
            otorgada en cualquier momento mediante solicitud directa a los canales oficiales de Campuslands.
          </p>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-[#6C5CE7] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#7B6DF6] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
};
