import React, { useState, useEffect } from 'react';
import { ArrowLeft, Maximize2, Minimize2, Volume2, VolumeX, RotateCcw, X, Smartphone } from 'lucide-react';
import { useFullscreen } from '@/lib/fullscreen';

export type GameStageTheme = 'orange' | 'teal' | 'purple' | 'emerald' | 'blue' | 'indigo' | 'rose' | 'amber';

export interface GameStageShellProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: React.ReactNode;
  icon: string | React.ReactNode;
  themeColor?: GameStageTheme;
  soundOn?: boolean;
  onToggleSound?: () => void;
  onReset?: () => void;
  resetTooltip?: string;
  extraControls?: React.ReactNode;
  centerControls?: React.ReactNode;
  contentClassName?: string;
  children: React.ReactNode;
}

const THEME_STYLES: Record<GameStageTheme, { gradient: string; hoverBorder: string; hoverText: string }> = {
  orange: {
    gradient: 'bg-gradient-to-tr from-orange-500 to-pink-500',
    hoverBorder: 'hover:border-orange-200',
    hoverText: 'hover:text-orange-700',
  },
  teal: {
    gradient: 'bg-gradient-to-tr from-teal-500 to-cyan-500',
    hoverBorder: 'hover:border-teal-200',
    hoverText: 'hover:text-teal-700',
  },
  purple: {
    gradient: 'bg-gradient-to-tr from-purple-500 to-indigo-500',
    hoverBorder: 'hover:border-purple-200',
    hoverText: 'hover:text-purple-700',
  },
  emerald: {
    gradient: 'bg-gradient-to-tr from-emerald-500 to-teal-500',
    hoverBorder: 'hover:border-emerald-200',
    hoverText: 'hover:text-emerald-700',
  },
  blue: {
    gradient: 'bg-gradient-to-tr from-blue-500 to-indigo-500',
    hoverBorder: 'hover:border-blue-200',
    hoverText: 'hover:text-blue-700',
  },
  indigo: {
    gradient: 'bg-gradient-to-tr from-indigo-500 to-purple-500',
    hoverBorder: 'hover:border-indigo-200',
    hoverText: 'hover:text-indigo-700',
  },
  rose: {
    gradient: 'bg-gradient-to-tr from-rose-500 to-pink-500',
    hoverBorder: 'hover:border-rose-200',
    hoverText: 'hover:text-rose-700',
  },
  amber: {
    gradient: 'bg-gradient-to-tr from-amber-500 to-yellow-500',
    hoverBorder: 'hover:border-amber-200',
    hoverText: 'hover:text-amber-700',
  },
};

