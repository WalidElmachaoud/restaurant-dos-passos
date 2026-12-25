import { CSSProperties, useId } from 'react';

interface SeaWavesBandProps {
  variant?: 'hero' | 'port';
}

type FishTone = 'deep' | 'mid' | 'bright' | 'silver';

const FISH_COLORS: Record<
  FishTone,
  { body: string; belly: string; fin: string; eye: string }
> = {
  deep: {
    body: '#0C4A6E',
    belly: '#0EA5E9',
    fin: '#075985',
    eye: '#E0F2FE',
  },
  mid: {
    body: '#0369A1',
    belly: '#38BDF8',
    fin: '#0C4A6E',
    eye: '#F0F9FF',
  },
  bright: {
    body: '#0284C7',
    belly: '#7DD3FC',
    fin: '#0369A1',
    eye: '#FFFFFF',
  },
  silver: {
    body: '#0F4C75',
    belly: '#BAE6FD',
    fin: '#0C4A6E',
    eye: '#FFFFFF',
  },
};

function FishSilhouette({
  className = '',
  size = 40,
  fastTail = false,
  tone = 'mid',
}: {
  className?: string;
  size?: number;
  fastTail?: boolean;
  tone?: FishTone;
}) {
  const height = Math.round(size * 0.5);
  const palette = FISH_COLORS[tone];

  return (
    <svg
      width={size}
      height={height}
      viewBox="0 0 76 38"
      aria-hidden="true"
      className={className}
    >
      {/* Articulated forked tail fin */}
      <g className={fastTail ? 'animate-tail-wag-fast' : 'animate-tail-wag'}>
        <path
          d="M21 19L4 7.5L11 19L4 30.5L21 19Z"
          fill={palette.fin}
          fillOpacity="0.92"
        />
      </g>

      {/* Dorsal spine fin */}
      <path
        d="M32 10.5C37 3.5 46 3.5 52 10.5L32 10.5Z"
        fill={palette.fin}
        fillOpacity="0.78"
      />
      {/* Anal fin */}
      <path
        d="M29 25.5C33 30.5 39 30.5 43 26.5L29 25.5Z"
        fill={palette.fin}
        fillOpacity="0.65"
      />

      {/* Streamlined dorade body */}
      <path
        d="M19 19C26.5 8.5 46.5 6 64 13.5C68 15.2 71.5 17.2 73 19C71.5 20.8 68 22.8 64 24.5C46.5 32 26.5 29.5 19 19Z"
        fill={palette.body}
      />

      {/* Luminous silver-aqua belly shimmer */}
      <path
        d="M24 21C32 27.5 49 28.5 65 22.5C52 25.2 36 25 24 21Z"
        fill={palette.belly}
        fillOpacity="0.58"
      />

      {/* Subtle lateral glint */}
      <path
        d="M28 16.5C38 13.5 50 13.5 60 16"
        stroke={palette.eye}
        strokeOpacity="0.32"
        strokeWidth="1.2"
        strokeLinecap="round"
        fill="none"
      />

      {/* Fluttering pectoral fin */}
      <g className="animate-fin-flutter">
        <path
          d="M50 20.5L40 26L44 20.5L50 20.5Z"
          fill={palette.belly}
          fillOpacity="0.75"
        />
      </g>

      {/* Gill arch */}
      <path
        d="M55 12.5C52.8 16.2 52.8 21.8 55 25.5"
        stroke={palette.eye}
        strokeOpacity="0.5"
        strokeWidth="1.3"
        strokeLinecap="round"
        fill="none"
      />

      {/* Crisp dark-ringed eye with highlight */}
      <circle cx="63.5" cy="17" r="2.2" fill={palette.eye} fillOpacity="0.92" />
      <circle cx="64.1" cy="16.9" r="1" fill="#0C1B2A" />
    </svg>
  );
}

