interface ComparisonVisualProps {
  variant: 'control' | 'digested';
}

export function ComparisonVisual({ variant }: ComparisonVisualProps) {
  const isControl = variant === 'control';

  return (
    <svg
      viewBox="0 0 960 600"
      className="comparison-svg"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={
        isControl
          ? 'Negative control cuvette with clear tap water, untreated paddy straw, and 100% 405 nm light transmission'
          : 'Active digested sample cuvette with deep yellowish-brown alkaline-peroxide lignin solution and 30% light transmission'
      }
    >
      <defs>
        <radialGradient id={`bg-${variant}`} cx="50%" cy="46%" r="65%">
          <stop offset="0%" stopColor={isControl ? '#233238' : '#301E12'} />
          <stop offset="62%" stopColor={isControl ? '#121A1D' : '#18110C'} />
          <stop offset="100%" stopColor="#0A0E0C" />
        </radialGradient>
        <linearGradient id={`liq-${variant}`} x1="0" y1="0" x2="0" y2="1">
          <stop
            offset="0%"
            stopColor={isControl ? 'rgba(210, 232, 238, 0.34)' : 'rgba(164, 88, 26, 0.84)'}
          />
          <stop
            offset="100%"
            stopColor={isControl ? 'rgba(176, 210, 222, 0.48)' : 'rgba(84, 40, 10, 0.96)'}
          />
        </linearGradient>
        <linearGradient id={`beamOut-${variant}`} x1="0" y1="0" x2="1" y2="0">
          <stop
            offset="0%"
            stopColor="#818CF8"
            stopOpacity={isControl ? 0.92 : 0.28}
          />
          <stop
            offset="100%"
            stopColor="#A5B4FC"
            stopOpacity={isControl ? 0.78 : 0.14}
          />
        </linearGradient>
        <linearGradient id={`glass-${variant}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="rgba(255,255,255,0.28)" />
          <stop offset="12%" stopColor="rgba(255,255,255,0.05)" />
          <stop offset="88%" stopColor="rgba(255,255,255,0.04)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0.24)" />
        </linearGradient>
        <clipPath id={`clip-${variant}`}>
          <rect x="378" y="132" width="204" height="332" rx="10" />
        </clipPath>
      </defs>

      <rect width="960" height="600" fill={`url(#bg-${variant})`} />

      {/* Optical Bench Surface */}
      <rect x="0" y="468" width="960" height="132" fill="rgba(8, 12, 10, 0.65)" />
      <line x1="0" y1="468" x2="960" y2="468" stroke="rgba(239,243,241,0.16)" strokeWidth="1.2" />

      {/* Top Corner Registered Telemetry Label */}
      <text
        x={isControl ? 36 : 924}
        y="52"
        textAnchor={isControl ? 'start' : 'end'}
        fill={isControl ? '#C7D2FE' : '#F5C078'}
        fontFamily="var(--font-mono)"
        fontSize="14"
        fontWeight="700"
        letterSpacing="0.04em"
      >
        {isControl ? 'NEGATIVE CONTROL · CLEAR WATER' : 'ACTIVE WASH · ALKALINE-PEROXIDE'}
      </text>
      <text
        x={isControl ? 36 : 924}
        y="76"
        textAnchor={isControl ? 'start' : 'end'}
        fill="rgba(239,243,241,0.72)"
        fontFamily="var(--font-mono)"
        fontSize="13"
      >
        {isControl ? 'T ≈ 100.0% · Breakdown 0.0%' : 'T ≈ 30.0% · Breakdown 70.0%'}
      </text>

      {/* Left 405 nm LED Aperture */}
      <rect x="52" y="256" width="84" height="92" rx="8" fill="#18201C" stroke="rgba(239,243,241,0.2)" />
      <path d="M136 280 H150 A22 22 0 0 1 150 324 H136 Z" fill="#818CF8" />
      <text x="64" y="242" fill="rgba(239,243,241,0.58)" fontFamily="var(--font-mono)" fontSize="12">
        405 nm LED (I₀)
      </text>

      {/* Incident Beam (Full Power on Both) */}
      <polygon points="154,288 378,278 378,326 154,316" fill="rgba(129, 140, 248, 0.72)" />
      <line x1="154" y1="302" x2="378" y2="302" stroke="#E0E7FF" strokeWidth="2.5" opacity="0.92" />

      {/* Transmitted Beam (Bright for Control, Attenuated for Digested) */}
      <polygon points="582,278 806,288 806,316 582,326" fill={`url(#beamOut-${variant})`} />
      <line
        x1="582"
        y1="302"
        x2="806"
        y2="302"
        stroke="#E0E7FF"
        strokeWidth="2.5"
        opacity={isControl ? 0.88 : 0.25}
      />

      {/* Right 5 mm LDR Aperture */}
      <rect x="824" y="256" width="84" height="92" rx="8" fill="#18201C" stroke="rgba(239,243,241,0.2)" />
      <rect x="808" y="274" width="16" height="56" rx="4" fill="#B45309" stroke="#FDE68A" strokeWidth="1.2" />
      <text x="816" y="242" fill="rgba(239,243,241,0.58)" fontFamily="var(--font-mono)" fontSize="12">
        5 mm LDR (I)
      </text>

      {/* Center Flat-Sided Laboratory Cuvette (Pixel-identical position in both layers) */}
      <g clipPath={`url(#clip-${variant})`}>
        <rect x="378" y="132" width="204" height="72" fill="rgba(255,255,255,0.03)" />
        <rect x="378" y="204" width="204" height="260" fill={`url(#liq-${variant})`} />
        <ellipse cx="480" cy="204" rx="102" ry="10" fill="rgba(255,255,255,0.2)" />

        {/* Lignin Dispersion Gradient when Digested */}
        {!isControl && (
          <ellipse cx="480" cy="396" rx="94" ry="74" fill="#3B1605" opacity="0.72" />
        )}

        {/* Paddy Straw Cut Segments (1-2 cm) */}
        <g opacity={isControl ? 0.94 : 0.48}>
          <rect x="404" y="372" width="76" height="10" rx="4" transform="rotate(-19 404 372)" fill={isControl ? '#DFC178' : '#8F612B'} stroke="#7A5B23" strokeWidth="1" />
          <rect x="462" y="398" width="84" height="10" rx="4" transform="rotate(15 462 398)" fill={isControl ? '#CFA95E' : '#7C4F1E'} stroke="#6F4F1B" strokeWidth="1" />
          <rect x="412" y="424" width="92" height="9" rx="4" transform="rotate(-5 412 424)" fill={isControl ? '#E5CA88' : '#875722'} stroke="#7A5B23" strokeWidth="1" />
          <rect x="478" y="346" width="66" height="9" rx="4" transform="rotate(31 478 346)" fill={isControl ? '#D8B56A' : '#7E501E'} stroke="#7A5B23" strokeWidth="1" />
          <rect x="424" y="328" width="62" height="8" rx="4" transform="rotate(-33 424 328)" fill={isControl ? '#E2C581' : '#8A5B27'} stroke="#7A5B23" strokeWidth="1" />
        </g>

        {/* Internal Optical Path Band */}
        <rect
          x="378"
          y="278"
          width="204"
          height="48"
          fill={isControl ? 'rgba(129, 140, 248, 0.32)' : 'rgba(129, 140, 248, 0.14)'}
        />
      </g>

      {/* Cuvette Borosilicate Frame */}
      <rect
        x="376"
        y="112"
        width="208"
        height="356"
        rx="12"
        fill={`url(#glass-${variant})`}
        stroke="rgba(239,243,241,0.48)"
        strokeWidth="2"
      />
      <rect x="386" y="94" width="188" height="22" rx="6" fill="#3D5740" stroke="rgba(239,243,241,0.34)" strokeWidth="1.2" />
      <line x1="392" y1="128" x2="392" y2="452" stroke="rgba(255,255,255,0.34)" strokeWidth="3" strokeLinecap="round" />

      {/* Bottom Registered Readout Strip */}
      <text
        x="480"
        y="536"
        textAnchor="middle"
        fill="#EFF3F1"
        fontFamily="var(--font-mono)"
        fontSize="16"
        fontWeight="700"
      >
        {isControl
          ? 'ADC A0: 820 · Absorbance A = 0.000'
          : 'ADC A0: 246 · Absorbance A = 0.523'}
      </text>
    </svg>
  );
}
