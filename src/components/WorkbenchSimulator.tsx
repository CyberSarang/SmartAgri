import { useEffect, useRef, useState } from 'react';
import {
  LED_OPTIONS,
  SAMPLE_STAGES,
  type LedOptionId,
  type SampleStageId,
} from '../data/projectData';

interface WorkbenchSimulatorProps {
  onOpenDossier: (tab?: 'bom' | 'code' | 'protocol') => void;
}

interface SerialEntry {
  id: number;
  text: string;
  isSystem?: boolean;
}

export function WorkbenchSimulator({ onOpenDossier }: WorkbenchSimulatorProps) {
  const [minutes, setMinutes] = useState<number>(120);
  const [ledId, setLedId] = useState<LedOptionId>('violet405');
  const [baselineAdc, setBaselineAdc] = useState<number>(820);
  const [serialLog, setSerialLog] = useState<SerialEntry[]>([
    { id: 1, text: 'System Calibrated. Ready for sample.', isSystem: true },
    { id: 2, text: 'Light Transmission: 30.0% | Lignin Breakdown: 70.0%' },
  ]);
  const [calibrating, setCalibrating] = useState<boolean>(false);

  const nextLogIdRef = useRef<number>(3);
  const led = LED_OPTIONS.find((l) => l.id === ledId) ?? LED_OPTIONS[0];

  // Realistic first-order delignification kinetics: 0% at 0 min -> ~70% at 120 min (405 nm)
  const rawFraction = 1 - Math.exp(-minutes / 46);
  const normalizedProgress = rawFraction / (1 - Math.exp(-120 / 46));
  const breakdownPct = Math.max(
    0,
    Math.min(82, normalizedProgress * 70 * led.sensitivityFactor)
  );
  const transmissionPct = Math.max(10, 100 - breakdownPct);
  const currentAdc = Math.round((transmissionPct / 100) * baselineAdc);
  const absorbance = -Math.log10(Math.max(0.05, transmissionPct / 100));

  const activePreset: SampleStageId | null =
    minutes === 0 ? 'control' : minutes === 55 ? 'mid' : minutes === 120 ? 'digested' : null;

  // Interpolate liquid color from clear tap water -> amber -> deep yellowish-brown
  const t = Math.min(1, breakdownPct / 70);
  const r = Math.round(205 - t * 94);
  const g = Math.round(226 - t * 172);
  const b = Math.round(224 - t * 206);
  const alpha = (0.36 + t * 0.56).toFixed(2);
  const liquidCss = `rgba(${r}, ${g}, ${b}, ${alpha})`;

  // Stream simulated 1-second Arduino Serial Monitor reading (matching delay(1000) in sketch)
  useEffect(() => {
    const interval = window.setInterval(() => {
      if (calibrating) return;
      const jitter = (Math.random() - 0.5) * 0.4;
      const tVal = Math.max(8, Math.min(100, transmissionPct + jitter));
      const bVal = Math.max(0, 100 - tVal);
      const line = `Light Transmission: ${tVal.toFixed(1)}% | Lignin Breakdown: ${bVal.toFixed(1)}%`;
      setSerialLog((prev) => {
        const next = [...prev, { id: nextLogIdRef.current++, text: line }];
        return next.slice(-5);
      });
    }, 1500);
    return () => window.clearInterval(interval);
  }, [transmissionPct, calibrating]);

  const handleCalibrateReset = () => {
    setCalibrating(true);
    setMinutes(0);
    setBaselineAdc(820);
    setSerialLog([
      {
        id: nextLogIdRef.current++,
        text: 'Arduino Reset · Sampling clear-water baseline I₀...',
        isSystem: true,
      },
    ]);
    window.setTimeout(() => {
      setCalibrating(false);
      setSerialLog((prev) => [
        ...prev,
        {
          id: nextLogIdRef.current++,
          text: 'System Calibrated. Ready for sample.',
          isSystem: true,
        },
        {
          id: nextLogIdRef.current++,
          text: 'Light Transmission: 100.0% | Lignin Breakdown: 0.0%',
        },
      ]);
    }, 550);
  };

  const applyPreset = (id: SampleStageId) => {
    const targetMin = SAMPLE_STAGES[id].minutes;
    setMinutes(targetMin);
  };

  return (
    <section id="simulator" className="order-section">
      <div className="container order-grid">
        {/* LEFT STAGE: Live Optical Bench + 9600 Baud Arduino Serial Monitor */}
        <div className="workbench-stage" id="workbench-stage">
          <div className="workbench-chamber">
            <div className="workbench-chamber-top">
              <span className="workbench-meta">Optical Chamber Live Preview</span>
              <span className="workbench-meta">{led.wavelength} · 1 Hz ADC</span>
            </div>

            <svg
              viewBox="0 0 520 260"
              className="workbench-svg"
              role="img"
              aria-label={`Live optical chamber showing ${transmissionPct.toFixed(1)}% light transmission through the glass cuvette`}
            >
              <rect x="20" y="18" width="480" height="224" rx="12" fill="#0F1412" stroke="rgba(239,243,241,0.14)" />
              {/* Incident Beam */}
              <polygon points="94,120 218,112 218,148 94,140" fill={led.beamHex} opacity="0.72" />
              <line x1="94" y1="130" x2="218" y2="130" stroke="#F8FAFC" strokeWidth="2" opacity="0.85" />

              {/* Transmitted Beam */}
              <polygon
                points="302,112 426,120 426,140 302,148"
                fill={led.beamHex}
                opacity={Math.max(0.14, (transmissionPct / 100) * 0.78)}
              />
              <line
                x1="302"
                y1="130"
                x2="426"
                y2="130"
                stroke="#F8FAFC"
                strokeWidth="2"
                opacity={Math.max(0.16, (transmissionPct / 100) * 0.85)}
              />

              {/* LED Source */}
              <rect x="44" y="102" width="44" height="56" rx="6" fill="#1C2420" stroke="rgba(239,243,241,0.2)" />
              <path d="M88 118 H94 A12 12 0 0 1 94 142 H88 Z" fill={led.beamHex} />
              <text x="44" y="92" fill="#98A49E" fontFamily="var(--font-mono)" fontSize="10.5">LED (I₀)</text>

              {/* Center Glass Cuvette */}
              <rect x="218" y="48" width="84" height="168" rx="7" fill="rgba(255,255,255,0.05)" stroke="rgba(239,243,241,0.42)" strokeWidth="1.6" />
              <rect x="220" y="88" width="80" height="126" rx="5" fill={liquidCss} />
              {/* Straw fragments inside */}
              <g opacity={0.92 - t * 0.44}>
                <rect x="232" y="166" width="32" height="5" rx="2" transform="rotate(-18 232 166)" fill="#DFC078" />
                <rect x="252" y="180" width="34" height="5" rx="2" transform="rotate(14 252 180)" fill="#C9A258" />
                <rect x="234" y="194" width="38" height="5" rx="2" transform="rotate(-4 234 194)" fill="#E3C682" />
              </g>
              <rect x="226" y="38" width="68" height="12" rx="4" fill="#3D5740" />

              {/* 5 mm LDR Receiver */}
              <rect x="432" y="102" width="44" height="56" rx="6" fill="#1C2420" stroke="rgba(239,243,241,0.2)" />
              <rect x="424" y="114" width="10" height="32" rx="2" fill="#B45309" stroke="#FDE68A" strokeWidth="1" />
              <text x="428" y="92" fill="#98A49E" fontFamily="var(--font-mono)" fontSize="10.5">LDR (A0)</text>
            </svg>
          </div>

          {/* Embedded Arduino Serial Monitor Console */}
          <div className="serial-console" aria-live="polite">
            <div className="serial-header">
              <span className="serial-title">Arduino Serial Monitor · COM3 · 9600 baud</span>
              <button
                type="button"
                className="serial-reset-btn"
                onClick={handleCalibrateReset}
                disabled={calibrating}
              >
                {calibrating ? 'Calibrating...' : 'Calibrate Baseline'}
              </button>
            </div>
            <div className="serial-lines">
              {serialLog.map((entry) => (
                <div
                  key={entry.id}
                  className={`serial-line${entry.isSystem ? ' is-system' : ''}`}
                >
                  {entry.text}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT PANEL: Controls, Wavelength, Time Scrubber & Quantitative Telemetry */}
        <div className="order-panel">
          <h2 className="section-title">Live Demo Bench</h2>
          <p className="order-price tabular-nums" id="sim-breakdown-readout">
            {breakdownPct.toFixed(1)}% Lignin Breakdown
          </p>

          <div className="config-group">
            <span className="config-label">Demonstration Sample Preset</span>
            <div className="option-row">
              {(['control', 'mid', 'digested'] as SampleStageId[]).map((key) => {
                const meta = SAMPLE_STAGES[key];
                return (
                  <button
                    key={key}
                    type="button"
                    className={`pill-option${activePreset === key ? ' is-active' : ''}`}
                    onClick={() => applyPreset(key)}
                  >
                    <span className="dot" style={{ background: meta.dot }} />
                    {meta.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="config-group">
            <span className="config-label">LED Optical Source</span>
            <div className="option-row">
              {LED_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`pill-option${ledId === opt.id ? ' is-active' : ''}`}
                  onClick={() => setLedId(opt.id)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="config-group">
            <div className="scrubber-label-row">
              <label htmlFor="digestion-scrubber" className="config-label">
                Alkaline-Peroxide Digestion Time
              </label>
              <span className="scrubber-readout tabular-nums">{minutes} min</span>
            </div>
            <input
              id="digestion-scrubber"
              type="range"
              min={0}
              max={120}
              step={1}
              value={minutes}
              onChange={(e) => setMinutes(Number(e.target.value))}
              className="digestion-range"
              aria-label="Adjust alkaline-peroxide digestion duration in minutes"
            />
          </div>

          <div className="spec-list">
            <div className="spec-row">
              <span className="spec-key">Light Transmission (I / I₀)</span>
              <span className="spec-val tabular-nums">{transmissionPct.toFixed(1)}%</span>
            </div>
            <div className="spec-row">
              <span className="spec-key">Beer-Lambert Absorbance (A)</span>
              <span className="spec-val tabular-nums">{absorbance.toFixed(3)} AU</span>
            </div>
            <div className="spec-row">
              <span className="spec-key">Arduino ADC Pin A0</span>
              <span className="spec-val tabular-nums">
                {currentAdc} / {baselineAdc} counts
              </span>
            </div>
          </div>

          <div className="workbench-cta-row">
            <button
              type="button"
              className="btn btn-primary btn-full"
              onClick={() => onOpenDossier('code')}
            >
              Inspect Arduino Code &amp; Project Dossier
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