function BubbleTrail({ className = '' }: { className?: string }) {
  return (
    <div
      className={`relative w-8 h-10 pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <span className="absolute bottom-0 start-0.5 w-2 h-2 rounded-full bg-sky-200/70 border border-white/55 animate-bubble-1" />
      <span className="absolute bottom-1 start-3.5 w-1.5 h-1.5 rounded-full bg-sky-300/65 animate-bubble-2" />
      <span className="absolute bottom-2 start-6 w-1 h-1 rounded-full bg-white/75 animate-bubble-3" />
    </div>
  );
}

export function SeaWavesBand({ variant = 'hero' }: SeaWavesBandProps) {
  const uid = useId().replace(/:/g, '');
  const isHero = variant === 'hero';
  const deepGradId = `sea-deep-${uid}`;
  const midGradId = `sea-mid-${uid}`;
  const foamGradId = `sea-foam-${uid}`;

  return (
    <div
      dir="ltr"
      aria-hidden="true"
      className={`relative w-full overflow-hidden select-none pointer-events-none ${
        isHero
          ? 'h-32 sm:h-40 bg-gradient-to-b from-[#F8FAFC] via-[#E0F2FE]/80 to-[#BAE6FD]/65'
          : 'h-28 sm:h-36 bg-gradient-to-b from-[#F8FAFC] via-[#E0F2FE]/75 to-[#7DD3FC]/45'
      }`}
    >
      {/* Sunlit diagonal underwater light shafts */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute -top-6 left-[12%] w-28 sm:w-44 h-[140%] bg-gradient-to-b from-white/55 via-sky-100/25 to-transparent animate-caustic-1"
        />
        <div
          className="absolute -top-6 left-[52%] w-36 sm:w-56 h-[140%] bg-gradient-to-b from-white/45 via-sky-200/20 to-transparent animate-caustic-2"
        />
        <div
          className="absolute -top-6 left-[78%] w-20 sm:w-32 h-[140%] bg-gradient-to-b from-white/40 via-sky-100/15 to-transparent animate-caustic-1"
          style={{ animationDelay: '-4.2s' }}
        />
      </div>

      {/* DEPTH LAYER 1: Deep translucent fish school swimming left */}
      <div
        className="absolute top-[52%] left-0 w-full animate-fish-left-slow opacity-45"
        style={{ animationDelay: '-9s' }}
      >
        <div className="flex items-center gap-4">
          <BubbleTrail className="-me-1 opacity-75" />
          <FishSilhouette size={46} tone="deep" />
          <FishSilhouette size={32} className="-translate-y-2 opacity-85" fastTail tone="deep" />
          <FishSilhouette size={26} className="translate-y-2 opacity-75" tone="mid" />
        </div>
      </div>

      {/* WAVE 1: Distant deep ocean swell (seamless 600-unit period) */}
      <div className="absolute inset-x-0 bottom-0 h-[5.75rem] sm:h-[6.5rem] overflow-hidden">
        <svg
          viewBox="0 0 1200 90"
          preserveAspectRatio="none"
          className="w-[200%] h-full animate-wave-slow"
        >
          <defs>
            <linearGradient id={deepGradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={isHero ? '#0C4A6E' : '#0C1B2A'} stopOpacity="0.22" />
              <stop offset="100%" stopColor="#075985" stopOpacity="0.08" />
            </linearGradient>
          </defs>
          <path
            d="M0,44 C100,14 200,14 300,44 C400,74 500,74 600,44 C700,14 800,14 900,44 C1000,74 1100,74 1200,44 L1200,90 L0,90 Z"
            fill={`url(#${deepGradId})`}
          />
        </svg>
      </div>

      {/* DEPTH LAYER 2: Mid-water dorade school swimming right */}
      <div
        className="absolute top-[28%] left-0 w-full animate-fish-right-slow opacity-70"
        style={{ animationDelay: '-4.5s' }}
      >
        <div className="flex items-center gap-3.5">
          <BubbleTrail className="-me-1" />
          <FishSilhouette size={42} tone="mid" />
          <FishSilhouette size={30} className="translate-y-3 opacity-90" fastTail tone="bright" />
          <FishSilhouette size={34} className="-translate-y-2 opacity-95" tone="silver" />
          <FishSilhouette size={22} className="translate-y-1.5 opacity-80" fastTail tone="bright" />
        </div>
      </div>

      {/* Playful leaping dorade arcing above mid-wave with ripple & splash droplets */}
      <div className="absolute top-[26%] left-0 w-full">
        {/* Expanding surface ripple where fish breaks water */}
        <div
          className="absolute top-[60%] left-[31%] w-12 h-3 rounded-full border border-white/80 animate-leap-ripple"
        />
        {/* Fine splash droplets */}
        <span
          className="absolute top-[52%] left-[34%] w-1.5 h-1.5 rounded-full bg-white/85 animate-leap-splash"
          style={{ '--dx': '-12px' } as CSSProperties}
        />
        <span
          className="absolute top-[54%] left-[35.5%] w-1 h-1 rounded-full bg-sky-100/90 animate-leap-splash"
          style={{ '--dx': '10px', animationDelay: '0.06s' } as CSSProperties}
        />
        <span
          className="absolute top-[50%] left-[36.5%] w-1.5 h-1.5 rounded-full bg-sky-200/80 animate-leap-splash"
          style={{ '--dx': '18px', animationDelay: '0.1s' } as CSSProperties}
        />
        {/* Leaping fish */}
        <div className="animate-fish-leap inline-flex items-center drop-shadow-[0_4px_10px_rgba(12,74,110,0.25)]">
          <FishSilhouette size={38} fastTail tone="silver" />
        </div>
      </div>

      {/* WAVE 2: Mid turquoise Strait current (seamless 300-unit period) */}
      <div className="absolute inset-x-0 bottom-0 h-[4.5rem] sm:h-[5rem] overflow-hidden">
        <svg
          viewBox="0 0 1200 90"
          preserveAspectRatio="none"
          className="w-[200%] h-full animate-wave-medium"
        >
          <defs>
            <linearGradient id={midGradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0284C7" stopOpacity={isHero ? '0.26' : '0.30'} />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.10" />
            </linearGradient>
          </defs>
          <path
            d="M0,44 C50,20 100,20 150,44 C200,68 250,68 300,44 C350,20 400,20 450,44 C500,68 550,68 600,44 C650,20 700,20 750,44 C800,68 850,68 900,44 C950,20 1000,20 1050,44 C1100,68 1150,68 1200,44 L1200,90 L0,90 Z"
            fill={`url(#${midGradId})`}
          />
        </svg>
      </div>

      {/* DEPTH LAYER 3: Quick silver fry school in the sunlit shallows */}
      <div
        className="absolute top-[48%] left-0 w-full animate-fish-right-fast opacity-55"
        style={{ animationDelay: '-7s' }}
      >
        <div className="flex items-center gap-2.5">
          <BubbleTrail className="-me-2 scale-75 opacity-80" />
          <FishSilhouette size={24} fastTail tone="silver" />
          <FishSilhouette size={19} className="translate-y-2" fastTail tone="bright" />
          <FishSilhouette size={21} className="-translate-y-1.5 opacity-90" fastTail tone="silver" />
        </div>
      </div>

      {/* WAVE 3: Shimmering sunlit aqua crest & delicate sea foam line */}
      <div className="absolute inset-x-0 bottom-0 h-14 sm:h-16 overflow-hidden">
        <svg
          viewBox="0 0 1200 80"
          preserveAspectRatio="none"
          className="w-[200%] h-full animate-wave-shimmer"
        >
          <defs>
            <linearGradient id={foamGradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7DD3FC" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.18" />
            </linearGradient>
          </defs>
          <path
            d="M0,48 C100,26 200,26 300,48 C400,70 500,70 600,48 C700,26 800,26 900,48 C1000,70 1100,70 1200,48 L1200,80 L0,80 Z"
            fill={`url(#${foamGradId})`}
          />
          <path
            d="M0,48 C100,26 200,26 300,48 C400,70 500,70 600,48 C700,26 800,26 900,48 C1000,70 1100,70 1200,48"
            stroke="#FFFFFF"
            strokeOpacity="0.8"
            strokeWidth="2.4"
            fill="none"
          />
        </svg>
      </div>

      {/* WAVE 4: Foreground crisp white surf blending cleanly into the next section */}
      <div className="absolute inset-x-0 bottom-0 h-12 sm:h-14 overflow-hidden">
        <svg
          viewBox="0 0 1200 80"
          preserveAspectRatio="none"
          className="w-[200%] h-full animate-wave-fast"
        >
          <path
            d="M0,54 C100,32 200,32 300,54 C400,76 500,76 600,54 C700,32 800,32 900,54 C1000,76 1100,76 1200,54 L1200,80 L0,80 Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>
    </div>
  );
}
