import { SAMPLE_STAGES, type SampleStageId } from '../data/projectData';

interface HeroColorimeterProps {
  stage: SampleStageId;
}

export function HeroColorimeter({ stage }: HeroColorimeterProps) {
  const meta = SAMPLE_STAGES[stage];
  const strawOpacity = stage === 'control' ? 0.92 : stage === 'mid' ? 0.72 : 0.45;
  const sedimentOpacity = stage === 'control' ? 0.06 : stage === 'mid' ? 0.42 : 0.85;

  return (
    <div className="hero-device-shell" aria-label={`Optoelectronic colorimeter showing ${meta.label}`}>
      <svg
        viewBox="0 0 560 560"
        className="hero-device-svg"
        role="img"
        aria-label={`Cutaway view of the light-tight optical chamber with 405 nm LED, flat-sided glass cuvette at ${meta.breakdown}% lignin breakdown, 5 mm LDR receiver, and OLED readout`}
      >
        <defs>
          <linearGradient id="chassisBody" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#262E2A" />
            <stop offset="55%" stopColor="#171D1A" />
            <stop offset="100%" stopColor="#0E1311" />
          </linearGradient>
          <linearGradient id="chamberCavity" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0B0F0D" />
            <stop offset="100%" stopColor="#141B18" />
          </linearGradient>
          <linearGradient id="cuvetteGlass" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="rgba(255,255,255,0.28)" />
            <stop offset="14%" stopColor="rgba(255,255,255,0.06)" />
            <stop offset="86%" stopColor="rgba(255,255,255,0.05)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.24)" />
          </linearGradient>
          <linearGradient id="liquidFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={meta.liquidTop} />
            <stop offset="100%" stopColor={meta.liquidBottom} />
          </linearGradient>
          <linearGradient id="beamIn" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#818CF8" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#6366F1" stopOpacity="0.72" />
          </linearGradient>
          <linearGradient id="beamThrough" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#6366F1" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#818CF8" stopOpacity={meta.beamOutOpacity * 0.65} />
          </linearGradient>
          <linearGradient id="beamOut" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#818CF8" stopOpacity={meta.beamOutOpacity} />
            <stop offset="100%" stopColor="#A5B4FC" stopOpacity={meta.beamOutOpacity * 0.78} />
          </linearGradient>
          <radialGradient id="ledHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#818CF8" stopOpacity="0.85" />
            <stop offset="60%" stopColor="#6366F1" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="bezelTrim" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#48634B" />
            <stop offset="50%" stopColor="#6E8E72" />
            <stop offset="100%" stopColor="#3D5740" />
          </linearGradient>
          <clipPath id="cuvetteClip">
            <rect x="234" y="138" width="92" height="196" rx="6" />
          </clipPath>
        </defs>

        {/* Outer Technical Housing — Matte-Black Light-Tight Enclosure */}
        <rect
          x="48"
          y="74"
          width="464"
          height="422"
          rx="22"
          fill="url(#chassisBody)"
          stroke="rgba(239,243,241,0.16)"
          strokeWidth="1.5"
        />

        {/* Top Machined Sage Collar Trim */}
        <rect
          x="196"
          y="58"
          width="168"
          height="24"
          rx="8"
          fill="#222B26"
          stroke="rgba(239,243,241,0.18)"
          strokeWidth="1.2"
        />
        <rect x="218" y="64" width="124" height="5" rx="2.5" fill="url(#bezelTrim)" />

        {/* Corner Hex Fasteners */}
        {[
          [72, 98],
          [488, 98],
          [72, 472],
          [488, 472],
        ].map(([cx, cy]) => (
          <g key={`${cx}-${cy}`}>
            <circle cx={cx} cy={cy} r="6.5" fill="#0F1412" stroke="rgba(239,243,241,0.2)" strokeWidth="1" />
            <circle cx={cx} cy={cy} r="2.2" fill="rgba(239,243,241,0.28)" />
          </g>
        ))}

        {/* Recessed Matte-Black Optical Chamber Cutaway */}
        <rect
          x="78"
          y="108"
          width="404"
          height="246"
          rx="14"
          fill="url(#chamberCavity)"
          stroke="rgba(239,243,241,0.12)"
          strokeWidth="1"
        />

        {/* Subtle Internal Light-Baffle Ribs */}
        {[128, 152, 396, 420].map((x) => (
          <g key={x} opacity="0.28">
            <line x1={x} y1="112" x2={x} y2="188" stroke="#98A49E" strokeWidth="1.5" />
            <line x1={x} y1="276" x2={x} y2="350" stroke="#98A49E" strokeWidth="1.5" />
          </g>
        ))}

        {/* Optical Axis Reference Hairline */}
        <line
          x1="96"
          y1="232"
          x2="464"
          y2="232"
          stroke="rgba(239,243,241,0.12)"
          strokeWidth="1"
          strokeDasharray="4 4"
        />

        {/* LEFT OPTICAL MOUNT: 405 nm Violet-Blue LED Emitter */}
        <g>
          <rect x="82" y="200" width="44" height="64" rx="6" fill="#202824" stroke="rgba(239,243,241,0.18)" strokeWidth="1" />
          <rect x="126" y="213" width="16" height="38" rx="3" fill="#2B3530" />
          {/* LED Dome */}
          <path d="M142 219 H150 A13 13 0 0 1 150 245 H142 Z" fill="#818CF8" />
          <circle cx="152" cy="232" r="30" fill="url(#ledHalo)" />
          {/* 220 Ohm Current Limiter Callout */}
          <text
            x="92"
            y="188"
            fill="rgba(239,243,241,0.62)"
            fontFamily="var(--font-mono)"
            fontSize="10.5"
          >
            405 nm LED
          </text>
          <text
            x="92"
            y="282"
            fill="rgba(239,243,241,0.42)"
            fontFamily="var(--font-mono)"
            fontSize="9.5"
          >
            I₀ · 220 Ω
          </text>
        </g>

        {/* INCIDENT BEAM (LED -> Cuvette) */}
        <polygon points="154,224 234,218 234,246 154,240" fill="url(#beamIn)" />
        <line x1="154" y1="232" x2="234" y2="232" stroke="#C7D2FE" strokeWidth="2" opacity="0.9" />

        {/* TRANSMITTED BEAM (Cuvette -> LDR) */}
        <polygon points="326,218 408,223 408,241 326,246" fill="url(#beamOut)" />
        <line
          x1="326"
          y1="232"
          x2="408"
          y2="232"
          stroke="#C7D2FE"
          strokeWidth="2"
          opacity={meta.beamOutOpacity}
        />

        {/* CENTER FLAT-SIDED GLASS CUVETTE */}
        <g>
          {/* Cuvette Holder Base */}
          <rect x="220" y="330" width="120" height="16" rx="4" fill="#222B26" stroke="rgba(239,243,241,0.16)" strokeWidth="1" />

          {/* Liquid + Submerged Paddy Straw inside Cuvette */}
          <g clipPath="url(#cuvetteClip)">
            {/* Upper Air Cavity */}
            <rect x="234" y="138" width="92" height="44" fill="rgba(239,243,241,0.03)" />

            {/* Alkaline-Peroxide / Lignin Solution */}
            <rect
              x="234"
              y="182"
              width="92"
              height="152"
              fill="url(#liquidFill)"
              style={{ transition: 'fill 360ms ease' }}
            />

            {/* Meniscus Highlight */}
            <ellipse cx="280" cy="182" rx="46" ry="5" fill="rgba(255,255,255,0.22)" />

            {/* Dissolved Lignin Chromophore Cloud */}
            <ellipse
              cx="280"
              cy="288"
              rx="42"
              ry="38"
              fill="#451A03"
              opacity={sedimentOpacity * 0.65}
              style={{ transition: 'opacity 360ms ease' }}
            />

            {/* Cut 1-2 cm Dry Paddy Straw Pieces */}
            <g opacity={strawOpacity} style={{ transition: 'opacity 360ms ease' }}>
              <rect x="246" y="278" width="38" height="5.5" rx="2.5" transform="rotate(-24 246 278)" fill="#D9B973" stroke="#9A7837" strokeWidth="0.8" />
              <rect x="272" y="294" width="42" height="5.5" rx="2.5" transform="rotate(18 272 294)" fill="#C9A35B" stroke="#85652A" strokeWidth="0.8" />
              <rect x="248" y="310" width="44" height="5" rx="2.5" transform="rotate(-7 248 310)" fill="#E2C786" stroke="#9A7837" strokeWidth="0.8" />
              <rect x="276" y="264" width="34" height="5" rx="2.5" transform="rotate(34 276 264)" fill="#D4B066" stroke="#8A692C" strokeWidth="0.8" />
              <rect x="252" y="246" width="32" height="4.5" rx="2" transform="rotate(-38 252 246)" fill="#DFC37E" stroke="#8A692C" strokeWidth="0.8" />
            </g>

            {/* Internal Photon Attenuation Band */}
            <rect x="234" y="218" width="92" height="28" fill="url(#beamThrough)" />
          </g>

          {/* Cuvette Borosilicate Glass Outline + Specular Rim */}
          <rect
            x="232"
            y="84"
            width="96"
            height="250"
            rx="7"
            fill="url(#cuvetteGlass)"
            stroke="rgba(239,243,241,0.44)"
            strokeWidth="1.6"
          />
          {/* PTFE Cuvette Stopper */}
          <rect x="236" y="72" width="88" height="14" rx="4" fill="#3D5740" stroke="rgba(239,243,241,0.3)" strokeWidth="1" />
          {/* Specular Reflection Lines */}
          <line x1="241" y1="94" x2="241" y2="322" stroke="rgba(255,255,255,0.34)" strokeWidth="2" strokeLinecap="round" />
          <line x1="319" y1="100" x2="319" y2="318" stroke="rgba(255,255,255,0.16)" strokeWidth="1.2" strokeLinecap="round" />
        </g>

        {/* RIGHT OPTICAL MOUNT: 5 mm LDR Photodetector */}
        <g>
          <rect x="434" y="200" width="44" height="64" rx="6" fill="#202824" stroke="rgba(239,243,241,0.18)" strokeWidth="1" />
          <rect x="418" y="211" width="16" height="42" rx="3" fill="#2B3530" />
          {/* LDR Ceramic Disc + CdS Meander */}
          <rect x="408" y="216" width="10" height="32" rx="2" fill="#B45309" stroke="#FDE68A" strokeWidth="1" />
          <path
            d="M411 221 H415 V226 H411 V231 H415 V236 H411 V241 H415"
            fill="none"
            stroke="#FEF3C7"
            strokeWidth="1.2"
          />
          <text
            x="402"
            y="188"
            fill="rgba(239,243,241,0.62)"
            fontFamily="var(--font-mono)"
            fontSize="10.5"
          >
            5 mm LDR
          </text>
          <text
            x="398"
            y="282"
            fill="rgba(239,243,241,0.42)"
            fontFamily="var(--font-mono)"
            fontSize="9.5"
          >
            A0 · 10 kΩ
          </text>
        </g>

        {/* BOTTOM EMBEDDED EXTC BAY: 0.96" I2C OLED + Arduino Telemetry */}
        <rect
          x="78"
          y="374"
          width="404"
          height="94"
          rx="12"
          fill="#101513"
          stroke="rgba(239,243,241,0.14)"
          strokeWidth="1"
        />

        {/* Recessed OLED Screen */}
        <rect
          x="96"
          y="388"
          width="244"
          height="66"
          rx="6"
          fill="#070B09"
          stroke="rgba(124,108,246,0.34)"
          strokeWidth="1"
        />
        <text
          x="110"
          y="409"
          fill="#A5B4FC"
          fontFamily="var(--font-mono)"
          fontSize="10.5"
          letterSpacing="0.04em"
        >
          EXTC-STUBBLE-DIGEST-V1
        </text>
        <text
          x="110"
          y="429"
          fill="#EFF3F1"
          fontFamily="var(--font-mono)"
          fontSize="13.5"
          fontWeight="700"
        >
          T: {meta.transmission.toFixed(1)}% · B: {meta.breakdown.toFixed(1)}%
        </text>
        <text
          x="110"
          y="445"
          fill="#98A49E"
          fontFamily="var(--font-mono)"
          fontSize="10"
        >
          A = {meta.absorbance.toFixed(3)} · ADC A0: {meta.adcValue}
        </text>

        {/* Arduino Nano & USB Telemetry Connector Block */}
        <g>
          <rect
            x="356"
            y="388"
            width="108"
            height="66"
            rx="6"
            fill="#17221D"
            stroke="rgba(239,243,241,0.16)"
            strokeWidth="1"
          />
          <text
            x="368"
            y="409"
            fill="#EFF3F1"
            fontFamily="var(--font-mono)"
            fontSize="10.5"
            fontWeight="700"
          >
            ARDUINO ADC
          </text>
          <text
            x="368"
            y="426"
            fill="#98A49E"
            fontFamily="var(--font-mono)"
            fontSize="9.5"
          >
            10-BIT · 9600
          </text>
          {/* Mini signal bars representing transmittance */}
          {[0, 1, 2, 3, 4, 5, 6].map((bar) => {
            const threshold = ((bar + 1) / 7) * 100;
            const active = meta.transmission >= threshold - 8;
            return (
              <rect
                key={bar}
                x={368 + bar * 12}
                y={435}
                width="8"
                height="10"
                rx="1.5"
                fill={active ? '#6E8E72' : 'rgba(239,243,241,0.12)'}
                style={{ transition: 'fill 240ms ease' }}
              />
            );
          })}
        </g>
      </svg>
    </div>
  );
}
