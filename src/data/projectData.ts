export type SampleStageId = 'control' | 'mid' | 'digested';
export type LedOptionId = 'violet405' | 'blue450' | 'white';

export interface SampleStageMeta {
  id: SampleStageId;
  label: string;
  shortLabel: string;
  dot: string;
  transmission: number;
  breakdown: number;
  absorbance: number;
  adcValue: number;
  minutes: number;
  liquidTop: string;
  liquidBottom: string;
  beamOutOpacity: number;
  summary: string;
}

export const SAMPLE_STAGES: Record<SampleStageId, SampleStageMeta> = {
  control: {
    id: 'control',
    label: 'Negative Control (0%)',
    shortLabel: 'Control · 0%',
    dot: '#D1DDD6',
    transmission: 100.0,
    breakdown: 0.0,
    absorbance: 0.0,
    adcValue: 820,
    minutes: 0,
    liquidTop: 'rgba(216, 232, 226, 0.45)',
    liquidBottom: 'rgba(186, 214, 206, 0.58)',
    beamOutOpacity: 0.92,
    summary: 'Plain tap water with untreated paddy straw establishes the 100% baseline calibration.',
  },
  mid: {
    id: 'mid',
    label: 'Mid-Wash (42%)',
    shortLabel: 'Mid-Wash · 42%',
    dot: '#C58B37',
    transmission: 58.0,
    breakdown: 42.0,
    absorbance: 0.237,
    adcValue: 476,
    minutes: 55,
    liquidTop: 'rgba(217, 154, 56, 0.62)',
    liquidBottom: 'rgba(168, 102, 24, 0.78)',
    beamOutOpacity: 0.54,
    summary: 'Na₂CO₃ softens the outer SiO₂ silica crust while HOO⁻ ions initiate phenolic lignin cleavage.',
  },
  digested: {
    id: 'digested',
    label: 'Active Sample (70%)',
    shortLabel: 'Digested · 70%',
    dot: '#6B3A16',
    transmission: 30.0,
    breakdown: 70.0,
    absorbance: 0.523,
    adcValue: 246,
    minutes: 120,
    liquidTop: 'rgba(138, 74, 24, 0.84)',
    liquidBottom: 'rgba(79, 39, 12, 0.94)',
    beamOutOpacity: 0.26,
    summary: 'Dissolved lignin chromophores absorb 405 nm photons; LDR resistance spikes and ADC voltage drops.',
  },
};

export const LED_OPTIONS: {
  id: LedOptionId;
  label: string;
  wavelength: string;
  beamHex: string;
  sensitivityFactor: number;
  note: string;
}[] = [
  {
    id: 'violet405',
    label: '405 nm Violet',
    wavelength: '405 nm',
    beamHex: '#7C6CF6',
    sensitivityFactor: 1.0,
    note: 'Peak lignin chromophore absorption band',
  },
  {
    id: 'blue450',
    label: '450 nm Blue',
    wavelength: '450 nm',
    beamHex: '#3B82F6',
    sensitivityFactor: 0.91,
    note: 'Strong yellow-brown optical attenuation',
  },
  {
    id: 'white',
    label: 'Broad White',
    wavelength: '400–700 nm',
    beamHex: '#E2E8F0',
    sensitivityFactor: 0.78,
    note: 'Accessible broadband colorimeter fallback',
  },
];

export const SHOWCASE_STAGES = [
  {
    id: 'crisis',
    indexLabel: '01',
    kicker: 'Real-World Problem Context · Northern India',
    title: '20 million tons burned.',
    sub: 'Silica crusts and internal lignin take 45–60 days to decay naturally—far longer than the 15-day window to sow winter wheat.',
  },
  {
    id: 'chemistry',
    indexLabel: '02',
    kicker: 'Room-Temperature Alkaline-Peroxide Wash',
    title: 'Cleaving lignin at ambient.',
    sub: 'Washing soda (Na₂CO₃) softens the hard SiO₂ crust while 3% H₂O₂ generates hydroperoxide ions (HOO⁻) that dissolve phenolic bonds.',
  },
  {
    id: 'optics',
    indexLabel: '03',
    kicker: 'EXTC Beer-Lambert Hardware Principle',
    title: 'Quantified by photon loss.',
    sub: 'A 405 nm LED illuminates the cuvette inside a light-tight chamber; a 5 mm LDR and Arduino ADC translate darkening liquor into breakdown percent.',
  },
  {
    id: 'validation',
    indexLabel: '04',
    kicker: 'Empirical Degradation Kinetics · 0–120 Min',
    title: '70% verified breakdown.',
    sub: 'Real-time optical attenuation proves chemical field-sprays accelerate composting without costly laboratory spectrophotometers.',
  },
];

export interface ConstructionPhase {
  id: 'phaseA' | 'phaseB' | 'phaseC';
  label: string;
  title: string;
  duration: string;
  steps: string[];
}

