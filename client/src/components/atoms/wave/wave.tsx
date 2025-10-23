export function Waves() {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0">
      <svg
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        className="w-full h-[120px] sm:h-[160px]"
        aria-hidden="true"
      >
        {/* back wave */}
        <path
          d="M0 120 C 180 90 360 60 540 80 C 720 100 900 160 1080 160 C 1220 160 1330 140 1440 120 L1440 220 L0 220 Z"
          className="fill-white/10"
        />
        {/* mid wave */}
        <path
          d="M0 140 C 220 180 420 150 640 140 C 900 128 1100 160 1440 150 L1440 220 L0 220 Z"
          className="fill-white/15"
        />
        {/* front wave */}
        <path
          d="M0 160 C 240 130 420 170 700 170 C 980 170 1200 150 1440 170 L1440 220 L0 220 Z"
          className="fill-white/20"
        />
      </svg>
    </div>
  );
}
