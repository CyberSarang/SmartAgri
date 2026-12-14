import { useState } from 'react';
import { CIRCUIT_NODES, type CircuitNodeInfo } from '../data/projectData';

export function CircuitBento() {
  const [selectedNode, setSelectedNode] = useState<CircuitNodeInfo['id']>('ldr');
  const active = CIRCUIT_NODES[selectedNode];

  return (
    <article className="bento-tile bento-tall bento-circuit reveal-tile">
      <div className="circuit-header-bar">
        <div>
          <span className="circuit-kicker">Interactive EXTC Schematic · Click any stage to inspect</span>
        </div>
        <div className="circuit-node-tabs" role="tablist" aria-label="Circuit subsystem selector">
          {(Object.keys(CIRCUIT_NODES) as CircuitNodeInfo['id'][]).map((nodeKey) => (
            <button
              key={nodeKey}
              type="button"
              role="tab"
              aria-selected={selectedNode === nodeKey}
              className={`circuit-tab-btn${selectedNode === nodeKey ? ' is-active' : ''}`}
              onClick={() => setSelectedNode(nodeKey)}
            >
              {nodeKey === 'led'
                ? 'LED'
                : nodeKey === 'cuvette'
                  ? 'Cuvette'
                  : nodeKey === 'ldr'
                    ? 'LDR'
                    : 'Arduino'}
            </button>
          ))}
        </div>
      </div>

      <div className="circuit-canvas-wrap">
        <svg
          viewBox="0 0 720 420"
          className="circuit-svg"
          role="img"
          aria-label="EXTC circuit diagram connecting Arduino 5V, GND, and A0 to 220 ohm LED branch and 10 kilohm LDR voltage divider across the glass cuvette"
        >
          {/* Technical Coordinate Grid */}
          <g stroke="rgba(128,142,135,0.12)" strokeWidth="1">
            {[90, 180, 270, 360, 450, 540, 630].map((x) => (
              <line key={x} x1={x} y1="24" x2={x} y2="396" />
            ))}
            {[70, 140, 210, 280, 350].map((y) => (
              <line key={y} x1="24" y1={y} x2="696" y2={y} />
            ))}
          </g>

          {/* 5V Rail */}
          <path
            d="M 164 118 H 256 V 92 H 494 V 134"
            fill="none"
            stroke="#D97706"
            strokeWidth="2.4"
            opacity={selectedNode === 'led' || selectedNode === 'ldr' ? 1 : 0.55}
          />
          <text x="176" y="110" fill="#D97706" fontFamily="var(--font-mono)" fontSize="11.5" fontWeight="700">
            +5V RAIL
          </text>

          {/* GND Rail */}
          <path
            d="M 164 312 H 256 V 338 H 604 V 286"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.45"
            strokeWidth="2.4"
          />
          <text x="176" y="330" fill="currentColor" fillOpacity="0.55" fontFamily="var(--font-mono)" fontSize="11.5">
            GND RAIL
          </text>

          {/* Analog Pin A0 Return Wire */}
          <path
            d="M 552 212 H 604 V 248 M 552 212 H 552 V 368 H 124 V 274 H 164"
            fill="none"
            stroke="#48634B"
            strokeWidth={selectedNode === 'ldr' || selectedNode === 'arduino' ? 3 : 2.2}
          />
          <text x="330" y="360" fill="#5D8561" fontFamily="var(--font-mono)" fontSize="11.5" fontWeight="700">
            SIGNAL TO ANALOG PIN A0 (V_OUT)
          </text>

          {/* ARDUINO UNO / NANO BLOCK */}
          <g
            className="circuit-hotspot"
            onClick={() => setSelectedNode('arduino')}
            role="button"
            tabIndex={0}
            aria-label="Inspect Arduino Uno or Nano"
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSelectedNode('arduino');
              }
            }}
          >
            <rect
              x="44"
              y="92"
              width="120"
              height="246"
              rx="10"
              fill={selectedNode === 'arduino' ? 'rgba(61, 87, 64, 0.24)' : 'rgba(20, 26, 23, 0.72)'}
              stroke={selectedNode === 'arduino' ? '#6E8E72' : 'rgba(239,243,241,0.22)'}
              strokeWidth={selectedNode === 'arduino' ? 2.4 : 1.4}
            />
            <text x="62" y="138" fill="#EFF3F1" fontFamily="var(--font-sans)" fontSize="16" fontWeight="700">
              Arduino
            </text>
            <text x="62" y="158" fill="#98A49E" fontFamily="var(--font-mono)" fontSize="11">
              Uno / Nano
            </text>
            <text x="62" y="176" fill="#98A49E" fontFamily="var(--font-mono)" fontSize="10.5">
              USB 9600
            </text>

            {/* Pin Labels */}
            <circle cx="164" cy="118" r="4.5" fill="#D97706" />
            <text x="136" y="122" fill="#EFF3F1" fontFamily="var(--font-mono)" fontSize="11">5V</text>

            <circle cx="164" cy="274" r="4.5" fill="#6E8E72" />
            <text x="136" y="278" fill="#EFF3F1" fontFamily="var(--font-mono)" fontSize="11">A0</text>

            <circle cx="164" cy="312" r="4.5" fill="#98A49E" />
            <text x="128" y="316" fill="#EFF3F1" fontFamily="var(--font-mono)" fontSize="11">GND</text>
          </g>

          {/* LIGHT-TIGHT MATTE-BLACK OPTICAL CHAMBER BOUNDARY */}
          <rect
            x="228"
            y="122"
            width="318"
            height="182"
            rx="12"
            fill="rgba(12, 16, 14, 0.56)"
            stroke="rgba(239,243,241,0.22)"
            strokeWidth="1.4"
            strokeDasharray="6 5"
          />
          <text x="244" y="143" fill="#98A49E" fontFamily="var(--font-mono)" fontSize="10.5">
            MATTE-BLACK LIGHT-TIGHT CHAMBER
          </text>

          {/* 220 OHM RESISTOR + 405 nm LED EMITTER BRANCH */}
          <g
            className="circuit-hotspot"
            onClick={() => setSelectedNode('led')}
            role="button"
            tabIndex={0}
            aria-label="Inspect 405 nm LED emitter and 220 ohm resistor"
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSelectedNode('led');
              }
            }}
          >
            {/* Vertical LED Branch */}
            <line x1="256" y1="118" x2="256" y2="162" stroke="#D97706" strokeWidth="2.2" />
            {/* 220 Ohm Resistor Box */}
            <rect x="244" y="162" width="24" height="36" rx="4" fill="#1F2924" stroke="#D97706" strokeWidth="1.4" />
            <text x="275" y="184" fill="#EFF3F1" fontFamily="var(--font-mono)" fontSize="11">220 Ω</text>
            <line x1="256" y1="198" x2="256" y2="212" stroke="#818CF8" strokeWidth="2.2" />
            {/* LED Node Circle */}
            <circle
              cx="256"
              cy="228"
              r="18"
              fill={selectedNode === 'led' ? 'rgba(129, 140, 248, 0.34)' : 'rgba(129, 140, 248, 0.16)'}
              stroke="#818CF8"
              strokeWidth={selectedNode === 'led' ? 2.5 : 1.6}
            />
            <polygon points="249,221 264,228 249,235" fill="#C7D2FE" />
            <line x1="256" y1="246" x2="256" y2="312" stroke="currentColor" strokeOpacity="0.45" strokeWidth="2.2" />
            <text x="240" y="266" fill="#C7D2FE" fontFamily="var(--font-mono)" fontSize="10.5">405nm</text>
          </g>

          {/* OPTICAL BEAM LINE */}
          <line x1="274" y1="228" x2="348" y2="228" stroke="#818CF8" strokeWidth="3.5" />
          <line x1="426" y1="228" x2="476" y2="228" stroke="#818CF8" strokeWidth="2.4" strokeDasharray="4 4" opacity="0.72" />

          {/* CENTER GLASS CUVETTE */}
          <g
            className="circuit-hotspot"
            onClick={() => setSelectedNode('cuvette')}
            role="button"
            tabIndex={0}
            aria-label="Inspect glass cuvette sample cell"
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSelectedNode('cuvette');
              }
            }}
          >
            <rect
              x="348"
              y="162"
              width="78"
              height="122"
              rx="8"
              fill={selectedNode === 'cuvette' ? 'rgba(180, 83, 9, 0.44)' : 'rgba(180, 83, 9, 0.28)'}
              stroke={selectedNode === 'cuvette' ? '#F5C078' : 'rgba(245, 192, 120, 0.65)'}
              strokeWidth={selectedNode === 'cuvette' ? 2.5 : 1.6}
            />
            <text x="387" y="214" textAnchor="middle" fill="#EFF3F1" fontFamily="var(--font-sans)" fontSize="13.5" fontWeight="700">
              Cuvette
            </text>
            <text x="387" y="233" textAnchor="middle" fill="#F5C078" fontFamily="var(--font-mono)" fontSize="10.5">
              Straw + Wash
            </text>
            <text x="387" y="252" textAnchor="middle" fill="rgba(239,243,241,0.72)" fontFamily="var(--font-mono)" fontSize="10">
              A = −log(I/I₀)
            </text>
          </g>

          {/* 5 mm LDR + 10 kOhm VOLTAGE DIVIDER */}
          <g
            className="circuit-hotspot"
            onClick={() => setSelectedNode('ldr')}
            role="button"
            tabIndex={0}
            aria-label="Inspect 5 mm LDR and 10 kilohm voltage divider"
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSelectedNode('ldr');
              }
            }}
          >
            <line x1="494" y1="134" x2="494" y2="210" stroke="#D97706" strokeWidth="2.2" />
            <circle
              cx="494"
              cy="228"
              r="18"
              fill={selectedNode === 'ldr' ? 'rgba(110, 142, 114, 0.32)' : 'rgba(110, 142, 114, 0.14)'}
              stroke="#8FB893"
              strokeWidth={selectedNode === 'ldr' ? 2.5 : 1.6}
            />
            <path d="M487 222 H501 V228 H487 V234 H501" fill="none" stroke="#FDE68A" strokeWidth="1.6" />
            <text x="478" y="264" fill="#8FB893" fontFamily="var(--font-mono)" fontSize="10.5">5mm LDR</text>

            {/* Node Junction from LDR to A0 & 10 kOhm */}
            <line x1="494" y1="246" x2="494" y2="284" stroke="#6E8E72" strokeWidth="2.2" />
            <line x1="494" y1="212" x2="552" y2="212" stroke="#6E8E72" strokeWidth="2.2" />
            <circle cx="552" cy="212" r="4.5" fill="#6E8E72" />

            {/* 10 kOhm Pull-down Resistor */}
            <rect x="592" y="248" width="24" height="38" rx="4" fill="#1F2924" stroke="#8FB893" strokeWidth="1.4" />
            <text x="624" y="271" fill="#EFF3F1" fontFamily="var(--font-mono)" fontSize="11.5">10 kΩ</text>
          </g>
        </svg>
      </div>

      <div className="bento-footer bento-footer-circuit">
        <div>
          <span className="circuit-node-role">{active.role} · {active.spec}</span>
          <h3 className="bento-title">{active.title}</h3>
          <p className="bento-sub">{active.detail}</p>
        </div>
      </div>
    </article>
  );
}
