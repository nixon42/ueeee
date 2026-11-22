import React, { useState, useEffect } from 'react';
import { Play, Pause, Sparkles } from 'lucide-react';
import { ConceptInfographicSlide as ConceptSlideData } from '@/types/presentation';
import { PresentationThemeKey } from '@/lib/presentation-themes';
import { sound } from '@/lib/sound';
import { getDeckIllustration } from '@/components/visuals';
import { HydrologyCycleStage } from '../stages/HydrologyCycleStage';
import { PhotosynthesisPlantStage } from '../stages/PhotosynthesisPlantStage';
import { SolarSystemOrbitStage } from '../stages/SolarSystemOrbitStage';
import { EclipseMechanicsStage } from '../stages/EclipseMechanicsStage';
import { AcidBaseReactorStage } from '../stages/AcidBaseReactorStage';
import { AcidNatureCorrosionStage } from '../stages/AcidNatureCorrosionStage';

export interface ConceptInfographicSlideProps {
  slide: ConceptSlideData;
  themeColor?: PresentationThemeKey;
  gameId?: string;
  onNext?: () => void;
}

const PHASE_THEMES: Record<
  string,
  { solid: string; glow: string; text: string; ring: string; badge: string }
> = {
  amber: {
    solid: 'bg-gradient-to-br from-amber-500 to-amber-600 border-amber-400 text-slate-950',
    glow: 'border-amber-400/80 shadow-[0_0_20px_rgba(251,191,36,0.35)]',
    text: 'text-amber-300',
    ring: 'ring-amber-400',
    badge: 'bg-amber-400 text-slate-950',
  },
  blue: {
    solid: 'bg-gradient-to-br from-sky-500 to-blue-600 border-sky-400 text-white',
    glow: 'border-sky-400/80 shadow-[0_0_20px_rgba(56,189,248,0.35)]',
    text: 'text-sky-300',
    ring: 'ring-sky-400',
    badge: 'bg-sky-400 text-slate-950',
  },
  indigo: {
    solid: 'bg-gradient-to-br from-indigo-500 to-blue-700 border-indigo-400 text-white',
    glow: 'border-indigo-400/80 shadow-[0_0_20px_rgba(129,140,248,0.35)]',
    text: 'text-indigo-300',
    ring: 'ring-indigo-400',
    badge: 'bg-indigo-400 text-slate-950',
  },
  emerald: {
    solid: 'bg-gradient-to-br from-emerald-500 to-teal-600 border-emerald-400 text-slate-950',
    glow: 'border-emerald-400/80 shadow-[0_0_20px_rgba(52,211,153,0.35)]',
    text: 'text-emerald-300',
    ring: 'ring-emerald-400',
    badge: 'bg-emerald-400 text-slate-950',
  },
  teal: {
    solid: 'bg-gradient-to-br from-teal-500 to-emerald-600 border-teal-400 text-slate-950',
    glow: 'border-teal-400/80 shadow-[0_0_20px_rgba(45,212,191,0.35)]',
    text: 'text-teal-300',
    ring: 'ring-teal-400',
    badge: 'bg-teal-400 text-slate-950',
  },
};

