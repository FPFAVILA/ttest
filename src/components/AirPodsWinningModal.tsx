import React, { useEffect, useState } from 'react';
import { Crown, Play, Sparkles } from 'lucide-react';

interface AirPodsWinningModalProps {
  isOpen: boolean;
  onClose: () => void;
  userName: string;
}

export const AirPodsWinningModal: React.FC<AirPodsWinningModalProps> = ({ isOpen, onClose, userName }) => {
  const [confetti, setConfetti] = useState(true);

  useEffect(() => {
    if (isOpen) {
      // Vibração especial para prêmio raro
      if ('vibrate' in navigator) {
        navigator.vibrate([300, 100, 300, 100, 300, 100, 500]);
      }

      // Desabilitar confetti após 8 segundos (mais tempo para prêmio raro)
      const confettiTimeout = setTimeout(() => setConfetti(false), 8000);

      return () => clearTimeout(confettiTimeout);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 z-50">
      {/* Confetti Animation - Mais intenso para prêmio raro */}
      {confetti && (
        <div className="fixed inset-0 pointer-events-none z-20">
          {Array.from({ length: 80 }).map((_, i) => (
            <div
              key={i}
              className={`absolute rounded-full animate-bounce ${
                i % 5 === 0 ? 'w-3 h-3 bg-yellow-400' :
                i % 5 === 1 ? 'w-2 h-2 bg-green-400' :
                i % 5 === 2 ? 'w-4 h-4 bg-yellow-300' :
                i % 5 === 3 ? 'w-2 h-2 bg-accent' : 'w-3 h-3 bg-green-300'
              }`}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 3}s`
              }}
            />
          ))}
        </div>
      )}

      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-xs overflow-hidden max-h-[90vh] flex flex-col">
        {/* Header Compacto */}
        <div className="bg-gradient-to-br from-yellow-400 via-yellow-500 to-amber-500 p-3 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/80 to-amber-500/80"></div>

          {/* Badge Ultra Raro */}
          <div className="absolute top-1.5 right-1.5 bg-red-600 text-white px-1.5 py-0.5 rounded-full text-[10px] font-black animate-pulse">
            ⚡ ULTRA RARO
          </div>

          <div className="relative">
            <div className="w-10 h-10 bg-white/30 rounded-full flex items-center justify-center mx-auto mb-1.5 animate-bounce">
              <Crown className="w-6 h-6 text-white drop-shadow-lg" />
            </div>
            <h1 className="text-lg font-black text-white mb-0.5 drop-shadow-lg">🎉 PARABÉNS! 🎉</h1>
            <p className="text-white/95 text-sm font-bold drop-shadow">Prêmio ULTRA RARO!</p>
          </div>
        </div>

        {/* Conteúdo Compacto */}
        <div className="p-3 text-center flex-1 overflow-y-auto">
          {/* Produto Premium Compacto */}
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-3 mb-3 border-2 border-yellow-400/50 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-16 h-16 bg-yellow-400/20 rounded-full blur-xl"></div>

            <div className="relative">
              <div className="mb-2 flex justify-center">
                <img
                  src="/airpods-pro-2-hero-select-202409_FMT_WHH-Photoroom.png"
                  alt="AirPods Pro"
                  className="w-20 h-20 object-contain drop-shadow-2xl"
                />
              </div>
              <h2 className="text-base font-bold text-white mb-0.5">AirPods Pro (2ª Geração)</h2>
              <p className="text-gray-300 text-[10px] mb-2">Cancelamento ativo de ruído + USB-C</p>
              <div className="bg-yellow-400 text-gray-900 px-3 py-1.5 rounded-full text-lg font-black inline-block shadow-lg">
                R$ 1.899,00
              </div>
            </div>
          </div>

          {/* Estatísticas Compactas */}
          <div className="bg-yellow-50 border-2 border-yellow-300 rounded-xl p-2 mb-3">
            <div className="grid grid-cols-3 gap-1.5 text-center">
              <div>
                <div className="text-base font-black text-yellow-600">0.1%</div>
                <div className="text-[10px] text-yellow-800 font-bold">Chance</div>
              </div>
              <div>
                <div className="text-xl">⚡</div>
                <div className="text-[10px] text-yellow-800 font-bold">Ultra Raro</div>
              </div>
              <div>
                <div className="text-base font-black text-yellow-600">R$ 1.9k</div>
                <div className="text-[10px] text-yellow-800 font-bold">Valor</div>
              </div>
            </div>
          </div>

          {/* Crédito Info Compacta */}
          <div className="bg-green-50 border border-green-300 rounded-xl p-2.5 mb-3">
            <div className="flex items-center justify-center gap-1.5 mb-0.5">
              <div className="w-4 h-4 bg-green-600 rounded-full flex items-center justify-center">
                <span className="text-white text-[10px] font-bold">✓</span>
              </div>
              <span className="font-bold text-green-800 text-xs">Saldo Creditado!</span>
            </div>
            <p className="text-green-700 text-[11px]">
              R$ 1.899,00 no seu saldo
            </p>
          </div>

          {/* Dicas Compactas */}
          <div className="space-y-1.5 mb-3">
            <div className="flex items-center justify-center gap-1.5 text-xs text-gray-600">
              <div className="w-1.5 h-1.5 bg-accent rounded-full"></div>
              <span>Continue jogando para ganhar mais</span>
            </div>
            <div className="flex items-center justify-center gap-1.5 text-xs text-gray-600">
              <div className="w-1.5 h-1.5 bg-accent rounded-full"></div>
              <span>iPhone 13 pode ser o próximo!</span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-full bg-gradient-to-r from-yellow-500 via-yellow-400 to-yellow-500 hover:from-yellow-600 hover:via-yellow-500 hover:to-yellow-600 text-white font-bold py-2.5 rounded-xl transition-all duration-300 active:scale-95 shadow-lg"
            style={{ touchAction: 'manipulation' }}
          >
            <div className="flex items-center justify-center gap-2">
              <Play className="w-4 h-4" />
              <span className="text-sm">CONTINUAR JOGANDO</span>
              <Sparkles className="w-4 h-4" />
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};