export const CONSTRUCTION_PHASES: ConstructionPhase[] = [
  {
    id: 'phaseA',
    label: 'Phase A · Chemistry',
    title: 'Chemical Formulation',
    duration: '1–2 hr reaction',
    steps: [
      'Dissolve 2 tsp Na₂CO₃ (Washing Soda) in 30 mL clean water inside a 100 mL beaker.',
      'Add 20 mL of 3% Hydrogen Peroxide (H₂O₂) and exactly 1 drop of liquid surfactant.',
      'Submerge 1–2 cm cut dry paddy straw and rest 1–2 hours until liquid turns deep yellowish-brown.',
    ],
  },
  {
    id: 'phaseB',
    label: 'Phase B · Chamber',
    title: 'Optical Enclosure',
    duration: 'Light-tight housing',
    steps: [
      'Line or paint the interior of a small project box matte black to eliminate ambient reflections.',
      'Cut a centered upright slot to seat the flat-sided glass vial or laboratory cuvette.',
      'Pierce two directly opposite apertures for the LED and 5 mm LDR; seal protruding leads with black tape.',
    ],
  },
  {
    id: 'phaseC',
    label: 'Phase C · Wiring',
    title: 'EXTC Circuit Assembly',
    duration: '5V Arduino Uno/Nano',
    steps: [
      'LED Branch: Wire LED anode (+) through a 220 Ω current-limiting resistor to Arduino 5V; cathode (−) to GND.',
      'LDR Divider: Wire one LDR lead to 5V; wire the second lead jointly to Analog Pin A0 and a 10 kΩ resistor to GND.',
      'Connect Arduino via USB at 9600 baud (optional 16x2 I2C LCD or 0.96" OLED on SDA/SCL for standalone readout).',
    ],
  },
];

export interface CircuitNodeInfo {
  id: 'led' | 'cuvette' | 'ldr' | 'arduino';
  title: string;
  role: string;
  spec: string;
  detail: string;
}

export const CIRCUIT_NODES: Record<CircuitNodeInfo['id'], CircuitNodeInfo> = {
  led: {
    id: 'led',
    title: '405 nm LED Emitter',
    role: 'Optical Source · 220 Ω Limiter',
    spec: '5V → 220 Ω → Anode → GND',
    detail: 'Constant-current violet/blue emission maximizes sensitivity to dissolved yellowish-brown lignin chromophores.',
  },
  cuvette: {
    id: 'cuvette',
    title: 'Flat-Sided Glass Cuvette',
    role: 'Reaction Sample Cell · 1–2 cm Path',
    spec: 'Na₂CO₃ + 3% H₂O₂ + Paddy Straw',
    detail: 'Flat optical walls keep path length constant so transmittance obeys Beer-Lambert Law: A = −log₁₀(I / I₀).',
  },
  ldr: {
    id: 'ldr',
    title: '5 mm LDR Voltage Divider',
    role: 'Photodetector · 10 kΩ Pull-Down',
    spec: '5V → LDR → Node A0 → 10 kΩ → GND',
    detail: 'As lignin darkens the liquor, fewer photons reach the LDR, increasing its resistance and lowering voltage at A0.',
  },
  arduino: {
    id: 'arduino',
    title: 'Arduino Uno / Nano ADC',
    role: '10-Bit Signal Processing · 9600 Baud',
    spec: 'Analog Pin A0 · 1 Hz Sampling',
    detail: 'Captures clear-water baseline I₀ on reset, then streams real-time light transmission and breakdown percentage.',
  },
};

export interface BomCategory {
  id: string;
  title: string;
  items: { id: string; name: string; spec: string }[];
}

