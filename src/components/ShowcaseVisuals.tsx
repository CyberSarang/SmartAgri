interface ShowcaseVisualProps {
  stageIndex: number;
}

export function ShowcaseVisual({ stageIndex }: ShowcaseVisualProps) {
  if (stageIndex === 0) {
    return (
      <div className="showcase-scene showcase-scene-0" aria-hidden="true">
        <svg viewBox="0 0 1440 900" className="showcase-svg" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id="hazeGlow" cx="72%" cy="32%" r="58%">
              <stop offset="0%" stopColor="#9A4A1E" stopOpacity="0.46" />
              <stop offset="55%" stopColor="#3B2418" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#0C100E" stopOpacity="0.96" />
            </radialGradient>
            <linearGradient id="fieldGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1A221E" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#0B0F0D" stopOpacity="0.95" />
            </linearGradient>
          </defs>
          <rect width="1440" height="900" fill="#0D110F" />
          <rect width="1440" height="900" fill="url(#hazeGlow)" />

          {/* Architectural Grid */}
          <g stroke="rgba(239,243,241,0.06)" strokeWidth="1">
            {[180, 360, 540, 720, 900, 1080, 1260].map((x) => (
              <line key={x} x1={x} y1="0" x2={x} y2="900" />
            ))}
            {[150, 300, 450, 600, 750].map((y) => (
              <line key={y} x1="0" y1={y} x2="1440" y2={y} />
            ))}
          </g>

          {/* Harvest Timeline Visual — Right-Weighted Editorial Graphic */}
          <g transform="translate(560, 145)">
            <rect
              x="0"
              y="0"
              width="760"
              height="430"
              rx="14"
              fill="rgba(16, 21, 18, 0.78)"
              stroke="rgba(239,243,241,0.14)"
              strokeWidth="1.2"
            />
            <text x="42" y="54" fill="#98A49E" fontFamily="var(--font-mono)" fontSize="14">
              NORTHERN INDIA POST-HARVEST CONSTRAINT · PARALI DAHAN
            </text>

            {/* Key Empirical Counters */}
            <text x="42" y="132" fill="#EFF3F1" fontFamily="var(--font-mono)" fontSize="52" fontWeight="700">
              AQI &gt; 500
            </text>
            <text x="42" y="160" fill="#98A49E" fontFamily="var(--font-sans)" fontSize="16">
              Winter air-quality crisis peak
            </text>

            <text x="390" y="132" fill="#E0A153" fontFamily="var(--font-mono)" fontSize="52" fontWeight="700">
              20M tons
            </text>
            <text x="390" y="160" fill="#98A49E" fontFamily="var(--font-sans)" fontSize="16">
              Paddy stubble burned annually
            </text>

            <line x1="42" y1="196" x2="718" y2="196" stroke="rgba(239,243,241,0.12)" />

            {/* Timeline Bar Comparison */}
            <text x="42" y="236" fill="#EFF3F1" fontFamily="var(--font-sans)" fontSize="16" fontWeight="500">
              Natural Decomposition (SiO₂ crust + lignin matrix)
            </text>
            <text x="612" y="236" fill="#E0A153" fontFamily="var(--font-mono)" fontSize="15" fontWeight="700">
              45–60 Days
            </text>
            <rect x="42" y="250" width="676" height="20" rx="10" fill="rgba(239,243,241,0.08)" />
            <rect x="42" y="250" width="640" height="20" rx="10" fill="#9A4A1E" />

            <text x="42" y="316" fill="#EFF3F1" fontFamily="var(--font-sans)" fontSize="16" fontWeight="500">
              Farmer Wheat-Sowing Turnaround Window
            </text>
            <text x="634" y="316" fill="#8FB893" fontFamily="var(--font-mono)" fontSize="15" fontWeight="700">
              15 Days
            </text>
            <rect x="42" y="330" width="676" height="20" rx="10" fill="rgba(239,243,241,0.08)" />
            <rect x="42" y="330" width="174" height="20" rx="10" fill="#48634B" />

            <text x="42" y="394" fill="rgba(239,243,241,0.68)" fontFamily="var(--font-mono)" fontSize="13">
              GAP: 30–45 DAY DEFICIT DRIVES OPEN-FIELD BURNING → SOLVED BY IN-SITU DELIGNIFICATION
            </text>
          </g>

          <rect y="560" width="1440" height="340" fill="url(#fieldGrad)" />
        </svg>
      </div>
    );
  }

  if (stageIndex === 1) {
    return (
      <div className="showcase-scene showcase-scene-1" aria-hidden="true">
        <svg viewBox="0 0 1440 900" className="showcase-svg" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id="chemGlow" cx="68%" cy="38%" r="55%">
              <stop offset="0%" stopColor="#B45309" stopOpacity="0.34" />
              <stop offset="50%" stopColor="#2E4332" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#0C100E" stopOpacity="0.98" />
            </radialGradient>
          </defs>
          <rect width="1440" height="900" fill="#0B0F0D" />
          <rect width="1440" height="900" fill="url(#chemGlow)" />

          {/* Ambient Hexagonal Phenolic Rings Pattern */}
          <g stroke="rgba(224,161,83,0.14)" strokeWidth="1.4" fill="none">
            {[
              [220, 220],
              [340, 290],
              [220, 360],
              [1140, 210],
              [1260, 280],
            ].map(([cx, cy], idx) => (
              <polygon
                key={idx}
                points={`${cx},${cy - 48} ${cx + 42},${cy - 24} ${cx + 42},${cy + 24} ${cx},${cy + 48} ${cx - 42},${cy + 24} ${cx - 42},${cy - 24}`}
              />
            ))}
          </g>

          {/* 3-Stage Chemical Reaction Pathway Card */}
          <g transform="translate(460, 140)">
            <rect
              x="0"
              y="0"
              width="860"
              height="440"
              rx="14"
              fill="rgba(16, 22, 19, 0.82)"
              stroke="rgba(239,243,241,0.14)"
              strokeWidth="1.2"
            />
            <text x="42" y="52" fill="#98A49E" fontFamily="var(--font-mono)" fontSize="14">
              ROOM-TEMPERATURE ALKALINE-PEROXIDE REACTION PATHWAY
            </text>

            {/* Step 1: Alkaline Swelling */}
            <rect x="42" y="84" width="240" height="234" rx="10" fill="rgba(239,243,241,0.03)" stroke="rgba(143,184,147,0.34)" />
            <text x="64" y="122" fill="#8FB893" fontFamily="var(--font-mono)" fontSize="13">01 · ALKALINE SWELLING</text>
            <text x="64" y="168" fill="#EFF3F1" fontFamily="var(--font-mono)" fontSize="34" fontWeight="700">Na₂CO₃</text>
            <text x="64" y="202" fill="#98A49E" fontFamily="var(--font-sans)" fontSize="15">2 tsp Washing Soda in 30 mL</text>
            <text x="64" y="228" fill="#98A49E" fontFamily="var(--font-sans)" fontSize="15">Creates basic medium that</text>
            <text x="64" y="252" fill="#98A49E" fontFamily="var(--font-sans)" fontSize="15">softens outer SiO₂ crust.</text>
            <text x="64" y="294" fill="#EFF3F1" fontFamily="var(--font-mono)" fontSize="13">pH ↑ · Silica permeable</text>

            {/* Arrow 1 */}
            <line x1="292" y1="201" x2="318" y2="201" stroke="#8FB893" strokeWidth="2" />
            <polyline points="312,195 320,201 312,207" fill="none" stroke="#8FB893" strokeWidth="2" />

            {/* Step 2: Lignin Cleavage */}
            <rect x="328" y="84" width="240" height="234" rx="10" fill="rgba(239,243,241,0.03)" stroke="rgba(224,161,83,0.42)" />
            <text x="350" y="122" fill="#E0A153" fontFamily="var(--font-mono)" fontSize="13">02 · LIGNIN CLEAVAGE</text>
            <text x="350" y="168" fill="#EFF3F1" fontFamily="var(--font-mono)" fontSize="34" fontWeight="700">H₂O₂ → HOO⁻</text>
            <text x="350" y="202" fill="#98A49E" fontFamily="var(--font-sans)" fontSize="15">20 mL 3% Peroxide + 1 drop</text>
            <text x="350" y="228" fill="#98A49E" fontFamily="var(--font-sans)" fontSize="15">surfactant generates HOO⁻</text>
            <text x="350" y="252" fill="#98A49E" fontFamily="var(--font-sans)" fontSize="15">hydroperoxide anions.</text>
            <text x="350" y="294" fill="#EFF3F1" fontFamily="var(--font-mono)" fontSize="13">Cleaves phenolic bonds</text>

            {/* Arrow 2 */}
            <line x1="578" y1="201" x2="604" y2="201" stroke="#E0A153" strokeWidth="2" />
            <polyline points="598,195 606,201 598,207" fill="none" stroke="#E0A153" strokeWidth="2" />

            {/* Step 3: Optical Indicator */}
            <rect x="614" y="84" width="204" height="234" rx="10" fill="rgba(138,74,24,0.22)" stroke="rgba(217,154,56,0.55)" />
            <text x="634" y="122" fill="#F5C078" fontFamily="var(--font-mono)" fontSize="13">03 · COLOR SHIFT</text>
            <circle cx="716" cy="186" r="34" fill="#7C3F14" stroke="#F5C078" strokeWidth="1.5" />
            <text x="634" y="252" fill="#EFF3F1" fontFamily="var(--font-sans)" fontSize="15">Clear solution turns</text>
            <text x="634" y="274" fill="#EFF3F1" fontFamily="var(--font-sans)" fontSize="15">deep amber-brown</text>
            <text x="634" y="298" fill="#F5C078" fontFamily="var(--font-mono)" fontSize="13">1–2 hr @ ambient</text>

            {/* Footer Formula */}
            <text x="42" y="378" fill="#EFF3F1" fontFamily="var(--font-mono)" fontSize="14">
              FORMULATION: 30 mL H₂O + 2 tsp Na₂CO₃ + 20 mL 3% H₂O₂ + 1 drop surfactant + 1–2 cm paddy straw
            </text>
          </g>
        </svg>
      </div>
    );
  }

  if (stageIndex === 2) {
    return (
      <div className="showcase-scene showcase-scene-2" aria-hidden="true">
        <svg viewBox="0 0 1440 900" className="showcase-svg" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id="opticGlow" cx="55%" cy="38%" r="54%">
              <stop offset="0%" stopColor="#6366F1" stopOpacity="0.34" />
              <stop offset="55%" stopColor="#1E2538" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#0C100E" stopOpacity="0.98" />
            </radialGradient>
            <linearGradient id="stageBeam" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#818CF8" stopOpacity="0.95" />
              <stop offset="48%" stopColor="#6366F1" stopOpacity="0.82" />
              <stop offset="56%" stopColor="#818CF8" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#A5B4FC" stopOpacity="0.24" />
            </linearGradient>
          </defs>
          <rect width="1440" height="900" fill="#0B0F0D" />
          <rect width="1440" height="900" fill="url(#opticGlow)" />

          {/* Beer-Lambert Signal Chain Bench */}
          <g transform="translate(300, 150)">
            <rect
              x="0"
              y="0"
              width="1020"
              height="410"
              rx="14"
              fill="rgba(14, 19, 17, 0.84)"
              stroke="rgba(239,243,241,0.14)"
              strokeWidth="1.2"
            />
            <text x="44" y="52" fill="#A5B4FC" fontFamily="var(--font-mono)" fontSize="14">
              BEER-LAMBERT LAW · A = −log₁₀(I / I₀) · EMBEDDED EXTC SIGNAL PIPELINE
            </text>

            {/* Continuous Optical Beam */}
            <rect x="210" y="182" width="460" height="24" fill="url(#stageBeam)" />

            {/* Block 1: LED */}
            <rect x="44" y="118" width="176" height="154" rx="10" fill="#171E24" stroke="#818CF8" strokeWidth="1.5" />
            <text x="64" y="152" fill="#A5B4FC" fontFamily="var(--font-mono)" fontSize="12">EMITTER</text>
            <text x="64" y="186" fill="#EFF3F1" fontFamily="var(--font-sans)" fontSize="22" fontWeight="700">405 nm LED</text>
            <text x="64" y="216" fill="#98A49E" fontFamily="var(--font-mono)" fontSize="13">5V · 220 Ω</text>
            <text x="64" y="246" fill="#A5B4FC" fontFamily="var(--font-mono)" fontSize="13">Incident I₀</text>

            {/* Block 2: Cuvette */}
            <rect x="304" y="96" width="188" height="198" rx="10" fill="rgba(138,74,24,0.34)" stroke="#F5C078" strokeWidth="1.5" />
            <text x="326" y="132" fill="#F5C078" fontFamily="var(--font-mono)" fontSize="12">OPTICAL CELL</text>
            <text x="326" y="168" fill="#EFF3F1" fontFamily="var(--font-sans)" fontSize="22" fontWeight="700">Glass Cuvette</text>
            <text x="326" y="198" fill="#E5DFD5" fontFamily="var(--font-sans)" fontSize="14">Straw + Alkaline</text>
            <text x="326" y="220" fill="#E5DFD5" fontFamily="var(--font-sans)" fontSize="14">Peroxide Wash</text>
            <text x="326" y="264" fill="#F5C078" fontFamily="var(--font-mono)" fontSize="13">Lignin absorbs hν</text>

            {/* Block 3: LDR */}
            <rect x="576" y="118" width="176" height="154" rx="10" fill="#171E1B" stroke="#8FB893" strokeWidth="1.5" />
            <text x="596" y="152" fill="#8FB893" fontFamily="var(--font-mono)" fontSize="12">RECEIVER</text>
            <text x="596" y="186" fill="#EFF3F1" fontFamily="var(--font-sans)" fontSize="22" fontWeight="700">5 mm LDR</text>
            <text x="596" y="216" fill="#98A49E" fontFamily="var(--font-mono)" fontSize="13">10 kΩ Divider</text>
            <text x="596" y="246" fill="#8FB893" fontFamily="var(--font-mono)" fontSize="13">Transmitted I</text>

            {/* Wire to Arduino */}
            <line x1="752" y1="195" x2="800" y2="195" stroke="#8FB893" strokeWidth="2.2" />
            <polyline points="792,188 802,195 792,202" fill="none" stroke="#8FB893" strokeWidth="2.2" />

            {/* Block 4: Arduino ADC */}
            <rect x="806" y="118" width="176" height="154" rx="10" fill="#15211B" stroke="rgba(239,243,241,0.34)" strokeWidth="1.5" />
            <text x="826" y="152" fill="#98A49E" fontFamily="var(--font-mono)" fontSize="12">MCU · PIN A0</text>
            <text x="826" y="186" fill="#EFF3F1" fontFamily="var(--font-sans)" fontSize="22" fontWeight="700">Arduino ADC</text>
            <text x="826" y="216" fill="#98A49E" fontFamily="var(--font-mono)" fontSize="13">9600 Baud · 1 Hz</text>
            <text x="826" y="246" fill="#EFF3F1" fontFamily="var(--font-mono)" fontSize="13">100 − (I/I₀)×100</text>

            {/* Bottom Technical Note */}
            <text x="44" y="360" fill="rgba(239,243,241,0.7)" fontFamily="var(--font-mono)" fontSize="13.5">
              MATTE-BLACK LIGHT-TIGHT ENCLOSURE · ZERO AMBIENT INTERFERENCE · PORTABLE LAB-GRADE COLORIMETRY
            </text>
          </g>
        </svg>
      </div>
    );
  }

  return (
    <div className="showcase-scene showcase-scene-3" aria-hidden="true">
      <svg viewBox="0 0 1440 900" className="showcase-svg" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id="kineticsGlow" cx="70%" cy="34%" r="56%">
            <stop offset="0%" stopColor="#3D5740" stopOpacity="0.46" />
            <stop offset="60%" stopColor="#17241A" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#0C100E" stopOpacity="0.98" />
          </radialGradient>
          <linearGradient id="curveFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6E8E72" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#6E8E72" stopOpacity="0.0" />
          </linearGradient>
        </defs>
        <rect width="1440" height="900" fill="#0B0F0D" />
        <rect width="1440" height="900" fill="url(#kineticsGlow)" />

        {/* Kinetics Plot Panel */}
        <g transform="translate(500, 128)">
          <rect
            x="0"
            y="0"
            width="820"
            height="444"
            rx="14"
            fill="rgba(14, 19, 17, 0.84)"
            stroke="rgba(239,243,241,0.14)"
            strokeWidth="1.2"
          />
          <text x="44" y="48" fill="#8FB893" fontFamily="var(--font-mono)" fontSize="14">
            OPTICAL TRANSMITTANCE &amp; LIGNIN BREAKDOWN KINETICS (0–120 MIN)
          </text>

          {/* Plot Axes & Grid */}
          <g transform="translate(92, 86)">
            {[0, 60, 120, 180, 240].map((y, idx) => (
              <g key={y}>
                <line x1="0" y1={y} x2="660" y2={y} stroke="rgba(239,243,241,0.1)" />
                <text x="-44" y={y + 5} fill="#98A49E" fontFamily="var(--font-mono)" fontSize="12">
                  {100 - idx * 25}%
                </text>
              </g>
            ))}

            {[0, 165, 330, 495, 660].map((x, idx) => (
              <g key={x}>
                <line x1={x} y1="0" x2={x} y2="240" stroke="rgba(239,243,241,0.08)" />
                <text x={x - 18} y="270" fill="#98A49E" fontFamily="var(--font-mono)" fontSize="12">
                  {idx * 30} min
                </text>
              </g>
            ))}

            {/* Negative Control Baseline (~100% T) */}
            <line x1="0" y1="4" x2="660" y2="8" stroke="rgba(239,243,241,0.45)" strokeWidth="2" strokeDasharray="6 6" />
            <text x="470" y="24" fill="rgba(239,243,241,0.68)" fontFamily="var(--font-mono)" fontSize="12">
              Control Blank (~100% T)
            </text>

            {/* Lignin Breakdown Curve (0% -> 70%) */}
            <path
              d="M 0 240 C 120 218, 220 154, 330 120 C 440 88, 550 76, 660 72 L 660 240 Z"
              fill="url(#curveFill)"
            />
            <path
              d="M 0 240 C 120 218, 220 154, 330 120 C 440 88, 550 76, 660 72"
              fill="none"
              stroke="#8FB893"
              strokeWidth="3.2"
            />

            {/* Transmittance Attenuation Curve (100% -> 30%) */}
            <path
              d="M 0 0 C 120 22, 220 86, 330 120 C 440 152, 550 164, 660 168"
              fill="none"
              stroke="#818CF8"
              strokeWidth="3.2"
            />

            {/* Terminal Verification Markers */}
            <circle cx="660" cy="72" r="6" fill="#8FB893" />
            <text x="530" y="60" fill="#8FB893" fontFamily="var(--font-mono)" fontSize="13" fontWeight="700">
              Breakdown ~70%
            </text>

            <circle cx="660" cy="168" r="6" fill="#818CF8" />
            <text x="506" y="196" fill="#A5B4FC" fontFamily="var(--font-mono)" fontSize="13" fontWeight="700">
              Transmission ~30%
            </text>
          </g>

          <text x="44" y="408" fill="rgba(239,243,241,0.68)" fontFamily="var(--font-mono)" fontSize="13">
            EMPIRICAL DEMO TARGET · SERIAL OUTPUT: "Light Transmission: 30.0% | Lignin Breakdown: 70.0%"
          </text>
        </g>
      </svg>
    </div>
  );
}
