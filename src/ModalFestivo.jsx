import React, { useState, useEffect } from 'react';
import videoFestivo from './assets/felices-fiestas.mp4';

export default function ModalFestivo() {
  const [mostrar, setMostrar] = useState(false);

  useEffect(() => {
    // Muestra el saludo una vez por sesión de navegador para no saturar al visitante
    const yaVisto = sessionStorage.getItem('saludo_festivo_visto');
    if (!yaVisto) {
      setMostrar(true);
    }
  }, []);

  const cerrarModal = () => {
    setMostrar(false);
    sessionStorage.setItem('saludo_festivo_visto', 'true');
  };

  if (!mostrar) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      onClick={cerrarModal}
    >
      <div
        className="relative w-full max-w-2xl bg-[#0b0c0e] border-4 border-[#C29B61] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Botón superior para cerrar */}
        <button
          type="button"
          onClick={cerrarModal}
          aria-label="Cerrar saludo"
          className="absolute top-3 right-3 z-20 w-9 h-9 bg-black/75 hover:bg-[#C29B61] text-white hover:text-black border border-[#C29B61] flex items-center justify-center text-sm font-bold transition cursor-pointer"
        >
          ✕
        </button>

        {/* Video en reproducción automática */}
        <video
          src={videoFestivo}
          autoPlay
          muted
          playsInline
          onEnded={cerrarModal}
          className="w-full h-auto block"
        />

        {/* Franja inferior con botón para entrar directo */}
        <div className="bg-[#0b0c0e] px-5 py-3 border-t border-[#C29B61]/40 flex items-center justify-between">
          <span className="text-[10px] tracking-[0.2em] uppercase text-[#C29B61] font-semibold">
            Lugo Lex · Firma Jurídica y Contable
          </span>
          <button
            type="button"
            onClick={cerrarModal}
            className="text-[10px] tracking-[0.15em] uppercase text-neutral-300 hover:text-[#C29B61] font-semibold transition cursor-pointer"
          >
            Continuar al sitio →
          </button>
        </div>
      </div>
    </div>
  );
}