export const BOM_CATEGORIES: BomCategory[] = [
  {
    id: 'electronics',
    title: '1. Electronics & Hardware (EXTC Setup)',
    items: [
      { id: 'e1', name: 'Arduino Uno or Arduino Nano', spec: '1× with USB cable' },
      { id: 'e2', name: 'Light Dependent Resistor (LDR)', spec: '1× 5 mm photoresistor' },
      { id: 'e3', name: 'Blue / Violet LED (405 nm)', spec: '1× or bright white LED' },
      { id: 'e4', name: '10 kΩ Carbon Film Resistor', spec: '1× LDR voltage divider' },
      { id: 'e5', name: '220 Ω Carbon Film Resistor', spec: '1× LED current limiter' },
      { id: 'e6', name: 'Mini Breadboard', spec: '1× solderless prototype board' },
      { id: 'e7', name: 'Male-to-Male Jumper Wires', spec: '6–8× color-coded leads' },
      { id: 'e8', name: '16×2 I2C LCD or 0.96" OLED', spec: '1× optional local readout' },
      { id: 'e9', name: 'Laptop / PC with Arduino IDE', spec: 'Serial Monitor at 9600 baud' },
    ],
  },
  {
    id: 'optical',
    title: '2. Optical Chamber & Physical Assembly',
    items: [
      { id: 'o1', name: 'Flat-Sided Glass Vials / Cuvettes', spec: '2× (Control + Active Sample)' },
      { id: 'o2', name: 'Light-Tight Project Box', spec: '1× matte-black lined interior' },
      { id: 'o3', name: 'Black Insulation Tape', spec: 'Stray light leak sealing' },
      { id: 'o4', name: 'Precision Cutter, Scissors & Ruler', spec: 'Aperture alignment' },
    ],
  },
  {
    id: 'chemistry',
    title: '3. Chemistry Reagents & Lab Consumables',
    items: [
      { id: 'c1', name: 'Dry Paddy or Wheat Straw', spec: 'Cut into 1–2 cm segments' },
      { id: 'c2', name: 'Washing Soda (Na₂CO₃)', spec: '2–3 tsp (or NaHCO₃)' },
      { id: 'c3', name: 'Hydrogen Peroxide (H₂O₂)', spec: '30–50 mL (3% to 6%)' },
      { id: 'c4', name: 'Liquid Dish Soap Surfactant', spec: '1 drop to lower surface tension' },
      { id: 'c5', name: 'Distilled / Clean Tap Water', spec: '30 mL solvent + control blank' },
      { id: 'c6', name: '100 mL Beakers, Stirring Rod, Pipette & PPE', spec: '2× beakers, gloves, lab apron' },
    ],
  },
];

export const ARDUINO_SKETCH = `const int sensorPin = A0;
int baselineValue = 0; // Calibration value for pure water

void setup() {
  Serial.begin(9600);
  pinMode(sensorPin, INPUT);

  // Allow sensor to stabilize
  delay(1000);

  // Calibrate baseline light intensity through clear water
  baselineValue = analogRead(sensorPin);
  Serial.println("System Calibrated. Ready for sample.");
}

void loop() {
  int currentValue = analogRead(sensorPin);

  // Calculate relative light transmission
  // Lower analogRead means less light hitting the LDR
  float transmission = ((float)currentValue / baselineValue) * 100.0;

  // Calculate breakdown (inversely proportional to transmission)
  float breakdownPercent = 100.0 - transmission;

  // Clamp negative values due to slight baseline fluctuations
  if (breakdownPercent < 0) {
    breakdownPercent = 0;
  }

  // Output telemetry to Serial Monitor
  Serial.print("Light Transmission: ");
  Serial.print(transmission, 1);
  Serial.print("% | Lignin Breakdown: ");
  Serial.print(breakdownPercent, 1);
  Serial.println("%");

  delay(1000); // 1-second sampling rate
}`;

export const DEMO_PROTOCOL = [
  {
    step: '01',
    title: 'Negative Control Calibration',
    detail:
      'Place the flat-sided glass vial containing plain tap water and untreated paddy straw into the matte-black chamber. Press Reset on the Arduino to lock baseline I₀. Show the evaluator: Light Transmission ~100% | Lignin Breakdown 0%.',
  },
  {
    step: '02',
    title: 'Active Digestion Sample Swap',
    detail:
      'Remove the control blank and seat the second vial containing paddy straw steeped for 1–2 hours in the alkaline-peroxide formulation (Na₂CO₃ + 3% H₂O₂ + surfactant), now visibly yellowish-brown.',
  },
  {
    step: '03',
    title: 'Real-Time Optical Attenuation',
    detail:
      'Dissolved lignin chromophores absorb the 405 nm LED photons. LDR resistance rises, the A0 divider voltage drops, and the Serial Monitor updates live to: Light Transmission ~30% | Lignin Breakdown ~70%.',
  },
  {
    step: '04',
    title: 'Field-Scale Engineering Conclusion',
    detail:
      'Demonstrate how this low-cost EXTC optoelectronic model replaces expensive lab spectrophotometers—enabling verifiable chemical sprays that compost paddy stubble within the 15-day sowing window.',
  },
];

export const ATTACHED_PDFS = [
  {
    title: 'Project Requirements & Materials List',
    filename: 'Optoelectronic_Stubble_Digestor_Project_Requirements.pdf',
    href: '/assets/aistudio/Optoelectronic_Stubble_Digestor_Project_Requirements_8d909108.pdf',
    meta: '2 Pages · Ref EXTC-STUBBLE-DIGEST-V1',
  },
  {
    title: 'Smart Agri-Stubble Digestor Technical Manual',
    filename: 'Smart_Agri-Stubble_Digestor_Manual.pdf',
    href: '/assets/aistudio/Smart_Agri-Stubble_Digestor_Manual__1__a1235fa3.pdf',
    meta: '4 Pages · Chemistry, Wiring, Arduino C++ & Live Protocol',
  },
];