export const GameStageShell: React.FC<GameStageShellProps> = ({
  isOpen,
  onClose,
  title,
  subtitle,
  icon,
  themeColor = 'purple',
  soundOn,
  onToggleSound,
  onReset,
  resetTooltip = 'Mulai Ulang Permainan',
  extraControls,
  centerControls,
  contentClassName = 'flex-1 min-h-0 overflow-hidden flex flex-col',
  children,
}) => {
  const { isFullscreen, toggleFullscreen } = useFullscreen();
  const theme = THEME_STYLES[themeColor] || THEME_STYLES.purple;
  const [isPortraitWarningVisible, setIsPortraitWarningVisible] = useState<boolean>(false);
  const [isDismissed, setIsDismissed] = useState<boolean>(false);

  // Monitor device orientation on mobile/tablet to prompt landscape mode
  useEffect(() => {
    if (!isOpen) return;

    const checkOrientation = () => {
      if (typeof window === 'undefined') return;
      const isPortrait = window.innerHeight > window.innerWidth;
      const isMobileOrTablet =
        window.innerWidth <= 1024 ||
        (typeof navigator !== 'undefined' && navigator.maxTouchPoints > 0);
      setIsPortraitWarningVisible(isPortrait && isMobileOrTablet && !isDismissed);
    };

    checkOrientation();
    window.addEventListener('resize', checkOrientation);
    window.addEventListener('orientationchange', checkOrientation);

    return () => {
      window.removeEventListener('resize', checkOrientation);
      window.removeEventListener('orientationchange', checkOrientation);
    };
  }, [isOpen, isDismissed]);

  // Global Escape key listener to close game
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 w-screen h-screen bg-[#f8fafc] flex flex-col overflow-hidden select-none animate-fadeIn">
      {/* Top Fullscreen Stage Navbar */}
      <header className="px-3 sm:px-6 py-1.5 sm:py-3 short:py-1 border-b border-slate-200 bg-white flex items-center justify-between shrink-0 shadow-2xs">
        {/* Sisi Kiri: Tombol Kembali & Identitas Materi */}
        <div className="flex items-center gap-2 sm:gap-4 min-w-0">
          <button
            onClick={onClose}
            className="px-2.5 py-1.5 sm:px-3.5 sm:py-2 short:py-1 short:px-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-xs sm:text-sm flex items-center gap-1.5 transition active:scale-95 cursor-pointer shadow-2xs shrink-0"
            title="Kembali ke Beranda Materi"
          >
            <ArrowLeft size={16} />
            <span className="hidden sm:inline short:hidden">Kembali ke Beranda</span>
            <span className="hidden short:inline">Kembali</span>
          </button>

          <div className="h-5 sm:h-6 w-px bg-slate-200 hidden sm:block shrink-0"></div>

          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <div
              className={`w-7 h-7 sm:w-10 sm:h-10 short:w-7 short:h-7 rounded-xl sm:rounded-2xl ${theme.gradient} flex items-center justify-center text-white shadow-md font-black text-sm sm:text-xl short:text-sm shrink-0`}
            >
              {icon}
            </div>
            <div className="min-w-0">
              <h3 className="font-extrabold text-xs sm:text-base md:text-lg short:text-xs text-slate-800 truncate leading-snug short:max-w-[130px]">
                {title}
              </h3>
              {subtitle && (
                <div className="text-[10px] sm:text-xs text-slate-500 font-medium truncate leading-tight short:hidden">
                  {subtitle}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sisi Tengah: Kontrol Navigasi (Aktif pada mode mobile landscape) */}
        {centerControls && (
          <div className="flex items-center justify-center shrink-0 mx-1">
            {centerControls}
          </div>
        )}

        {/* Sisi Kanan: Kontrol Khusus Game + Layar Penuh Proyektor + Audio + Tutup */}
        <div className="flex items-center gap-1.5 sm:gap-3 short:gap-1 shrink-0">
          {extraControls}

          {/* Fullscreen Toggle (HTML5 Fullscreen API with Force Landscape) */}
          <button
            onClick={toggleFullscreen}
            className={`px-2.5 py-1.5 sm:px-3 sm:py-2 short:py-1 short:px-2 rounded-xl bg-slate-100 ${theme.hoverText} text-slate-700 font-bold text-xs flex items-center gap-1.5 transition active:scale-95 cursor-pointer border border-slate-200 ${theme.hoverBorder}`}
            title={isFullscreen ? 'Keluar dari Layar Penuh' : 'Mode Layar Penuh (Force Landscape)'}
          >
            {isFullscreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
            <span className="hidden md:inline short:hidden">{isFullscreen ? 'Keluar Penuh' : 'Layar Penuh'}</span>
          </button>

          {/* Audio Sound Toggle */}
          {onToggleSound !== undefined && soundOn !== undefined && (
            <button
              onClick={onToggleSound}
              className={`p-1.5 sm:p-2 short:p-1 text-slate-500 ${theme.hoverText} hover:bg-slate-100 rounded-xl transition cursor-pointer`}
              title={soundOn ? 'Matikan Suara' : 'Nyalakan Suara'}
            >
              {soundOn ? <Volume2 size={16} /> : <VolumeX size={16} />}
            </button>
          )}

          {/* Reset Game Action */}
          {onReset && (
            <button
              onClick={onReset}
              className={`p-1.5 sm:p-2 short:p-1 text-slate-500 ${theme.hoverText} hover:bg-slate-100 rounded-xl transition cursor-pointer`}
              title={resetTooltip}
            >
              <RotateCcw size={16} />
            </button>
          )}

          {/* Close Game Action */}
          <button
            onClick={onClose}
            className="p-1.5 sm:p-2 short:p-1 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition cursor-pointer"
            title="Tutup Game"
          >
            <X size={18} />
          </button>
        </div>
      </header>

      {/* Main Game Stage Arena */}
      <main className={contentClassName}>{children}</main>

      {/* Floating Landscape Orientation Guidance Banner for Mobile/Tablet in Portrait */}
      {isPortraitWarningVisible && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-md bg-slate-950/95 text-white border-2 border-amber-400/80 rounded-2xl p-3 shadow-2xl backdrop-blur-md flex items-center justify-between gap-3 animate-slideUp">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center shrink-0 font-black">
              <Smartphone size={20} className="rotate-90 animate-pulse" />
            </div>
            <div className="min-w-0 text-left">
              <div className="font-black text-xs text-amber-300 uppercase tracking-wider">
                Mode Lanskap Disarankan
              </div>
              <div className="text-[11px] text-slate-300 font-medium leading-tight truncate">
                Putar perangkat ke posisi horizontal atau masuk layar penuh.
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                toggleFullscreen();
                setIsDismissed(true);
              }}
              className="px-2.5 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs cursor-pointer active:scale-95 transition whitespace-nowrap shadow-md"
            >
              Layar Penuh
            </button>
            <button
              type="button"
              onClick={() => setIsDismissed(true)}
              className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
              title="Tutup pemberitahuan"
            >
              <X size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