export const ConceptInfographicSlide: React.FC<ConceptInfographicSlideProps> = ({
  slide,
  themeColor = 'emerald',
  gameId,
}) => {
  const cards = slide.cards ?? [];
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  // Determine specialized interactive simulation stage
  const slideTitleLower = slide.title.toLowerCase();
  const isHydrologySlide =
    slide.id === 'uts-slide-2' ||
    slideTitleLower.includes('hidrologi') ||
    slideTitleLower.includes('siklus air');

  const isPhotosynthesisSlide =
    slide.id === 'uts-slide-3' ||
    slideTitleLower.includes('fotosintesis');

  const isSolarOrbitSlide =
    slide.id === 'tatasurya-slide-2' ||
    slideTitleLower.includes('8 planet') ||
    slideTitleLower.includes('pembagian rumpun');

  const isEclipseSlide =
    slide.id === 'tatasurya-slide-4' ||
    slideTitleLower.includes('gerhana') ||
    slideTitleLower.includes('mekanika orbit');

  const isAcidNatureSlide =
    slide.id === 'lab-slide-2' ||
    slideTitleLower.includes('hakikat') ||
    slideTitleLower.includes('korosif');

  const isChemistryLab =
    gameId === 'point-click-lab' ||
    themeColor === 'teal' ||
    slideTitleLower.includes('asam-basa') ||
    slideTitleLower.includes('reaktor') ||
    slideTitleLower.includes('kimia');

  const FallbackIllustration = gameId ? getDeckIllustration(gameId) : null;

  // Auto-cycle timelapse playback
  useEffect(() => {
    if (!isPlaying || cards.length <= 1) return;
    const interval = setInterval(() => {
      setSelectedIdx((prev) => (prev + 1) % cards.length);
    }, 3200);
    return () => clearInterval(interval);
  }, [isPlaying, cards.length]);

  const activeCard = cards[selectedIdx] ?? cards[0];
  const isPurple = themeColor === 'purple' || gameId === 'ular-tangga-tatasurya';
  const isTeal = themeColor === 'teal' || isChemistryLab;
  const activeTheme =
    PHASE_THEMES[activeCard?.badgeColor ?? (isTeal ? 'teal' : 'amber')] ?? PHASE_THEMES.amber;

  const toggleAutoPlay = () => {
    sound.playClick();
    setIsPlaying((prev) => !prev);
  };

  const getMechanismCallout = (idx: number) => {
    if (isChemistryLab) {
      if (slideTitleLower.includes('hakikat') || slide.id === 'lab-slide-2') {
        switch (idx) {
          case 0:
            return 'Hakikat Asam: Zat melepaskan ion Hidrogen (H⁺) saat dilarutkan dalam air. Semakin banyak ion H⁺ bebas, tingkat keasaman semakin tinggi (pH < 7).';
          case 1:
            return 'Asam Kuat vs Lemah: Asam Kuat (HCl, H₂SO₄) terurai sempurna 100% dan reaktif. Asam Lemah (asam sitrat jeruk & cuka CH₃COOH) terurai sebagian kecil.';
          case 2:
            return 'Bahaya Asam & Korosi: Asam pekat merusak kulit & melarutkan logam. Gas SO₂/NOₓ memicu Hujan Asam (pH < 5.6). Dilarang mencicipi zat kimia di kelas!';
          default:
            return 'Penyelidikan sifat asam berfokus pada pelepasan ion H⁺ dan pengujian indikator lakmus.';
        }
      }
      // Slide 3 or general chemistry
      switch (idx) {
        case 0:
          return 'Skala Derajat pH (0-6): Derajat keasaman berbasis konsentrasi ion H⁺. Nilai pH 0–3 adalah asam kuat korosif, sedangkan pH 4–6 adalah asam lemah.';
        case 1:
          return 'Zat Basa (8-14): Melepaskan ion Hidroksida (OH⁻), terasa licin (saponifikasi minyak kulit), dan mengubah kertas lakmus merah jadi biru.';
        case 2:
          return 'Reaksi Netralisasi (pH 7): H⁺ + OH⁻ ➔ H₂O (Air Murni) + Garam. Obat maag antasida Mg(OH)₂ menetralkan lonjakan asam lambung HCl!';
        default:
          return 'Spektrum pH 0-14 menentukan tingkat keasaman atau kebasaan analit laboratorium.';
      }
    }
    if (isHydrologySlide) {
      switch (idx) {
        case 0:
          return 'Molekul H2O menyerap kalor surya, berubah wujud menjadi uap tak kasat mata dan naik ke atmosfer.';
        case 1:
          return 'Suhu dingin di atmosfer memaksa uap air memadat kembali menjadi kristal cair pembentuk awan tebal.';
        case 2:
          return 'Massa titik air di awan melampaui daya apung udara, jatuh membasahi ekosistem lewat gravitasi.';
        case 3:
          return 'Air hujan meresap memulihkan cadangan air tanah (akuifer) serta mengalir kembali ke laut lepas.';
        default:
          return 'Siklus terus berlanjut tanpa henti menjaga keseimbangan abadi air di planet Bumi.';
      }
    }
    if (isPhotosynthesisSlide) {
      switch (idx) {
        case 0:
          return 'Klorofil di kloroplas menyerap spektrum foton merah-biru, xilem membawa H2O dari akar, dan stomata menghirup CO2.';
        case 1:
          return 'Reaksi Terang (Fotolisis): Foton surya memecah H2O, melepaskan gas O2 murni ke atmosfer dan mengikat energi kimia.';
        case 2:
          return 'Siklus Calvin (Reaksi Gelap): Fiksasi atom karbon menghasilkan molekul Glukosa (C6H12O6) sebagai cadangan makanan dan energi ekosistem.';
        default:
          return 'Aliran energi foton matahari tersimpan sempurna dalam senyawa organik bagi konsumen ekosistem.';
      }
    }
    if (isSolarOrbitSlide) {
      switch (idx) {
        case 0:
          return 'Planet Terestrial (Kebumian): Batuan silikat padat dengan inti besi, jarak orbit 0.39-1.52 AU dari Matahari.';
        case 1:
          return 'Sabuk Asteroid: Jutaan batuan primordial dan logam sisa tata surya pada jarak 2.2-3.2 AU, dipengaruhi gravitasi Jupiter.';
        case 2:
          return 'Planet Jovian (Gas & Es): Raksasa gas hidrogen, helium, dan es metana di luar sabuk asteroid hingga 30 AU dari Matahari.';
        default:
          return 'Matahari mengikat 8 orbit planet dalam harmoni gravitasi semesta.';
      }
    }
    if (isEclipseSlide) {
      switch (idx) {
        case 0:
          return 'Gravitasi Semesta: Massa Matahari (99.8% tata surya) melengkungkan ruang-waktu dan menjaga orbit elips 8 planet stabil.';
        case 1:
          return 'Kerucut Bayangan: Umbra membentuk proyeksi gelap total, sedangkan Penumbra menyebarkan bayangan kabur sebagian.';
        case 2:
          return 'Kesejajaran Syzygy: Bulan menutupi piringan surya secara presisi, memunculkan cincin berlian dan korona putih.';
        default:
          return 'Kesejajaran tiga benda langit menciptakan peristiwa astronomi spektakuler.';
      }
    }
    return activeCard?.description || 'Amati interaksi molekuler dan aliran energi pada simulator interaktif.';
  };

  return (
    <div
      className={`relative w-full h-full flex flex-col overflow-hidden rounded-3xl border-4 ${
        isPurple
          ? 'border-purple-900/40 bg-gradient-to-br from-slate-950 via-indigo-950 to-purple-950 shadow-[0_18px_40px_-12px_rgba(59,7,100,0.55)]'
          : isTeal
          ? 'border-teal-900/40 bg-gradient-to-br from-slate-950 via-teal-950 to-slate-950 shadow-[0_18px_40px_-12px_rgba(13,148,136,0.55)]'
          : 'border-emerald-950/40 bg-gradient-to-br from-emerald-950 via-teal-950 to-slate-950 shadow-[0_18px_40px_-12px_rgba(2,44,34,0.55)]'
      } animate-in fade-in duration-300 select-none`}
    >
      {/* ── COCKPIT HUD TOP BAR ───────────────────────────── */}
      <div className="relative z-20 px-2.5 sm:px-5 pt-2 sm:pt-3.5 pb-1 short:pt-1 short:px-2.5 shrink-0 flex items-center justify-between gap-2.5">
        <div
          className={`inline-block max-w-[75%] sm:max-w-[80%] rounded-xl sm:rounded-2xl ${
            isPurple
              ? 'bg-gradient-to-r from-purple-950/95 via-indigo-900/90 to-slate-950/55 border-l-[6px] border-cyan-400'
              : isTeal
              ? 'bg-gradient-to-r from-teal-950/95 via-cyan-950/90 to-slate-950/55 border-l-[6px] border-teal-400'
              : 'bg-gradient-to-r from-emerald-950/95 via-emerald-900/90 to-emerald-900/55 border-l-[6px] border-amber-400'
          } backdrop-blur-sm pl-2.5 sm:pl-4 pr-3.5 sm:pr-6 py-1 sm:py-2 short:py-0.5 short:pl-2.5 short:pr-3 shadow-xl`}
        >
          <div className="flex items-center gap-2">
            <h2 className="text-sm sm:text-xl md:text-2xl short:text-xs sm:short:text-sm font-black text-white leading-tight tracking-tight drop-shadow truncate">
              {slide.title}
            </h2>
          </div>
          {slide.subtitle && (
            <p
              className={`text-[10px] sm:text-xs font-bold leading-snug mt-0.5 truncate hidden sm:block short:hidden ${
                isPurple ? 'text-cyan-300/95' : isTeal ? 'text-teal-300/95' : 'text-amber-300/95'
              }`}
            >
              {slide.subtitle}
            </p>
          )}
        </div>

        {/* Timelapse auto-play control */}
        <button
          type="button"
          onClick={toggleAutoPlay}
          className={`shrink-0 min-h-[44px] px-3 sm:px-4 py-2 rounded-xl sm:rounded-2xl border-2 font-black text-xs sm:text-sm flex items-center gap-1.5 transition-all duration-150 cursor-pointer shadow-md active:scale-95 ${
            isPlaying
              ? isPurple
                ? 'bg-cyan-400 text-slate-950 border-cyan-300 shadow-[0_0_16px_rgba(6,182,212,0.6)] animate-pulse'
                : isTeal
                ? 'bg-teal-400 text-slate-950 border-teal-300 shadow-[0_0_16px_rgba(45,212,191,0.6)] animate-pulse'
                : 'bg-amber-400 text-slate-950 border-amber-300 shadow-[0_0_16px_rgba(251,191,36,0.6)] animate-pulse'
              : isPurple
              ? 'bg-purple-900/80 hover:bg-purple-800 text-cyan-200 border-cyan-400/50 backdrop-blur-sm'
              : isTeal
              ? 'bg-teal-900/80 hover:bg-teal-800 text-teal-200 border-teal-400/50 backdrop-blur-sm'
              : 'bg-emerald-900/80 hover:bg-emerald-800 text-amber-200 border-amber-400/50 backdrop-blur-sm'
          }`}
        >
          {isPlaying ? (
            <>
              <Pause size={15} className="text-slate-950 fill-slate-950" />
              <span>Jeda</span>
            </>
          ) : (
            <>
              <Play
                size={15}
                className={
                  isPurple
                    ? 'text-cyan-300 fill-cyan-300'
                    : isTeal
                    ? 'text-teal-300 fill-teal-300'
                    : 'text-amber-300 fill-amber-300'
                }
              />
              <span className="hidden sm:inline">
                {isAcidNatureSlide
                  ? 'Putar Hakikat'
                  : isChemistryLab
                  ? 'Putar Titrasi'
                  : isHydrologySlide
                  ? 'Putar Siklus'
                  : isSolarOrbitSlide
                  ? 'Putar Orbit'
                  : isEclipseSlide
                  ? 'Simulasi Gerhana'
                  : 'Putar Simulasi'}
              </span>
              <span className="sm:hidden">Putar</span>
            </>
          )}
        </button>
      </div>

      {/* ── MAIN COCKPIT BODY (LANDSCAPE GAME ARENA) ──────── */}
      <div className="relative z-20 flex-1 min-h-0 flex flex-col md:flex-row gap-2.5 sm:gap-3.5 px-3 sm:px-5 py-2 sm:py-2.5 overflow-hidden">
        {/* ── LEFT: INTERACTIVE WORLD STAGE VIEWPORT ───────── */}
        <div
          className={`flex-1 min-h-0 relative rounded-2xl overflow-hidden border-2 ${
            isPurple
              ? 'border-purple-400/40'
              : isTeal
              ? 'border-teal-400/40'
              : 'border-emerald-400/40'
          } bg-slate-950/70 shadow-inner flex items-center justify-center`}
        >
          {isHydrologySlide ? (
            <HydrologyCycleStage
              activePhase={selectedIdx}
              onSelectPhase={(idx) => {
                setIsPlaying(false);
                setSelectedIdx(idx);
              }}
            />
          ) : isPhotosynthesisSlide ? (
            <PhotosynthesisPlantStage
              activePhase={selectedIdx}
              onSelectPhase={(idx) => {
                setIsPlaying(false);
                setSelectedIdx(idx);
              }}
            />
          ) : isSolarOrbitSlide ? (
            <SolarSystemOrbitStage
              activePhase={selectedIdx}
              isPlaying={isPlaying}
              onSelectPhase={(idx) => {
                setIsPlaying(false);
                setSelectedIdx(idx);
              }}
            />
          ) : isEclipseSlide ? (
            <EclipseMechanicsStage
              activePhase={selectedIdx}
              isPlaying={isPlaying}
              onSelectPhase={(idx) => {
                setIsPlaying(false);
                setSelectedIdx(idx);
              }}
            />
          ) : isAcidNatureSlide ? (
            /* Molecular Dissociation & Corrosion Apparatus for Slide 2 */
            <AcidNatureCorrosionStage
              activePhase={selectedIdx}
              isPlaying={isPlaying}
              slideId={slide.id}
              onSelectPhase={(idx) => {
                setIsPlaying(false);
                setSelectedIdx(idx);
              }}
            />
          ) : isChemistryLab ? (
            /* Interactive Universal pH 0-14 Reactor Console for Dr. Maya */
            <AcidBaseReactorStage
              activePhase={selectedIdx}
              isPlaying={isPlaying}
              slideId={slide.id}
              onSelectPhase={(idx) => {
                setIsPlaying(false);
                setSelectedIdx(idx);
              }}
            />
          ) : FallbackIllustration ? (
            <div className="w-full h-full p-2 flex items-center justify-center">
              <FallbackIllustration className="w-full h-full object-contain" />
            </div>
          ) : (
            <div className="w-full h-full flex items-center justify-center text-emerald-200 text-sm font-bold">
              Simulator Interaktif
            </div>
          )}
        </div>

        {/* ── RIGHT: TCG CARD & ARCADEDOCK CONSOLE ─────────── */}
        <div className="w-full md:w-[340px] lg:w-[400px] shrink-0 min-h-0 flex flex-col gap-1.5 sm:gap-2 justify-between overflow-hidden">
          {/* Active Phase TCG Card */}
          {activeCard && (
            <div
              className={`flex-1 min-h-0 rounded-xl sm:rounded-3xl ${
                isPurple
                  ? 'bg-gradient-to-br from-purple-950/95 via-indigo-950/95 to-slate-950/95'
                  : isTeal
                  ? 'bg-gradient-to-br from-teal-950/95 via-cyan-950/95 to-slate-950/95'
                  : 'bg-gradient-to-br from-emerald-900/95 via-emerald-950/95 to-slate-950/95'
              } border-2 ${activeTheme.glow} p-2.5 sm:p-4 short:p-2 flex flex-col justify-between overflow-hidden backdrop-blur-md transition-all duration-200`}
            >
              <div>
                {/* Header: Phase badge & Progress dots */}
                <div
                  className={`flex items-center justify-between gap-2 pb-1 sm:pb-2 border-b ${
                    isTeal ? 'border-teal-800/40' : 'border-emerald-800/40'
                  }`}
                >
                  <span
                    className={`px-2 py-0.5 rounded-md font-black text-[9.5px] sm:text-[11px] short:text-[9px] uppercase tracking-wider ${activeTheme.badge}`}
                  >
                    {activeCard.levelBadge || `Tahap ${selectedIdx + 1}`}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {cards.map((_, i) => (
                      <span
                        key={`dot-${i}`}
                        className={`w-2 h-2 short:w-1.5 short:h-1.5 rounded-full transition-all duration-200 ${
                          selectedIdx === i
                            ? 'bg-amber-400 w-4 short:w-3 ring-2 ring-amber-300/80'
                            : 'bg-slate-950/90 border border-slate-600/50'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Title & Emoji */}
                <div className="flex items-center gap-2 mt-1.5 sm:mt-2.5 short:mt-1">
                  <span className="text-2xl sm:text-4xl short:text-xl filter drop-shadow select-none shrink-0">
                    {activeCard.iconEmoji || (isTeal ? '⚗️' : '💧')}
                  </span>
                  <h3 className="text-sm sm:text-lg short:text-xs font-black text-white leading-tight">
                    {activeCard.title}
                  </h3>
                </div>

                {/* Narrative Description */}
                <p className="text-[11px] sm:text-[13.5px] short:text-[10px] font-medium leading-snug text-slate-100 mt-1 sm:mt-2 tracking-tight line-clamp-3 sm:line-clamp-none">
                  {activeCard.description}
                </p>
              </div>

              {/* Scientific Mechanism Callout Inset */}
              <div
                className={`mt-1.5 sm:mt-2 rounded-lg sm:rounded-xl border p-1.5 sm:p-2.5 short:p-1 flex items-start gap-1.5 ${
                  isTeal
                    ? 'bg-teal-400/10 border-teal-300/40 text-teal-100'
                    : 'bg-amber-400/10 border-amber-300/40 text-amber-100'
                }`}
              >
                <Sparkles
                  size={14}
                  className={`shrink-0 mt-0.5 ${isTeal ? 'text-teal-300' : 'text-amber-300'}`}
                />
                <p className="text-[9.5px] sm:text-[11.5px] short:text-[9px] font-semibold leading-tight">
                  {getMechanismCallout(selectedIdx)}
                </p>
              </div>
            </div>
          )}

          {/* Chunky Arcade Selector Dock */}
          <div className="shrink-0 grid grid-cols-2 sm:grid-cols-4 md:grid-cols-2 gap-1 sm:gap-2">
            {cards.map((card, idx) => {
              const isSelected = selectedIdx === idx;
              const theme =
                PHASE_THEMES[card.badgeColor ?? (isTeal ? 'teal' : 'amber')] ?? PHASE_THEMES.amber;
              return (
                <button
                  key={card.id || `card-${idx}`}
                  type="button"
                  onClick={() => {
                    sound.playClick();
                    setIsPlaying(false);
                    setSelectedIdx(idx);
                  }}
                  className={`min-h-[40px] sm:min-h-[52px] short:min-h-[35px] px-2 py-1 short:py-0.5 rounded-lg sm:rounded-2xl text-xs sm:text-[13px] short:text-[11px] font-black transition-all duration-150 cursor-pointer border-2 flex items-center gap-1.5 sm:gap-2 active:scale-95 shadow-md ${
                    isSelected
                      ? `${theme.solid} shadow-[0_4px_0_rgba(0,0,0,0.4)] ring-2 ${theme.ring} -translate-y-0.5`
                      : isTeal
                      ? 'bg-teal-950/70 hover:bg-teal-900/80 text-teal-100 border-teal-800/60 shadow-[0_3px_0_rgba(0,0,0,0.3)]'
                      : 'bg-emerald-950/70 hover:bg-emerald-900/80 text-emerald-100 border-emerald-800/60 shadow-[0_3px_0_rgba(0,0,0,0.3)]'
                  }`}
                >
                  <span className="text-base sm:text-xl short:text-base select-none shrink-0">
                    {card.iconEmoji || (isTeal ? '⚗️' : '💧')}
                  </span>
                  <div className="min-w-0 text-left leading-tight">
                    <div className="text-[8.5px] sm:text-[9px] short:text-[8px] uppercase tracking-wider opacity-80">
                      {card.levelBadge || `Tahap ${idx + 1}`}
                    </div>
                    <div className="truncate font-black">{card.title.split('&')[0].trim()}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
