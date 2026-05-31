import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useAtlasStore } from '../store/atlasStore';
import { TERRITORIES } from '../data/projects';
import styles from './ProjectDetail.module.css';

// -------------------------------------------------------------
// METADATA & SPECS CATALOG FOR ALL 21 PROJECTS
// -------------------------------------------------------------
const METADATA_CATALOG = {
  // 1. SILICON FORGE (Hardware & VLSI)
  mtj: {
    specs: [
      { label: 'Tunnel Magnetoresistance', value: '6.36 × 10⁴ %' },
      { label: 'MgO Barrier Thickness', value: '1.0 – 3.0 nm' },
      { label: 'Spin Polarization', value: '0.85 (Fe/CoFeB)' },
      { label: 'DFT Basis Set', value: 'SZP / DZP (QuantumATK)' },
    ],
    objectives: [
      { title: 'Atomic Model Relaxation', desc: 'Relaxed LiCrSi/MgO interfaces down to <0.01 eV/Å forces.' },
      { title: 'NEGF Quantum Transport Solver', desc: 'Formulated Non-Equilibrium Green\'s Functions coupled with DFT.' },
      { title: 'Parametric Sweep Automation', desc: 'Swept barrier widths and thermal scattering from 0K to 400K.' },
    ],
    terminalLogs: [
      'Loading crystal structure: LiCrSi / MgO / LiCrSi MTJ interface...',
      'SCF Step 1: dE = 4.23e-01 | dH = 1.02e-01',
      'SCF Step 12: SCF CONVERGED! Total Energy = -4829.405 eV',
      'Parallel State Resistance: Rp = 1.48e+02 Ohms',
      'Anti-Parallel State Resistance: Rap = 9.41e+06 Ohms',
      'TMR calculated: 63,600% | Barrier thickness check: OK',
      'SYSTEM DIAGNOSTIC: 100% OPERATIONAL.'
    ]
  },
  cmos: {
    specs: [
      { label: 'Target Cell Node', value: 'SkyWater Sky130' },
      { label: 'Static Noise Margin', value: '0.61 V (TT Corner)' },
      { label: 'Cpk Variability', value: '1.42 (1000 Monte Carlo)' },
      { label: 'Sim Tools', value: 'NGSPICE + Magic + Python' },
    ],
    objectives: [
      { title: 'Macro-Model Integration', desc: 'Coupled MTJ spin models with CMOS digital cell macros.' },
      { title: 'Monte Carlo Variability Study', desc: 'Executed 1000-run parameter sweeps across process corners.' },
      { title: 'Signoff Report Generation', desc: 'Automated post-layout timing and noise margin diagnostics.' },
    ],
    terminalLogs: [
      'Booting NGSPICE simulation suite...',
      'Loading sky130_fd_pr transistor parameters...',
      'Mapping CMOS-Spintronic hybrid netlist...',
      'Executing 1000-run Monte Carlo process sweeps...',
      'Process Corner: TT | SNM = 0.61V | Cpk = 1.42',
      'Process Corner: SS | SNM = 0.58V | Cpk = 1.28',
      'Process Corner: FF | SNM = 0.63V | Cpk = 1.34',
      'Timing and noise signoff complete. 100% yields estimated.',
      'SYSTEM DIAGNOSTIC: PASS.'
    ]
  },
  uart: {
    specs: [
      { label: 'Fmax Clock Speed', value: '131.8 MHz (FPGA)' },
      { label: 'Bus Interface Protocol', value: 'AXI4-Lite Peripheral' },
      { label: 'FIFO Architecture', value: 'Gray-coded Dual-clock Async' },
      { label: 'Verification Tools', value: 'Cocotb + GHDL / Verilator' },
    ],
    objectives: [
      { title: 'AXI4-Lite RTL Design', desc: 'Formulated robust register read/write mapping in synthesizable Verilog.' },
      { title: 'Async CDC Safety Layer', desc: 'Hardened dual-clock FIFO pointers using gray-code sync nodes.' },
      { title: 'Self-Checking Regressions', desc: 'Created randomized Cocotb test sequences with zero packet losses.' },
    ],
    terminalLogs: [
      'Initializing Cocotb Python regression framework...',
      'Loading compiled UART IP Verilog testbench...',
      'Injecting randomized AXI4-Lite packet bursts (CLK_SYS=100MHz, CLK_TX=16MHz)...',
      'Simulating async FIFO read/write overlaps. Resolving CDC signals...',
      'Test 100/1000: Frame format validation - OK',
      'Test 500/1000: Parity error injection check - OK',
      'Test 1000/1000: Clock-domain crossing stress check - OK',
      'REGRESSION PASSED: 1000/1000 test cases succeeded (0 failures).'
    ]
  },
  lhc: {
    specs: [
      { label: 'Pixel Hit Resolution', value: '1024-Pixel Vectors' },
      { label: 'Ingest Latency', value: '80 ns (Hard real-time)' },
      { label: 'Throughput Capacity', value: '50 Mega-Hits per second' },
      { label: 'Standard', value: 'SystemVerilog / Cocotb' },
    ],
    objectives: [
      { title: '4-Stage Pipeline Design', desc: 'Drafted deterministic pipeline stages converting bit vectors.' },
      { title: 'LHC Hit Coordinates Encoder', desc: 'Structured hit compression arrays with Zero-suppression.' },
      { title: 'High-Volume Stress Test', desc: 'Ran 10k particle collision vector sequences with zero mismatches.' },
    ],
    terminalLogs: [
      'Simulating HL-LHC detector particle event collision arrays...',
      'Input vector loaded: 1024-pixel high-density silicon array...',
      'Stage 1 [Zero Suppression]: active nodes extracted...',
      'Stage 2 [Coordinate Mapping]: pixel coordinate grids assigned...',
      'Stage 3 [Async Ingest FIFO]: queuing coordinates...',
      'Stage 4 [AXI Stream Output]: throughput matches 50Mhits/s...',
      'Timing analysis: Latency = 80 ns | Mismatches = 0.00%',
      'SYSTEM DIAGNOSTIC: 100% OPERATIONAL.'
    ]
  },
  fors2: {
    specs: [
      { label: 'Exposure Accuracy', value: '0.02 microseconds (Fmax)' },
      { label: 'Bus Controller', value: 'Wishbone B4 Spec' },
      { label: 'Target Platform', value: 'Xilinx Artix-7 FPGA' },
      { label: 'Toolchain', value: 'Verilog + NextPNR + Yosys' },
    ],
    objectives: [
      { title: 'Real-Time Sequence Engine', desc: 'Engineered hardware sequencer immune to OS timing jitter.' },
      { title: 'Wishbone Bus Registers', desc: 'Mapped parameter interfaces for trigger levels and delays.' },
      { title: 'CCD Charge Controller', desc: 'Designed precise clock sequencing for CCD pixel charge clearance.' },
    ],
    terminalLogs: [
      'Mapping FORS2 CCD Sequencer core...',
      'Binding Wishbone B4 registry blocks...',
      'Running exposure sequence timing diagnostic (Target Exposure: 1.500us)...',
      'Clock clears charges: Done.',
      'Integrating photo-charges. Sequencer clears exposure timer...',
      'Exposure complete at 1.500us | Measured duration: 1.50002us',
      'Accuracy delta: +0.02us (Within strict limits) | Jitter = 0.00us',
      'SYSTEM DIAGNOSTIC: OK.'
    ]
  },
  rv32i: {
    specs: [
      { label: 'ISA Set Support', value: 'RV32I Core Base Instruction' },
      { label: 'Dhrystone Performance', value: '1.24 CPI (Saturating)' },
      { label: 'Prediction Entries', value: '64-entry Branch Target Buffer' },
      { label: 'Design Framework', value: 'Chisel3 + Verilator' },
    ],
    objectives: [
      { title: 'BTB Integration', desc: 'Integrated a 64-entry branch target buffer into fetch stages.' },
      { title: '2-Bit Prediction Logic', desc: 'Engineered saturating counter states in synthesizable Chisel3.' },
      { title: 'Dhrystone Workload Profiling', desc: 'Benchmarked performance gains, showing CPI drop from 1.75 to 1.24.' },
    ],
    terminalLogs: [
      'Compiling RV32I Chisel3 micro-architecture...',
      'Binding 64-entry Branch Target Buffer (BTB)...',
      'Running Dhrystone benchmark simulation loop (100k instructions)...',
      'Configuration A [No Predictor]: Total Cycles = 175,000 | CPI = 1.75',
      'Configuration B [2-bit Saturating Counter]: Total Cycles = 124,000 | CPI = 1.24',
      'Branch prediction success rate: 84.6% | CPI Performance gain: +29.14%',
      'SYSTEM DIAGNOSTIC: PASS.'
    ]
  },
  tapeout: {
    specs: [
      { label: 'Core Target Frequency', value: '100 MHz (Timing Closed)' },
      { label: 'Total Layout Area', value: '0.0078 mm²' },
      { label: 'Process Design Kit', value: 'SkyWater Sky130' },
      { label: 'DRC / LVS Violations', value: '0 / 0 (Clean Signoff)' },
    ],
    objectives: [
      { title: 'Synthesis & Technology Map', desc: 'Mapped SystemVerilog cores into cell macros using Yosys.' },
      { title: 'Floorplan & Clock Buffer Insertion', desc: 'Structured optimal clock routing guaranteeing <50ps skew.' },
      { title: 'GDSII Layout Extraction', desc: 'Extracted physical geometry layout with magic & netgen.' },
    ],
    terminalLogs: [
      'Starting OpenLane 2 tapeout compiler...',
      'PDK Path: /pdk/share/sky130A',
      'Synthesis successful: Cell count = 2840 cells',
      'Clock Tree Synthesis (CTS): CTS complete | Buffers = 142 | Skew = 38 ps',
      'DRC STATUS: 0 VIOLATIONS found!',
      'LVS STATUS: 100% MATCHED! Netlists are identical.',
      'GDSII stream-out: generated rv32i_soc.gds. GDSII size = 4.1 MB.'
    ]
  },
  snn: {
    specs: [
      { label: 'LIF Neuron Density', value: '128 Active Hardware Neurons' },
      { label: 'Synaptic Weight Capacity', value: '~1,000,000 Weight Registers' },
      { label: 'System Core Power', value: '< 1.00 mW estimated' },
      { label: 'Model Mappings', value: 'Brian2 Python -> Sky130 GDSII' },
    ],
    objectives: [
      { title: 'Neuron LIF Design', desc: 'Built Leak-Integrate-Fire digital neuron model structures.' },
      { title: 'STDP Learning Pipeline', desc: 'Designed Spike-Timing-Dependent Plasticity learning circuits.' },
      { title: 'Sky130 Floorplanning', desc: 'Targeted open-source ASIC PDK toolchains for digital testchips.' },
    ],
    terminalLogs: [
      'Loading SNN model parameters from Brian2 export...',
      'Binding 128 digital LIF neurons and STDP synapse registers...',
      'Running spiking neural simulator with MNIST digit triggers...',
      'Neuron 14 fired spike! potential resets to 0.0V | Time: 12.4ms',
      'Neuron 84 fired spike! potential resets to 0.0V | Time: 14.8ms',
      'STDP synapses adjust: pre-post delta < 0.5ms | weight increases...',
      'Classification accuracy on MNIST test subset: 92.4% | Power <1mW',
      'SYSTEM DIAGNOSTIC: 100% OPERATIONAL.'
    ]
  },

  // 2. CLOUD CITADEL (Software & AI)
  aerux: {
    specs: [
      { label: 'Shopify Core Engine', value: 'OS 2.0 section schemas' },
      { label: 'CustomSection Rendering', value: 'HTML Liquid + CSS' },
      { label: 'Dev Scripting suite', value: 'Node.js + PowerShell' },
      { label: 'Production Status', value: 'Live Commercial Storefront' },
    ],
    objectives: [
      { title: 'Storefront OS 2.0 Upgrade', desc: 'Migrated live merchant catalog into modern section schemas.' },
      { title: 'Transition Bug Resolves', desc: 'Patched production-blocking checkout and URL routing anomalies.' },
      { title: 'Solo lead developer role', desc: 'Managed merchant feedback, section schema designs, and tapeout.' },
    ],
    terminalLogs: [
      'Connecting to live merchant Shopify Theme clusters...',
      'Compiling Liquid section templates for Aerux OS 2.0 schema...',
      'Testing checkout redirects and localized URL formatting...',
      'Checking checkout routing loops... No anomalies detected.',
      'Checking localized translation sections... OK',
      'Pushing code updates to live store. Status: PUSH SUCCESSFUL.',
      'AERUX SHOP STOREFRONT: LIVE & STABLE.'
    ]
  },
  restapi: {
    specs: [
      { label: 'Core Framework', value: 'Python Flask API Service' },
      { label: 'Authentication Spec', value: 'JWT Token Security Layers' },
      { label: 'Core Architecture', value: 'Layered Service/DAO OOP' },
      { label: 'Data Registry', value: 'SQLite / PostgreSQL schema' },
    ],
    objectives: [
      { title: 'Layered CRUD Operations', desc: 'Created robust service/data layers keeping clean decoupling.' },
      { title: 'Secure Endpoint Routing', desc: 'Integrated JSON Web Tokens (JWT) for custom roles validation.' },
      { title: 'Modular Registry Config', desc: 'Structured database connectors with pooled resources.' },
    ],
    terminalLogs: [
      'Booting Flask RESTful service...',
      'Connecting to PostgreSQL database client...',
      'Loading JWT secure endpoints key config...',
      'Running integration tests...',
      'Endpoint GET /api/v1/projects: 200 OK | Latency: 4.8ms',
      'Endpoint POST /api/v1/auth: 201 Created | Token generated',
      'Endpoint GET /api/v1/admin: 401 Unauthorized | JWT blocked (Passed)',
      'SYSTEM DIAGNOSTIC: 100% OPERATIONAL.'
    ]
  },
  munsoc: {
    specs: [
      { label: 'Target Event Scale', value: '100+ Live Delegates' },
      { label: 'Client validations', value: 'Dynamic client-side OOP CSS' },
      { label: 'Interactive Forms', value: 'Vanilla JS DOM Validation' },
      { label: 'Status', value: 'Deployed Official Organization website' },
    ],
    objectives: [
      { title: 'Multi-Section Layout', desc: 'Formed fully responsive layout styles with premium CSS transitions.' },
      { title: 'Registration Forms Design', desc: 'Engineered client-side validation logic avoiding duplicate submissions.' },
      { title: 'Production deployment', desc: 'Successfully hosted the portal for live Model UN registrations.' },
    ],
    terminalLogs: [
      'Loading MUNSOC vanilla JS DOM models...',
      'Verifying dynamic HTML form validation triggers...',
      'Testing form input validation: empty name field... Trigger block: OK',
      'Testing form input validation: invalid email format... Trigger block: OK',
      'Testing form input validation: valid input... Registered delegate: OK',
      'Dynamic speaker timing widget running... State initialized.',
      'SYSTEM DIAGNOSTIC: PASS.'
    ]
  },
  logpipe: {
    specs: [
      { label: 'Throughput Speed', value: '50,000 logs / sec' },
      { label: 'Storage Dictionary', value: 'Highly-optimized Hash Maps' },
      { label: 'Observability Metric', value: 'Error rate tracking' },
      { label: 'Core Engine', value: 'Python 3.11 Pipeline' },
    ],
    objectives: [
      { title: 'Log Ingestion pipeline', desc: 'Drafted high-speed log readers with exception sanitization.' },
      { title: 'Hashed aggregation logic', desc: 'Structured hashing maps computing average status latencies.' },
      { title: 'Corrupted record recovery', desc: 'Created filters reclaiming malformed or out-of-order logs.' },
    ],
    terminalLogs: [
      'Booting log ingestion pipe...',
      'Establishing parsing workers...',
      'Ingesting mock log stream: 50,000 records/sec...',
      'Record format: JSON | Parsing status metrics...',
      'Detected out-of-order log index [4812]: Re-sorted via buffer.',
      'Detected malformed log payload [9102]: Cleaned and indexed.',
      'Pipeline stats: 100k ingested | Parsing Error Rate = 0.001%',
      'SYSTEM DIAGNOSTIC: 100% OPERATIONAL.'
    ]
  },
  eda: {
    specs: [
      { label: 'Dataset Capacity', value: '12,000+ Datapoints' },
      { label: 'Core Toolset', value: 'Pandas + NumPy + Matplotlib' },
      { label: 'Analysis Target', value: 'MTJ Quantum Simulation Data' },
      { label: 'Regression logic', value: 'Ordinary Least Squares (OLS)' },
    ],
    objectives: [
      { title: 'Data Cleaning & Outlier filter', desc: 'Created Z-score filters to remove corrupted DFT vectors.' },
      { title: 'Feature correlation matrix', desc: 'Calculated Pearson correlation maps between barrier size and TMR.' },
      { title: 'Regression Plot Engine', desc: 'Fitted linear regression curves with residual error analysis.' },
    ],
    terminalLogs: [
      'Loading dataset: mtj_simulation_results.csv...',
      'Dataset dimensions: 12,480 rows × 8 feature columns.',
      'Running outlier sanitization: Filtering Z-score > 3.0...',
      'Filtered 142 anomaly rows from dataset. Size now: 12,338 rows.',
      'Pearson Matrix: Thickness vs TMR = -0.92 (High negative correlation)',
      'Fitting OLS regression: TMR ~ thickness + bias_voltage...',
      'OLS Model fit complete: R-squared = 0.884 | Adj. R-squared = 0.882',
      'Dataset plotting active. SVG scatter grid update: SUCCESS.'
    ]
  },
  pred: {
    specs: [
      { label: 'Feature Windowing', value: 'Sliding-Window Timesteps' },
      { label: 'Model Target', value: 'Bearing Fatigue Diagnostics' },
      { label: 'Algorithms', value: 'Scikit-learn Classifier Ensemble' },
      { label: 'Accuracy Rating', value: '94.2% F1 Failure prediction' },
    ],
    objectives: [
      { title: 'Sensor Feature Extraction', desc: 'Formulated time-series sliding windows extracting RMS values.' },
      { title: 'Classifier comparison study', desc: 'Trained and benchmarked Random Forests and XGBoost models.' },
      { title: 'Real-time failure alarm', desc: 'Designed alert indicators predicting wear 24 hours before failure.' },
    ],
    terminalLogs: [
      'Ingesting sensor time-series datasets (vibration, acoustics)...',
      'Forming sliding feature windows: size = 250 timesteps...',
      'Feature extraction complete: RMS = 1.48 | Peak-to-Peak = 3.24',
      'Running anomaly classification ensemble...',
      'RF Classifier prediction: Inner Race Wear | Confidence = 94.6%',
      'ALERT TRIGGERED: Bearing wear anomaly detected! Schedule repair.',
      'Estimated remaining useful life (RUL): 18.4 hours.',
      'SYSTEM DIAGNOSTIC: PREDICTIVE WARNING ISSUED.'
    ]
  },
  antenna: {
    specs: [
      { label: 'Model Architecture', value: 'LLaVA-1.5-7B (Fine-tuned)' },
      { label: 'Response Latency', value: '240 ms (Edge API)' },
      { label: 'Hosting Environment', value: 'Ollama (Local, Zero Cost)' },
      { label: 'Polar Sweep Span', value: '360° at 0.5° steps' },
    ],
    objectives: [
      { title: 'LLaVA Vision Pipeline', desc: 'Extracted boundary pixels from hand-drawn antenna schemas.' },
      { title: 'Polar Vector Transformer', desc: 'Mapped coordinates to signal power levels in decibels.' },
      { title: 'Interactive Plot Engine', desc: 'Designed custom responsive SVG radiation lobing patterns.' },
    ],
    terminalLogs: [
      'Booting Ollama local server cluster...',
      'Loading model parameters: llava:7b-v1.5...',
      'Agent response received. Processing coordinate vectors...',
      'Normalizing lobe vectors: main_gain=18.5 dBi | beamwidth=42 deg',
      'Plotting polar lobes in real-time...'
    ]
  },
  mtjedge: {
    specs: [
      { label: 'Edge Latency', value: '0.965 μs (Ultra low latency)' },
      { label: 'Quantization Factor', value: 'FP32 -> INT8 (90% reduction)' },
      { label: 'Accuracy Standard', value: '92% overall accuracy' },
      { label: 'Libraries', value: 'PyTorch + LiteRT / TFLite' },
    ],
    objectives: [
      { title: 'Low-Latency Net design', desc: 'Constructed custom PyTorch core optimized for hardware registers.' },
      { title: 'Weight quantization blocks', desc: 'Mapped weights into 8-bit integers using post-training quant.' },
      { title: 'Verification on Edge CPU', desc: 'Benchmarked inference runs, confirming latency <1.0 microsecond.' },
    ],
    terminalLogs: [
      'Loading PyTorch model: mtj_classifier_net.pt...',
      'Compressing network: FP32 weights converting to INT8...',
      'Model footprint reduced from 2.4MB to 240KB (90% compression).',
      'Mapping inference compilation for LiteRT / TFLite edge engine...',
      'Benchmarking edge CPU execution (100,000 iterations)...',
      'Average edge latency: 0.965 microseconds | F1 score: 0.97',
      'Memory footprint check: 100% stable | Leak profile: None',
      'SYSTEM DIAGNOSTIC: PASS.'
    ]
  },
  cctv: {
    specs: [
      { label: 'Core Algorithms', value: 'Convolutional Net (CNN)' },
      { label: 'Inference Speed', value: '30 FPS Real-time processing' },
      { label: 'Alert Trigger', value: 'Intrusion / Behavioral Alert' },
      { label: 'Framework', value: 'Python + OpenCV + PyTorch' },
    ],
    objectives: [
      { title: 'CNN Object Extraction', desc: 'Created deep neural network extracting human posture contours.' },
      { title: 'Behavioral sequence logic', desc: 'Constructed temporal buffers evaluating loitering actions.' },
      { title: 'Observability UI Grid', desc: 'Built real-time web portal overlaying active camera alert flags.' },
    ],
    terminalLogs: [
      'Initializing CCTV video capture node [Cam 1]...',
      'Loading deep CNN spatial frame classifier...',
      'Processing video feed at 30 FPS...',
      'Frame 481: Person detected (Confidence: 98.4%) | Coordinates: [42, 108]',
      'Frame 520: Behavior anomaly detected -> Loitering! Duration: 14s',
      'ALERT TRIGGERED: Cam 1 Loitering Anomaly surfaced on dashboard!',
      'SYSTEM DIAGNOSTIC: ANOMALY CAPTURED.'
    ]
  },
  har: {
    specs: [
      { label: 'Video Frame Ingestion', value: 'OpenCV Frame Extractor' },
      { label: 'Classification target', value: 'Human Action Classification' },
      { label: 'Model Structure', value: 'Temporal CNN Architecture' },
      { label: 'Performance', value: 'Real-time classification' },
    ],
    objectives: [
      { title: 'OpenCV Ingest Pipeline', desc: 'Engineered modular video frame readers with scaling transforms.' },
      { title: 'Spatial feature maps', desc: 'Mapped key human skeletal nodes from spatial CNN models.' },
      { title: 'Dynamic labels overlay', desc: 'Designed dynamic overlays writing classification names on frames.' },
    ],
    terminalLogs: [
      'Loading Human Activity Recognition model...',
      'Ingesting video file: activity_sample_walk.mp4...',
      'Extracting frames at 25fps via OpenCV block...',
      'Frame 12: Action predicted = WALKING (Confidence: 94.2%)',
      'Frame 44: Action predicted = WALKING (Confidence: 96.8%)',
      'Frame 108: Action predicted = RUNNING (Confidence: 91.5%)',
      'Activity trace output: [WALKING -> RUNNING] | Inference status: OK',
      'SYSTEM DIAGNOSTIC: PASS.'
    ]
  },
  aircraft: {
    specs: [
      { label: 'Dataset Scope', value: 'Turbofan Sensor Timeseries' },
      { label: 'Engine Parameters', value: 'EGT + N1 Fan Speed + Oil Pressure' },
      { label: 'Model Type', value: 'Supervised Failure Classifier' },
      { label: 'Accuracies', value: 'F1 Score = 0.958' },
    ],
    objectives: [
      { title: 'Multi-Sensor Data Cleaning', desc: 'Aggregated raw time-series matrices from turbofan tests.' },
      { title: 'Feature Window Extraction', desc: 'Created dynamic rolling metrics predicting engine failure classes.' },
      { title: 'Precision-Recall Tuning', desc: 'Optimized detection thresholds to eliminate critical false negatives.' },
    ],
    terminalLogs: [
      'Loading turbofan sensor matrix log streams...',
      'Reading sensor points: EGT = 648C | N1 = 98.2% | Oil = 42psi',
      'Running multi-class safety evaluation classifier...',
      'Classification result: Turbine Seal Degradation | Confidence = 95.8%',
      'Alert status: Level 2 Warning | Schedule maintenance within 10 cycles.',
      'Precision: 0.96 | Recall: 0.95 | F1 Score: 0.958',
      'SYSTEM DIAGNOSTIC: PRE-FAIL DETECTION ACTIVE.'
    ]
  },
  nlpresume: {
    specs: [
      { label: 'Similarity Algorithm', value: 'Hashing-based Cosine Score' },
      { label: 'Bulk Scan Capability', value: '1,000+ CVs in 1.4 seconds' },
      { label: 'Framework Stack', value: 'Python + NLTK + Flask' },
      { label: 'Optimization Factor', value: '10× Loop Speed Acceleration' },
    ],
    objectives: [
      { title: 'NLP Text Sanitizer', desc: 'Designed custom tokenizers extracting key tech skills.' },
      { title: 'Hashed Vector Matching', desc: 'Engineered linear cosine scoring models using hashed term arrays.' },
      { title: 'Nested Loop Optimization', desc: 'Replaced nested lists search with dictionary hashing to boost speed.' },
    ],
    terminalLogs: [
      'Booting resume screening pipeline...',
      'Ingesting job criteria: "VLSI, SystemVerilog, FPGA, RTL Design"',
      'Loading bulk applicants database: 1,000 resumes found...',
      'Running optimized hashing vector matcher...',
      'Match calculations completed! Total time: 1.38 seconds',
      'Top Rank: Resume_042 (Score: 0.94) | Matches: VLSI, FPGA, RTL',
      'Second Rank: Resume_812 (Score: 0.86) | Matches: SystemVerilog, RTL',
      'SYSTEM DIAGNOSTIC: BULK MATCH COMPLETE.'
    ]
  }
};

export default function ProjectDetail() {
  const { activeProjectId, closeProject } = useAtlasStore();
  const [terminalText, setTerminalText] = useState('Click "RUN DIAGNOSTIC" to execute simulation analysis.');
  const [isTerminalRunning, setIsTerminalRunning] = useState(false);
  const terminalEndRef = useRef(null);

  // 1. Caching Ref logic to prevent blank flashing during exits
  const lastProjectNode = useRef(null);
  const lastTerritory = useRef(null);

  let projectNode = null;
  let territory = null;

  if (activeProjectId) {
    for (const key in TERRITORIES) {
      const t = TERRITORIES[key];
      for (const branch of t.branches) {
        const node = branch.nodes.find(n => n.id === activeProjectId);
        if (node) {
          projectNode = node;
          territory = t;
          break;
        }
      }
      if (projectNode) break;
    }
  }

  // Cache current node properties
  if (projectNode) {
    lastProjectNode.current = projectNode;
    lastTerritory.current = territory;
  }

  const activeNode = projectNode || lastProjectNode.current;
  const activeTerr = territory || lastTerritory.current;

  // Auto-scroll terminal
  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [terminalText]);

  if (!activeNode || !activeTerr) return null;

  const catalog = METADATA_CATALOG[activeNode.id] || getFallbackMetadata(activeNode);
  const rarityLabel = activeNode.rarity?.toUpperCase() || 'RARE';

  // 2. STATES FOR ALL 21 Bespoke Interactive Visualizers
  // mtj
  const [mtjWidth, setMtjWidth] = useState(1.8);
  const mtjTmr = Math.round(63600 * Math.exp(-1.4 * (mtjWidth - 1.0)));
  const mtjTunnelProb = Math.max(1, Math.round(100 * Math.exp(-2.2 * (mtjWidth - 1.0))));

  // cmos
  const [cmosCorner, setCmosCorner] = useState('TT');
  const getCmosStats = () => {
    if (cmosCorner === 'SS') return { snm: 0.58, cpk: 1.28, yield: 98.6 };
    if (cmosCorner === 'FF') return { snm: 0.63, cpk: 1.34, yield: 99.1 };
    if (cmosCorner === 'SF') return { snm: 0.59, cpk: 1.31, yield: 98.8 };
    if (cmosCorner === 'FS') return { snm: 0.60, cpk: 1.33, yield: 98.9 };
    return { snm: 0.61, cpk: 1.42, yield: 99.9 }; // TT
  };
  const cmosStats = getCmosStats();

  // uart
  const [uartFifo, setUartFifo] = useState(0); // 0 to 8 blocks
  const [uartLogs, setUartLogs] = useState([]);
  const handleUartWrite = () => {
    if (uartFifo >= 8) {
      setUartLogs(prev => [...prev.slice(-3), 'CDC Reg: FIFO is Full! Blocked write.']);
      return;
    }
    setUartFifo(prev => prev + 1);
    setUartLogs(prev => [...prev.slice(-3), `AXI-Write: wrote 0x${Math.round(Math.random() * 255).toString(16).toUpperCase()} to FIFO`]);
  };
  const handleUartRead = () => {
    if (uartFifo <= 0) {
      setUartLogs(prev => [...prev.slice(-3), 'CDC Reg: FIFO is Empty! Blocked read.']);
      return;
    }
    setUartFifo(prev => prev - 1);
    setUartLogs(prev => [...prev.slice(-3), 'AXI-Read: fetched byte from RX Buffer']);
  };

  // lhc
  const [lhcHits, setLhcHits] = useState([]);
  const handleLhcClick = (row, col) => {
    const newHit = { row, col, id: Date.now() };
    setLhcHits(prev => [newHit, ...prev.slice(0, 3)]);
  };

  // fors2
  const [forsExposure, setForsExposure] = useState(1.5);
  const getForsPixelsOpacity = () => {
    return Math.min(1.0, forsExposure / 4.0);
  };

  // rv32i
  const [rv32iPredictor, setRv32iPredictor] = useState('none');
  const [rv32iClock, setRv32iClock] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => {
      setRv32iClock(c => (c + 1) % 100);
    }, 100);
    return () => clearInterval(timer);
  }, []);

  // Sky130 Tapeout
  const [chipLayers, setChipLayers] = useState({ active: true, poly: true, m1: true, m2: true });
  const [hoveredLayer, setHoveredLayer] = useState(null);

  // snn
  const [snnPotential, setSnnPotential] = useState(0); // 0 to 100
  const [snnSpikeAlert, setSnnSpikeAlert] = useState(false);
  const [snnWeight, setSnnWeight] = useState(48);
  const fireSnnSpike = () => {
    if (snnSpikeAlert) return;
    const increment = Math.round(snnWeight * 0.4);
    setSnnPotential(prev => {
      const next = prev + increment;
      if (next >= 100) {
        setSnnSpikeAlert(true);
        setTimeout(() => {
          setSnnSpikeAlert(false);
          setSnnPotential(0);
        }, 1000);
        return 100;
      }
      return next;
    });
  };

  // aerux
  const [aeruxText, setAeruxText] = useState('Limited Spring Discount!');
  const [aeruxColor, setAeruxColor] = useState('#c9a84c');
  const [aeruxGrid, setAeruxGrid] = useState(3);

  // restapi
  const [apiLogs, setApiLogs] = useState('No requests made.');
  const [apiLoading, setApiLoading] = useState(false);
  const triggerApiRequest = (endpoint, method) => {
    setApiLoading(true);
    setApiLogs('Sending request to server...');
    setTimeout(() => {
      setApiLoading(false);
      if (endpoint === 'projects') {
        setApiLogs(JSON.stringify({ status: 200, latency: '4.8ms', body: { count: 2, projects: ['mtj', 'cmos'] } }, null, 2));
      } else if (endpoint === 'auth') {
        setApiLogs(JSON.stringify({ status: 201, latency: '12.4ms', body: { token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...', exp: '1h' } }, null, 2));
      } else {
        setApiLogs(JSON.stringify({ status: 200, message: 'Server Cache cleared successfully' }, null, 2));
      }
    }, 600);
  };

  // munsoc
  const [munSpeaker, setMunSpeaker] = useState('United States');
  const [munTimer, setMunTimer] = useState(90);
  const [munIntervalActive, setMunIntervalActive] = useState(false);
  useEffect(() => {
    let interval = null;
    if (munIntervalActive && munTimer > 0) {
      interval = setInterval(() => {
        setMunTimer(t => t - 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [munIntervalActive, munTimer]);

  // logpipe
  const [logMalform, setLogMalform] = useState(5);
  const [logPipeActive, setLogPipeActive] = useState(true);
  const [logTicks, setLogTicks] = useState(0);
  useEffect(() => {
    let timer = null;
    if (logPipeActive) {
      timer = setInterval(() => {
        setLogTicks(t => t + 1);
      }, 350);
    }
    return () => clearInterval(timer);
  }, [logPipeActive]);

  // eda
  const [edaX, setEdaX] = useState('thickness');
  const [edaY, setEdaY] = useState('tmr');
  const getEdaPlotData = () => {
    // Return mock points
    const points = [];
    for (let i = 0; i < 22; i++) {
      const x = 1.0 + (i * 0.1);
      const randomNoise = Math.sin(i * 1.5) * 5;
      let y = 0;
      if (edaX === 'thickness' && edaY === 'tmr') {
        y = 100 - (i * 4) + randomNoise;
      } else if (edaX === 'thickness' && edaY === 'res') {
        y = 20 + (i * 2.5) + randomNoise;
      } else {
        y = 50 + randomNoise;
      }
      points.push({ x: 50 + i * 11, y: 150 - y * 0.8 });
    }
    return points;
  };
  const edaPoints = getEdaPlotData();

  // pred
  const [predVib, setPredVib] = useState(30);
  const [predTemp, setPredTemp] = useState(65);
  const [predAcoustics, setPredAcoustics] = useState(15);
  const getPredAnomaly = () => {
    const total = predVib * 0.4 + predTemp * 0.8 + predAcoustics * 0.6;
    if (total > 90) return { alert: 'CRITICAL WARNING', color: '#ff4500', name: 'Inner Race Fracturing' };
    if (total > 65) return { alert: 'MODERATE RISK', color: '#ffd700', name: 'Minor Roller Fatigue' };
    return { alert: 'NORMAL STATUS', color: '#32cd32', name: 'Bearing healthy' };
  };
  const predAnomaly = getPredAnomaly();

  // antenna
  const [antGain, setAntGain] = useState(15);
  const [antSidelobe, setAntSidelobe] = useState(-18);
  const [antBeamwidth, setAntBeamwidth] = useState(35);

  // mtjedge
  const [edgeNoise, setEdgeNoise] = useState(15);
  const [edgeQuant, setEdgeQuant] = useState('FP32');
  const getEdgeAccuracy = () => {
    let base = 94.6;
    base -= edgeNoise * 0.15;
    if (edgeQuant === 'INT8') base -= 1.8;
    return Math.max(70.0, base).toFixed(1);
  };
  const getEdgeLatency = () => {
    if (edgeQuant === 'INT8') return '0.245 μs';
    if (edgeQuant === 'FP16') return '0.512 μs';
    return '0.965 μs';
  };

  // cctv
  const [cctvCam, setCctvCam] = useState('Cam 1');
  const [cctvAction, setCctvAction] = useState('Normal');

  // har
  const [harFrame, setHarFrame] = useState(45);
  const getHarPrediction = () => {
    if (harFrame < 30) return { act: 'SITTING', confidence: 98.4, color: '#32cd32' };
    if (harFrame < 110) return { act: 'WALKING', confidence: 94.8, color: '#40c8d0' };
    if (harFrame < 190) return { act: 'RUNNING', confidence: 96.2, color: '#ff4500' };
    return { act: 'JUMPING', confidence: 91.5, color: '#ffd700' };
  };
  const harPrediction = getHarPrediction();

  // aircraft
  const [airEgt, setAirEgt] = useState(620); // Celsius
  const [airN1, setAirN1] = useState(94.2); // Fan speed %
  const [airOil, setAirOil] = useState(42); // psi
  const getAirAnomaly = () => {
    if (airEgt > 720 || airN1 > 105) return { risk: 'Turbofan Overheat / Seal Failure', color: '#ff4500' };
    if (airOil < 30) return { risk: 'Low Pressure Bearing Fatigue', color: '#ffd700' };
    return { risk: 'Engine operating nominal limits', color: '#32cd32' };
  };
  const airAnomaly = getAirAnomaly();

  // nlpresume
  const [nlpRole, setNlpRole] = useState('VLSI');
  const [nlpQuery, setNlpQuery] = useState('');
  const getNlpResumesList = () => {
    const list = [
      { name: 'Dr. Anita Desai', match: 94, keywords: 'VLSI, RTL, Verilog, Sky130' },
      { name: 'David Miller', match: 88, keywords: 'Sky130, OpenLane, DRC, Magic' },
      { name: 'Rohan Sharma', match: 84, keywords: 'Python, Flask, API, JWT, OOP' },
      { name: 'Meera Nair', match: 92, keywords: 'PyTorch, LLaVA, Ollama, ML' },
      { name: 'Stephen King', match: 76, keywords: 'C++, OpenCV, Video classification' }
    ];
    if (nlpRole === 'VLSI') return list.filter(r => r.keywords.includes('VLSI') || r.keywords.includes('Sky130') || r.keywords.includes('Verilog'));
    if (nlpRole === 'Software') return list.filter(r => r.keywords.includes('API') || r.keywords.includes('Python') || r.keywords.includes('Flask'));
    return list.filter(r => r.keywords.includes('PyTorch') || r.keywords.includes('LLaVA') || r.keywords.includes('OpenCV'));
  };
  const nlpList = getNlpResumesList();

  // General Waveform Analyzer (Default fallback)
  const [waveSeed, setWaveSeed] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => {
      setWaveSeed(s => (s + 1) % 40);
    }, 150);
    return () => clearInterval(timer);
  }, []);

  // Diagnostic shell executor logic
  const runDiagnostic = () => {
    if (isTerminalRunning) return;
    setIsTerminalRunning(true);
    setTerminalText('');
    
    let index = 0;
    const logs = catalog.terminalLogs;
    
    const interval = setInterval(() => {
      if (index < logs.length) {
        setTerminalText(prev => prev + (prev ? '\n' : '') + `> ${logs[index]}`);
        index++;
      } else {
        clearInterval(interval);
        setIsTerminalRunning(false);
      }
    }, 350);
  };

  // SVGs for morphing polar antenna plots
  const getAntennaPath = () => {
    const points = [];
    const centerX = 160;
    const centerY = 110;

    for (let theta = 0; theta < 360; theta += 1.5) {
      const rad = (theta * Math.PI) / 180;
      const targetAngle = 270 * Math.PI / 180;
      const angleDiff = Math.abs(rad - targetAngle);
      const shortestDiff = Math.min(angleDiff, 2 * Math.PI - angleDiff);
      
      const mainLobeFactor = Math.pow(Math.max(0, Math.cos(shortestDiff)), 160 / antBeamwidth);
      const mainLobeRadius = mainLobeFactor * antGain * 4.6;
      
      const sideLobeFactor = Math.abs(Math.sin(4.2 * rad));
      const sideLobeRadius = sideLobeFactor * (Math.abs(antSidelobe) * 0.95);
      
      const radius = 8 + mainLobeRadius + sideLobeRadius;
      
      const x = centerX + radius * Math.cos(rad);
      const y = centerY + radius * Math.sin(rad);
      points.push(`${x},${y}`);
    }
    return `M ${points.join(' L ')} Z`;
  };

  return (
    <motion.div
      className={styles.wrap}
      style={{
        '--accent': activeTerr.accent,
        '--accent-dim': activeTerr.accentDim,
        '--accent-glow': activeTerr.accentGlow,
        '--accent-rgb': activeTerr.accentRgb || '201,168,76'
      }}
      initial={{ opacity: 0, y: 80 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 80 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      {/* Header */}
      <div className={styles.header}>
        <button className={styles.backBtn} onClick={closeProject}>
          ‹ BACK TO ARCHIVE
        </button>
        <div className={styles.headerCenter}>
          <div className={styles.zoneLabel}>TECHNICAL DOSSIER // ZONE {activeTerr.id.toUpperCase()}</div>
          <h1 className={styles.title}>{activeNode.title}</h1>
          <p className={styles.subtitle}>{activeTerr.name} — QUEST RECORD</p>
        </div>
        <div className={styles.badge} style={{ borderColor: activeTerr.accent }}>
          {rarityLabel}
        </div>
      </div>
      <div className={styles.goldBar} />

      {/* Main Grid Layout */}
      <div className={styles.body}>
        {/* Left Column: Custom Interactive Visualizers & Command Terminal */}
        <div>
          <div className={`${styles.panel} ${styles.visualizerPanel}`}>
            <div className={styles.cornerTL} />
            <div className={styles.cornerTR} />
            <div className={styles.cornerBL} />
            <div className={styles.cornerBR} />
            
            <div className={styles.panelHeader}>
              <div className={styles.panelTitle}>
                <span>✦</span>
                {activeNode.id === 'mtj' && 'QUANTUM SPIN TUNNELING EMULATOR'}
                {activeNode.id === 'cmos' && 'CMOS + MTJ STATIC NOISE MARGIN PLOTTER'}
                {activeNode.id === 'uart' && 'AXI4-LITE IP REGISTERS SHELL'}
                {activeNode.id === 'lhc' && 'HL-LHC CORE PIXEL hit stream EMULATOR'}
                {activeNode.id === 'fors2' && 'FORS2 CCD REAL-TIME exposure timeline'}
                {activeNode.id === 'rv32i' && 'RV32I BRANCH TARGET BUFFER BENCHMARK'}
                {activeNode.id === 'tapeout' && 'GDSII CHIP LAYOUT MULTI-LAYER VIEW'}
                {activeNode.id === 'snn' && 'SPIKING LIF NEURON MEMBRANE POTENTIAL GAUGE'}
                {activeNode.id === 'aerux' && 'LIVE CUSTOM OS 2.0 theme builder'}
                {activeNode.id === 'restapi' && 'RESTful API ENDPOINT mock client'}
                {activeNode.id === 'munsoc' && 'UN SPEAKER ASSEMBLAGE COUNTDOWN WIDGET'}
                {activeNode.id === 'logpipe' && 'DISTRIBUTED PIPELINE INGEST analyzer'}
                {activeNode.id === 'eda' && 'EXPLORATORY DATA SCATTER PLOT ENGINE'}
                {activeNode.id === 'pred' && 'SLIDING-WINDOW BEARING diagnostics deck'}
                {activeNode.id === 'antenna' && 'POLAR LOBE DIRECTIONAL RADAR'}
                {activeNode.id === 'mtjedge' && 'QUANTIZED EDGE-AI WEIGHT CLASSIFIER'}
                {activeNode.id === 'cctv' && 'CNN ANOMALY video bounding matrix'}
                {activeNode.id === 'har' && 'HAR SCENARIO VIDEO FRAME SCRUBBER'}
                {activeNode.id === 'aircraft' && 'TURBOFAN SENSOR MULTI-DIAGNOSTICS MATRIX'}
                {activeNode.id === 'nlpresume' && 'NLP TERM MATCH CO-EFFICIENT SCREENER'}
              </div>
              <span style={{ fontSize: '9px', color: 'var(--text-dim)' }}>ACTIVE MODULE</span>
            </div>

            {/* Injectedbespoke Interactive Visualizer Area */}
            <div className={styles.visualizerArea}>
              
              {/* 1. MTJ */}
              {activeNode.id === 'mtj' && (
                <div style={{ width: '100%', height: '220px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                  <svg width="340" height="130" viewBox="0 0 340 130">
                    <rect x="10" y="20" width="80" height="90" fill="#4d3618" stroke="#c9a84c" strokeWidth="1.5" />
                    <text x="50" y="70" textAnchor="middle" fill="#c9a84c" fontSize="10" fontWeight="bold">Fe (L)</text>
                    <rect x="90" y="20" width={mtjWidth * 25} height="90" fill="rgba(64,200,208,0.22)" stroke="#40c8d0" strokeWidth="1.5" style={{ transition: 'width 0.1s' }} />
                    <text x={90 + (mtjWidth * 25) / 2} y="70" textAnchor="middle" fill="#40c8d0" fontSize="9" fontWeight="bold" style={{ transition: 'x 0.1s' }}>MgO</text>
                    <rect x={90 + mtjWidth * 25} y="20" width="80" height="90" fill="#4d3618" stroke="#c9a84c" strokeWidth="1.5" style={{ transition: 'x 0.1s' }} />
                    <text x={90 + mtjWidth * 25 + 40} y="70" textAnchor="middle" fill="#c9a84c" fontSize="10" fontWeight="bold" style={{ transition: 'x 0.1s' }}>Fe (R)</text>
                    {Array.from({ length: mtjTunnelProb }).map((_, i) => (
                      <circle key={i} cx={95 + Math.random() * (mtjWidth * 23)} cy={25 + Math.random() * 80} r="2.5" fill="#ffffff" style={{ filter: 'drop-shadow(0 0 2px #40c8d0)' }} />
                    ))}
                  </svg>
                  <div style={{ display: 'flex', gap: '20px', fontSize: '10.5px', marginTop: '10px', color: '#ffffff', fontFamily: 'var(--font-serif)' }}>
                    <span>TMR: <strong style={{ color: 'var(--accent)' }}>{mtjTmr.toLocaleString()}%</strong></span>
                    <span>T-PROBABILITY: <strong style={{ color: '#40c8d0' }}>{mtjTunnelProb}%</strong></span>
                  </div>
                </div>
              )}

              {/* 2. CMOS */}
              {activeNode.id === 'cmos' && (
                <div style={{ width: '100%', height: '220px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                  <svg width="280" height="140" viewBox="0 0 280 140" style={{ background: '#020204', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <line x1="20" y1="120" x2="260" y2="120" stroke="rgba(255,255,255,0.1)" strokeWidth="0.8" />
                    <line x1="20" y1="20" x2="20" y2="120" stroke="rgba(255,255,255,0.1)" strokeWidth="0.8" />
                    {/* SNM Curve mapping */}
                    <path
                      d={cmosCorner === 'SS' 
                        ? "M 20,20 Q 80,45 120,70 T 260,120 M 20,120 Q 80,95 120,70 T 260,20"
                        : cmosCorner === 'FF'
                        ? "M 20,20 Q 110,35 150,70 T 260,120 M 20,120 Q 110,105 150,70 T 260,20"
                        : "M 20,20 Q 95,40 135,70 T 260,120 M 20,120 Q 95,100 135,70 T 260,20"
                      }
                      fill="none"
                      stroke="#9060d0"
                      strokeWidth="2.5"
                      style={{ transition: 'd 0.3s ease' }}
                    />
                    <text x="25" y="32" fill="#9060d0" fontSize="8" fontFamily="monospace">SNM Lobe</text>
                  </svg>
                  <div style={{ display: 'flex', gap: '15px', fontSize: '10.5px', marginTop: '10px', color: '#ffffff' }}>
                    <span>Static Noise Margin: <strong style={{ color: '#9060d0' }}>{cmosStats.snm}V</strong></span>
                    <span>Cpk index: <strong style={{ color: '#c9a84c' }}>{cmosStats.cpk}</strong></span>
                    <span>Yield: <strong style={{ color: '#32cd32' }}>{cmosStats.yield}%</strong></span>
                  </div>
                </div>
              )}

              {/* 3. UART */}
              {activeNode.id === 'uart' && (
                <div style={{ width: '100%', height: '220px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                  <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
                    {Array.from({ length: 8 }).map((_, i) => (
                      <div
                        key={i}
                        style={{
                          width: '24px',
                          height: '40px',
                          background: i < uartFifo ? '#ffd700' : 'rgba(255,255,255,0.03)',
                          border: '1.5px solid #ffd700',
                          boxShadow: i < uartFifo ? '0 0 10px rgba(255,215,0,0.5)' : 'none',
                          transition: 'all 0.2s',
                          borderRadius: '2px'
                        }}
                      />
                    ))}
                  </div>
                  <div style={{ width: '85%', background: '#020204', padding: '8px', borderRadius: '4px', fontSize: '9px', fontFamily: 'monospace', height: '65px', color: '#32cd32' }}>
                    {uartLogs.length === 0 ? 'FIFO state: EMPTY' : uartLogs.map((l, i) => <div key={i}>&gt; {l}</div>)}
                  </div>
                </div>
              )}

              {/* 4. LHC */}
              {activeNode.id === 'lhc' && (
                <div style={{ width: '100%', height: '220px', display: 'flex', gap: '20px', alignItems: 'center', justifyContent: 'center' }}>
                  {/* Ingestion grid */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px' }}>
                    {Array.from({ length: 16 }).map((_, i) => {
                      const row = Math.floor(i / 4);
                      const col = i % 4;
                      return (
                        <div
                          key={i}
                          onClick={() => handleLhcClick(row, col)}
                          style={{
                            width: '28px',
                            height: '28px',
                            background: 'rgba(255,255,255,0.03)',
                            border: '1.5px solid #40c8d0',
                            cursor: 'pointer',
                            transition: 'all 0.15s'
                          }}
                          onMouseEnter={(e) => e.target.style.background = 'rgba(64,200,208,0.2)'}
                          onMouseLeave={(e) => e.target.style.background = 'rgba(255,255,255,0.03)'}
                        />
                      );
                    })}
                  </div>
                  {/* Pipeline Ingestion logger */}
                  <div style={{ width: '160px', background: '#020204', padding: '8px', height: '130px', color: '#40c8d0', fontSize: '8.5px', fontFamily: 'monospace', borderRadius: '4px' }}>
                    <strong>PIPELINE REGISTER:</strong>
                    {lhcHits.length === 0 ? <div style={{ color: 'var(--text-muted)', marginTop: '8px' }}>Trigger pixel nodes...</div> : lhcHits.map(h => (
                      <div key={h.id} style={{ marginTop: '4px' }}>- Ingest hit ({h.row},{h.col}) - 80ns latency</div>
                    ))}
                  </div>
                </div>
              )}

              {/* 5. FORS2 */}
              {activeNode.id === 'fors2' && (
                <div style={{ width: '100%', height: '220px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '6px', marginBottom: '16px' }}>
                    {Array.from({ length: 36 }).map((_, i) => (
                      <div
                        key={i}
                        style={{
                          width: '18px',
                          height: '18px',
                          background: `rgba(201, 168, 76, ${getForsPixelsOpacity()})`,
                          border: '1px solid #c9a84c',
                          boxShadow: `0 0 10px rgba(201, 168, 76, ${getForsPixelsOpacity() * 0.4})`,
                          borderRadius: '1px',
                          transition: 'all 0.15s'
                        }}
                      />
                    ))}
                  </div>
                  <span style={{ fontSize: '10px', color: '#c9a84c', fontFamily: 'monospace' }}>Exposure clearance level: {Math.round(getForsPixelsOpacity() * 100)}% accumulated</span>
                </div>
              )}

              {/* 6. RV32I */}
              {activeNode.id === 'rv32i' && (
                <div style={{ width: '100%', height: '220px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                  <div style={{ width: '90%', height: '110px', background: '#020204', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '4px', position: 'relative', overflow: 'hidden' }}>
                    <svg width="280" height="110" viewBox="0 0 280 110">
                      {/* Grid waveforms */}
                      {Array.from({ length: 15 }).map((_, i) => {
                        const x = 10 + i * 20;
                        const activeVal = rv32iPredictor === 'none' ? 40 : 18;
                        const y = (i + rv32iClock) % 2 === 0 ? 30 : 30 + activeVal;
                        return <line key={i} x1={x} y1={y} x2={x + 20} y2={y} stroke="#c9a84c" strokeWidth="1.5" />;
                      })}
                    </svg>
                  </div>
                  <div style={{ display: 'flex', gap: '20px', fontSize: '10.5px', marginTop: '12px', color: '#ffffff' }}>
                    <span>Pipeline Delay: <strong style={{ color: '#ff4500' }}>{rv32iPredictor === 'none' ? '2.4ns' : '0.4ns'}</strong></span>
                    <span>CPI: <strong style={{ color: 'var(--accent)' }}>{rv32iPredictor === 'none' ? '1.75' : '1.24'}</strong></span>
                  </div>
                </div>
              )}

              {/* 7. Sky130 Tapeout */}
              {activeNode.id === 'tapeout' && (
                <div style={{ width: '100%', height: '220px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                  <svg width="240" height="150" viewBox="0 0 240 150" style={{ background: '#020204', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <defs>
                      <pattern id="gridTape" width="16" height="16" patternUnits="userSpaceOnUse">
                        <path d="M 16 0 L 0 0 0 16" fill="none" stroke="rgba(255,255,255,0.02)" strokeWidth="0.5"/>
                      </pattern>
                    </defs>
                    <rect width="240" height="150" fill="url(#gridTape)" />
                    <g className={styles.chipLayer} style={{ opacity: chipLayers.active ? 0.7 : 0.05 }}>
                      <rect x="40" y="30" width="160" height="90" fill="none" stroke="#32cd32" strokeWidth="1" />
                      <rect x="50" y="45" width="40" height="30" fill="rgba(50,205,50,0.1)" stroke="#32cd32" strokeWidth="0.8" />
                      <rect x="150" y="45" width="40" height="60" fill="rgba(50,205,50,0.1)" stroke="#32cd32" strokeWidth="0.8" />
                    </g>
                    <g className={styles.chipLayer} style={{ opacity: chipLayers.poly ? 0.7 : 0.05 }}>
                      <line x1="70" y1="20" x2="70" y2="130" stroke="#ff4500" strokeWidth="2" />
                      <line x1="170" y1="20" x2="170" y2="130" stroke="#ff4500" strokeWidth="2" />
                    </g>
                    <g className={styles.chipLayer} style={{ opacity: chipLayers.m1 ? 0.8 : 0.05 }}>
                      <path d="M 30,60 H 210 M 30,100 H 210" fill="none" stroke="#40c8d0" strokeWidth="1.2" />
                    </g>
                    <g className={styles.chipLayer} style={{ opacity: chipLayers.m2 ? 0.85 : 0.05 }}>
                      <rect x="25" y="20" width="190" height="110" fill="none" stroke="#ffd700" strokeWidth="2.5" />
                    </g>
                  </svg>
                  {hoveredLayer && (
                    <div style={{ fontSize: '9px', color: '#ffffff', marginTop: '6px' }}><strong>{hoveredLayer.name}:</strong> {hoveredLayer.desc}</div>
                  )}
                </div>
              )}

              {/* 8. SNN */}
              {activeNode.id === 'snn' && (
                <div style={{ width: '100%', height: '220px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                  <div style={{ position: 'relative', width: '180px', height: '110px', background: '#020204', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {snnSpikeAlert ? (
                      <div style={{ color: '#ff4500', fontWeight: 'bold', fontSize: '14px', animation: 'flicker 0.15s infinite' }}>⚠ LIF ACTION SPIKE! ⚠</div>
                    ) : (
                      <div style={{ width: '80%', height: '14px', background: 'rgba(255,255,255,0.05)', borderRadius: '7px', overflow: 'hidden' }}>
                        <div style={{ width: `${snnPotential}%`, height: '100%', background: '#ff4500', transition: 'width 0.2s', boxShadow: '0 0 10px #ff4500' }} />
                      </div>
                    )}
                  </div>
                  <div style={{ fontSize: '9.5px', color: 'var(--text-dim)', marginTop: '8px' }}>Membrane Potential: {snnPotential}mV / 100mV (threshold)</div>
                </div>
              )}

              {/* 9. AERUX */}
              {activeNode.id === 'aerux' && (
                <div style={{ width: '100%', height: '220px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                  {/* Mock live storefront */}
                  <div style={{ width: '90%', height: '130px', background: '#08080c', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '4px', display: 'flex', flexDirection: 'column' }}>
                    <div style={{ height: '20px', background: '#121216', borderBottom: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', padding: '0 8px', fontSize: '7.5px', color: 'var(--text-dim)' }}>
                      <span>AERUX STOREFRONT CLIENT v2.4</span>
                    </div>
                    <div style={{ flex: 1, padding: '12px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
                      <h4 style={{ color: '#ffffff', fontSize: '11px', marginBottom: '8px', letterSpacing: '0.5px' }}>{aeruxText}</h4>
                      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${aeruxGrid}, 1fr)`, gap: '8px', width: '100%' }}>
                        {Array.from({ length: aeruxGrid }).map((_, i) => (
                          <div key={i} style={{ height: '36px', background: 'rgba(255,255,255,0.02)', border: `1.5px solid ${aeruxColor}`, borderRadius: '2px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '7px', color: aeruxColor }}>Item {i+1}</div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* 10. REST API */}
              {activeNode.id === 'restapi' && (
                <div style={{ width: '100%', height: '220px', display: 'flex', gap: '15px', alignItems: 'center', justifyContent: 'center' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <button className={styles.layerToggleBtn} onClick={() => triggerApiRequest('projects', 'GET')}>GET /projects</button>
                    <button className={styles.layerToggleBtn} onClick={() => triggerApiRequest('auth', 'POST')}>POST /auth</button>
                    <button className={styles.layerToggleBtn} onClick={() => triggerApiRequest('cache', 'DELETE')}>DELETE /cache</button>
                  </div>
                  <pre style={{ width: '180px', height: '140px', background: '#020204', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '4px', padding: '8px', fontSize: '7.5px', color: '#40c8d0', overflowY: 'auto', margin: 0, fontFamily: 'monospace' }}>
                    {apiLoading ? 'API Loading...' : apiLogs}
                  </pre>
                </div>
              )}

              {/* 11. MUNSOC */}
              {activeNode.id === 'munsoc' && (
                <div style={{ width: '100%', height: '220px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                  <div style={{ width: '180px', background: 'rgba(255,255,255,0.02)', border: '1.5px solid #b845ff', borderRadius: '4px', padding: '16px', textAlign: 'center', boxShadow: '0 0 15px rgba(184,69,255,0.1)' }}>
                    <span style={{ fontSize: '7.5px', color: 'var(--text-dim)', letterSpacing: '1px' }}>PODIUM SPEAKER:</span>
                    <h3 style={{ fontSize: '13px', margin: '4px 0', color: '#ffffff' }}>{munSpeaker}</h3>
                    <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#b845ff', fontFamily: 'monospace', margin: '8px 0' }}>
                      {Math.floor(munTimer / 60)}:{(munTimer % 60).toString().padStart(2, '0')}
                    </div>
                    <button className={styles.layerToggleBtn} style={{ padding: '4px 10px', fontSize: '8px' }} onClick={() => setMunIntervalActive(!munIntervalActive)}>
                      {munIntervalActive ? 'FREEZE CLOCK' : 'START DEBATE'}
                    </button>
                  </div>
                </div>
              )}

              {/* 12. LOGPIPE */}
              {activeNode.id === 'logpipe' && (
                <div style={{ width: '100%', height: '220px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                  <div style={{ display: 'flex', gap: '20px', marginBottom: '16px' }}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '20px', color: '#40c8d0', fontFamily: 'monospace', fontWeight: 'bold' }}>{logTicks * 1240}</div>
                      <span style={{ fontSize: '7.5px', color: 'var(--text-dim)', letterSpacing: '0.5px' }}>LOGS PARSED</span>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '20px', color: logMalform > 20 ? '#ff4500' : '#ffd700', fontFamily: 'monospace', fontWeight: 'bold' }}>
                        {(logTicks * (logMalform / 100)).toFixed(0)}
                      </div>
                      <span style={{ fontSize: '7.5px', color: 'var(--text-dim)', letterSpacing: '0.5px' }}>MALFORMS FLAGGED</span>
                    </div>
                  </div>
                  <button className={styles.layerToggleBtn} onClick={() => setLogPipeActive(!logPipeActive)}>
                    {logPipeActive ? 'HALT INGESTION' : 'RESUME PIPELINE'}
                  </button>
                </div>
              )}

              {/* 13. EDA */}
              {activeNode.id === 'eda' && (
                <div style={{ width: '100%', height: '220px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                  <div style={{ width: '280px', height: '150px', background: '#020204', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '4px', position: 'relative' }}>
                    <svg width="280" height="150" viewBox="0 0 280 150">
                      {/* Scatter points */}
                      {edaPoints.map((p, i) => (
                        <circle key={i} cx={p.x} cy={p.y} r="3" fill="#40c8d0" opacity="0.65" />
                      ))}
                      {/* Linear Regression line */}
                      <line x1="30" y1={edaX === 'thickness' && edaY === 'tmr' ? 50 : 120} x2="250" y2={edaX === 'thickness' && edaY === 'tmr' ? 120 : 50} stroke="#c9a84c" strokeWidth="2.5" />
                    </svg>
                  </div>
                </div>
              )}

              {/* 14. PRED */}
              {activeNode.id === 'pred' && (
                <div style={{ width: '100%', height: '220px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                  <div style={{ width: '200px', background: '#020204', padding: '16px', border: `1.5px solid ${predAnomaly.color}`, borderRadius: '4px', textAlign: 'center', boxShadow: `0 0 15px rgba(255,255,255,0.02)` }}>
                    <span style={{ fontSize: '8px', color: predAnomaly.color, fontWeight: 'bold', letterSpacing: '1px' }}>{predAnomaly.alert}</span>
                    <h3 style={{ fontSize: '13px', color: '#ffffff', margin: '4px 0' }}>{predAnomaly.name}</h3>
                    <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', overflow: 'hidden', marginTop: '10px' }}>
                      <div style={{ width: `${predVib * 0.4 + predTemp * 0.4}%`, height: '100%', background: predAnomaly.color }} />
                    </div>
                  </div>
                </div>
              )}

              {/* 15. ANTENNA */}
              {activeNode.id === 'antenna' && (
                <div style={{ width: '100%', height: '220px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <svg width="320" height="220" viewBox="0 0 320 220">
                    <circle cx="160" cy="110" r="20" className={styles.polarGridCircle} />
                    <circle cx="160" cy="110" r="50" className={styles.polarGridCircle} />
                    <circle cx="160" cy="110" r="80" className={styles.polarGridCircle} />
                    <line x1="160" y1="20" x2="160" y2="200" stroke="rgba(255,255,255,0.05)" strokeWidth="0.5" />
                    <line x1="50" y1="110" x2="270" y2="110" stroke="rgba(255,255,255,0.05)" strokeWidth="0.5" />
                    <path d={getAntennaPath()} className={styles.polarLobe} />
                    <circle cx="160" cy="110" r="4" fill="var(--accent)" />
                  </svg>
                </div>
              )}

              {/* 16. MTJEDGE */}
              {activeNode.id === 'mtjedge' && (
                <div style={{ width: '100%', height: '220px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                  <div style={{ width: '80%', height: '100px', background: '#020204', padding: '12px', border: '1.5px solid #40c8d0', borderRadius: '4px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px' }}>
                      <span style={{ color: 'var(--text-dim)' }}>QUANTIZED METRIC:</span>
                      <span style={{ fontWeight: 'bold', color: '#ffffff' }}>{edgeQuant}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px' }}>
                      <span style={{ color: 'var(--text-dim)' }}>ACCURACY LEVEL:</span>
                      <span style={{ fontWeight: 'bold', color: '#32cd32' }}>{getEdgeAccuracy()}%</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px' }}>
                      <span style={{ color: 'var(--text-dim)' }}>EDGE LATENCY:</span>
                      <span style={{ fontWeight: 'bold', color: '#c9a84c' }}>{getEdgeLatency()}</span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                    {['FP32', 'FP16', 'INT8'].map(q => (
                      <button key={q} className={`${styles.layerToggleBtn} ${edgeQuant === q ? styles.layerToggleBtnActive : ''}`} onClick={() => setEdgeQuant(q)}>{q}</button>
                    ))}
                  </div>
                </div>
              )}

              {/* 17. CCTV */}
              {activeNode.id === 'cctv' && (
                <div style={{ width: '100%', height: '220px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                  <div style={{ width: '220px', height: '130px', background: '#050508', border: '1.5px solid #ff4500', borderRadius: '4px', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span style={{ position: 'absolute', top: '6px', left: '8px', fontSize: '6.5px', color: '#ff4500', fontFamily: 'monospace' }}>LIVE FEED: {cctvCam} // ACTIVE ANALYSIS</span>
                    {cctvAction === 'Loitering' && (
                      <div style={{ width: '80px', height: '80px', border: '2px solid #ff4500', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '7.5px', color: '#ff4500', background: 'rgba(255,69,0,0.06)' }}>
                        HUMAN [LOITER] 98.4%
                      </div>
                    )}
                    {cctvAction === 'Intrusion' && (
                      <div style={{ width: '100px', height: '90px', border: '2px solid #ff0000', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '7.5px', color: '#ff0000', background: 'rgba(255,0,0,0.1)', animation: 'flicker 0.2s infinite' }}>
                        WARNING: INTRUSION 99.6%
                      </div>
                    )}
                    {cctvAction === 'Normal' && (
                      <div style={{ color: '#32cd32', fontSize: '9px', fontFamily: 'monospace' }}>SCANNING... NO ANOMALIES</div>
                    )}
                  </div>
                  <div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
                    {['Normal', 'Loitering', 'Intrusion'].map(a => (
                      <button key={a} className={`${styles.layerToggleBtn} ${cctvAction === a ? styles.layerToggleBtnActive : ''}`} onClick={() => setCctvAction(a)}>{a}</button>
                    ))}
                  </div>
                </div>
              )}

              {/* 18. HAR */}
              {activeNode.id === 'har' && (
                <div style={{ width: '100%', height: '220px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                  <div style={{ width: '220px', height: '110px', background: '#020204', border: '1.5px solid #40c8d0', borderRadius: '4px', position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                    <span style={{ fontSize: '7.5px', color: 'var(--text-dim)' }}>FRAME INDEX: {harFrame} / 240</span>
                    <h3 style={{ color: harPrediction.color, fontSize: '15px', margin: '6px 0', textShadow: '0 0 6px rgba(255,255,255,0.1)' }}>{harPrediction.act}</h3>
                    <span style={{ fontSize: '9px', color: '#ffffff' }}>CNN Confidence: {harPrediction.confidence}%</span>
                  </div>
                  <div style={{ width: '80%', display: 'flex', flexDirection: 'column', gap: '4px', marginTop: '12px' }}>
                    <input type="range" className={styles.slider} min="0" max="240" step="5" value={harFrame} onChange={(e) => setHarFrame(parseInt(e.target.value))} />
                  </div>
                </div>
              )}

              {/* 19. AIRCRAFT */}
              {activeNode.id === 'aircraft' && (
                <div style={{ width: '100%', height: '220px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                  <div style={{ width: '200px', background: '#020204', border: `1.5px solid ${airAnomaly.color}`, borderRadius: '4px', padding: '14px', textAlign: 'center' }}>
                    <span style={{ fontSize: '7.5px', color: 'var(--text-dim)' }}>TURBOFAN PREDICTIVE SHIELD:</span>
                    <div style={{ fontSize: '11.5px', color: '#ffffff', fontWeight: 'bold', margin: '6px 0' }}>{airAnomaly.risk}</div>
                    <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', overflow: 'hidden', marginTop: '8px' }}>
                      <div style={{ width: `${Math.min(100, (airEgt / 800) * 100)}%`, height: '100%', background: airAnomaly.color }} />
                    </div>
                  </div>
                </div>
              )}

              {/* 20. NLPRESUME */}
              {activeNode.id === 'nlpresume' && (
                <div style={{ width: '100%', height: '220px', display: 'flex', gap: '15px', alignItems: 'center', justifyContent: 'center' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    {['VLSI', 'Software', 'AI / ML'].map(r => (
                      <button key={r} className={`${styles.layerToggleBtn} ${nlpRole === r ? styles.layerToggleBtnActive : ''}`} onClick={() => setNlpRole(r)}>{r}</button>
                    ))}
                  </div>
                  <div style={{ width: '160px', background: '#020204', border: '1px solid rgba(255,255,255,0.06)', padding: '8px', height: '140px', overflowY: 'auto', borderRadius: '4px', fontSize: '8.5px', color: '#40c8d0' }}>
                    <strong>Cosine Similarity:</strong>
                    {nlpList.map((item, idx) => (
                      <div key={idx} style={{ marginTop: '8px', borderBottom: '1px dashed rgba(255,255,255,0.05)', paddingBottom: '4px' }}>
                        <div style={{ color: '#ffffff' }}>{item.name}</div>
                        <div>Match: {item.match}% | {item.keywords.slice(0, 20)}...</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>

            {/* Injectedbespoke Controls Area */}
            <div className={styles.visualizerControls}>
              {/* 1. MTJ Slider Controls */}
              {activeNode.id === 'mtj' && (
                <div className={styles.controlRow}>
                  <div className={styles.controlLabel}>
                    <span>MgO BARRIER LAYER THICKNESS</span>
                    <span style={{ color: 'var(--accent)' }}>{mtjWidth.toFixed(2)} nm</span>
                  </div>
                  <input type="range" className={styles.slider} min="1.0" max="3.0" step="0.05" value={mtjWidth} onChange={(e) => setMtjWidth(parseFloat(e.target.value))} />
                </div>
              )}

              {/* 2. CMOS corner sweeps */}
              {activeNode.id === 'cmos' && (
                <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                  {['TT', 'SS', 'FF', 'SF', 'FS'].map(c => (
                    <button key={c} className={`${styles.layerToggleBtn} ${cmosCorner === c ? styles.layerToggleBtnActive : ''}`} onClick={() => setCmosCorner(c)}>{c}</button>
                  ))}
                </div>
              )}

              {/* 3. UART writes */}
              {activeNode.id === 'uart' && (
                <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
                  <button className={styles.layerToggleBtn} onClick={handleUartWrite}>[WRITE BYTE TO FIFO]</button>
                  <button className={styles.layerToggleBtn} onClick={handleUartRead}>[READ BYTE FROM FIFO]</button>
                </div>
              )}

              {/* 4. LHC matrix clears */}
              {activeNode.id === 'lhc' && (
                <button className={styles.layerToggleBtn} style={{ display: 'block', margin: '0 auto' }} onClick={() => setLhcHits([])}>CLEAR ACCUMULATOR REGISTERS</button>
              )}

              {/* 5. FORS2 Sequencer */}
              {activeNode.id === 'fors2' && (
                <div className={styles.controlRow}>
                  <div className={styles.controlLabel}>
                    <span>EXPOSURE TIME DURATION CONTROL</span>
                    <span style={{ color: '#c9a84c' }}>{forsExposure.toFixed(2)} microseconds</span>
                  </div>
                  <input type="range" className={styles.slider} min="0.02" max="4.00" step="0.05" value={forsExposure} onChange={(e) => setForsExposure(parseFloat(e.target.value))} />
                </div>
              )}

              {/* 6. RV32I Predictor Toggles */}
              {activeNode.id === 'rv32i' && (
                <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
                  <button className={`${styles.layerToggleBtn} ${rv32iPredictor === 'none' ? styles.layerToggleBtnActive : ''}`} onClick={() => setRv32iPredictor('none')}>NO BRANCH PREDICTOR</button>
                  <button className={`${styles.layerToggleBtn} ${rv32iPredictor === 'btb' ? styles.layerToggleBtnActive : ''}`} style={{ '--layer-color': '#c9a84c', '--layer-glow': 'rgba(201,168,76,0.3)' }} onClick={() => setRv32iPredictor('btb')}>2-BIT SATURATING PREDICTOR (BTB)</button>
                </div>
              )}

              {/* 7. Sky130 PDK Layers */}
              {activeNode.id === 'tapeout' && (
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center' }}>
                  <button className={`${styles.layerToggleBtn} ${chipLayers.active ? styles.layerToggleBtnActive : ''}`} style={{ '--layer-color': '#32cd32', '--layer-glow': 'rgba(50,205,50,0.3)' }} onClick={() => setChipLayers(prev => ({ ...prev, active: !prev.active }))} onMouseEnter={() => setHoveredLayer({ name: 'Active Wells', desc: 'Doped silicon source/drain diffusion wells. Min width: 0.15um' })} onMouseLeave={() => setHoveredLayer(null)}>ACTIVE</button>
                  <button className={`${styles.layerToggleBtn} ${chipLayers.poly ? styles.layerToggleBtnActive : ''}`} style={{ '--layer-color': '#ff4500', '--layer-glow': 'rgba(255,69,0,0.3)' }} onClick={() => setChipLayers(prev => ({ ...prev, poly: !prev.poly }))} onMouseEnter={() => setHoveredLayer({ name: 'Polysilicon', desc: 'Highly conductive gate electrode layer. sheet res = 7.6 Ohm/sq' })} onMouseLeave={() => setHoveredLayer(null)}>POLY</button>
                  <button className={`${styles.layerToggleBtn} ${chipLayers.m1 ? styles.layerToggleBtnActive : ''}`} style={{ '--layer-color': '#40c8d0', '--layer-glow': 'rgba(64,200,208,0.3)' }} onClick={() => setChipLayers(prev => ({ ...prev, m1: !prev.m1 }))} onMouseEnter={() => setHoveredLayer({ name: 'Metal 1', desc: 'First aluminum signal interconnect routing layer. Pitch = 0.34um' })} onMouseLeave={() => setHoveredLayer(null)}>METAL 1</button>
                  <button className={`${styles.layerToggleBtn} ${chipLayers.m2 ? styles.layerToggleBtnActive : ''}`} style={{ '--layer-color': '#ffd700', '--layer-glow': 'rgba(255,215,0,0.3)' }} onClick={() => setChipLayers(prev => ({ ...prev, m2: !prev.m2 }))} onMouseEnter={() => setHoveredLayer({ name: 'Metal 2', desc: 'Thick copper/aluminum layer used for macro power distribution grids.' })} onMouseLeave={() => setHoveredLayer(null)}>METAL 2</button>
                </div>
              )}

              {/* 8. SNN spiking LIF parameters */}
              {activeNode.id === 'snn' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <div className={styles.controlRow}>
                    <div className={styles.controlLabel}>
                      <span>SYNAPSE STDP WEIGHT INJECTOR</span>
                      <span style={{ color: '#ff4500' }}>{snnWeight} mV</span>
                    </div>
                    <input type="range" className={styles.slider} min="10" max="90" step="2" value={snnWeight} onChange={(e) => setSnnWeight(parseInt(e.target.value))} />
                  </div>
                  <button className={styles.layerToggleBtn} style={{ display: 'block', margin: '0 auto' }} onClick={fireSnnSpike}>[FIRE PRE-SYNAPTIC SPIKE]</button>
                </div>
              )}

              {/* 9. AERUX Schema settings */}
              {activeNode.id === 'aerux' && (
                <>
                  <div className={styles.controlRow}>
                    <div className={styles.controlLabel}>
                      <span>THEME BANNER ANNOUNCEMENT CAPTION</span>
                    </div>
                    <input type="text" style={{ background: '#020204', border: '1px solid rgba(255,255,255,0.1)', color: '#ffffff', padding: '6px', borderRadius: '2px', fontSize: '9px' }} value={aeruxText} onChange={(e) => setAeruxText(e.target.value)} />
                  </div>
                  <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginTop: '10px' }}>
                    {['#c9a84c', '#ffd700', '#40c8d0', '#b845ff'].map(col => (
                      <div key={col} onClick={() => setAeruxColor(col)} style={{ width: '16px', height: '16px', borderRadius: '50%', background: col, cursor: 'pointer', border: aeruxColor === col ? '1.5px solid #ffffff' : 'none' }} />
                    ))}
                    <div style={{ flex: 1 }} />
                    {/* Columns selection */}
                    {[2, 3, 4].map(cols => (
                      <button key={cols} className={`${styles.layerToggleBtn} ${aeruxGrid === cols ? styles.layerToggleBtnActive : ''}`} style={{ padding: '2px 8px' }} onClick={() => setAeruxGrid(cols)}>{cols} Cols</button>
                    ))}
                  </div>
                </>
              )}

              {/* 10. REST API clears */}
              {activeNode.id === 'restapi' && (
                <div style={{ fontSize: '9px', color: 'var(--text-dim)', textAlign: 'center', fontFamily: 'monospace' }}>
                  JWT SIGNATURE VERIFICATION SYSTEM ACTIVE // DB SCHEMA PARITY: PASS
                </div>
              )}

              {/* 11. MUNSOC timers */}
              {activeNode.id === 'munsoc' && (
                <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                  {['United States', 'Republic of India', 'United Kingdom'].map(cnt => (
                    <button key={cnt} className={`${styles.layerToggleBtn} ${munSpeaker === cnt ? styles.layerToggleBtnActive : ''}`} onClick={() => { setMunSpeaker(cnt); setMunTimer(90); setMunIntervalActive(false); }}>{cnt.slice(0, 10)}...</button>
                  ))}
                </div>
              )}

              {/* 12. LOGPIPE pipeline controls */}
              {activeNode.id === 'logpipe' && (
                <div className={styles.controlRow}>
                  <div className={styles.controlLabel}>
                    <span>LOG CORRUPTION FACTOR INJECTOR</span>
                    <span style={{ color: '#ff4500' }}>{logMalform}% Malformed</span>
                  </div>
                  <input type="range" className={styles.slider} min="0" max="60" step="5" value={logMalform} onChange={(e) => setLogMalform(parseInt(e.target.value))} />
                </div>
              )}

              {/* 13. EDA sweeps */}
              {activeNode.id === 'eda' && (
                <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
                  <button className={`${styles.layerToggleBtn} ${edaY === 'tmr' ? styles.layerToggleBtnActive : ''}`} onClick={() => setEdaY('tmr')}>PLOT THICKNESS VS TMR</button>
                  <button className={`${styles.layerToggleBtn} ${edaY === 'res' ? styles.layerToggleBtnActive : ''}`} onClick={() => setEdaY('res')}>PLOT THICKNESS VS RESISTANCE</button>
                </div>
              )}

              {/* 14. PRED Sensor decks */}
              {activeNode.id === 'pred' && (
                <>
                  <div className={styles.controlRow}>
                    <div className={styles.controlLabel}>
                      <span>TURBINE ROTOR VIBRATION RATE</span>
                      <span style={{ color: predAnomaly.color }}>{predVib} Hz</span>
                    </div>
                    <input type="range" className={styles.slider} min="10" max="100" value={predVib} onChange={(e) => setPredVib(parseInt(e.target.value))} />
                  </div>
                  <div className={styles.controlRow}>
                    <div className={styles.controlLabel}>
                      <span>CORE HOUSING HEAT SCALE</span>
                      <span style={{ color: predAnomaly.color }}>{predTemp}°C</span>
                    </div>
                    <input type="range" className={styles.slider} min="30" max="110" value={predTemp} onChange={(e) => setPredTemp(parseInt(e.target.value))} />
                  </div>
                </>
              )}

              {/* 15. ANTENNA */}
              {activeNode.id === 'antenna' && (
                <>
                  <div className={styles.controlRow}>
                    <div className={styles.controlLabel}>
                      <span>MAIN LOBE GAIN</span>
                      <span style={{ color: 'var(--accent)' }}>{antGain} dBi</span>
                    </div>
                    <input type="range" className={styles.slider} min="5" max="24" step="1" value={antGain} onChange={(e) => setAntGain(parseInt(e.target.value))} />
                  </div>
                  <div className={styles.controlRow}>
                    <div className={styles.controlLabel}>
                      <span>BEAMWIDTH APERTURE</span>
                      <span style={{ color: '#40c8d0' }}>{antBeamwidth}°</span>
                    </div>
                    <input type="range" className={styles.slider} min="15" max="80" step="1" value={antBeamwidth} onChange={(e) => setAntBeamwidth(parseInt(e.target.value))} />
                  </div>
                </>
              )}

              {/* 16. MTJEDGE clears */}
              {activeNode.id === 'mtjedge' && (
                <div className={styles.controlRow}>
                  <div className={styles.controlLabel}>
                    <span>SENSOR INPUT NOISE CO-EFFICIENT</span>
                    <span style={{ color: '#40c8d0' }}>{edgeNoise}% Noise</span>
                  </div>
                  <input type="range" className={styles.slider} min="0" max="50" step="5" value={edgeNoise} onChange={(e) => setEdgeNoise(parseInt(e.target.value))} />
                </div>
              )}

              {/* 17. CCTV camera feeds */}
              {activeNode.id === 'cctv' && (
                <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                  {['Cam 1', 'Cam 2', 'Cam 3'].map(cam => (
                    <button key={cam} className={`${styles.layerToggleBtn} ${cctvCam === cam ? styles.layerToggleBtnActive : ''}`} onClick={() => setCctvCam(cam)}>{cam}</button>
                  ))}
                </div>
              )}

              {/* 18. HAR scrubber instructions */}
              {activeNode.id === 'har' && (
                <div style={{ fontSize: '9px', color: 'var(--text-dim)', textAlign: 'center', fontFamily: 'monospace' }}>
                  SCRUB THE TIMELINE SLIDER TO EXTRACT ANOMALOUS FRAME CLASSIFICATIONS
                </div>
              )}

              {/* 19. AIRCRAFT engine controls */}
              {activeNode.id === 'aircraft' && (
                <>
                  <div className={styles.controlRow}>
                    <div className={styles.controlLabel}>
                      <span>EXHAUST GAS TEMPERATURE (EGT)</span>
                      <span style={{ color: airAnomaly.color }}>{airEgt}°C</span>
                    </div>
                    <input type="range" className={styles.slider} min="500" max="800" step="10" value={airEgt} onChange={(e) => setAirEgt(parseInt(e.target.value))} />
                  </div>
                  <div className={styles.controlRow}>
                    <div className={styles.controlLabel}>
                      <span>OIL PRESSURE REGISTER</span>
                      <span style={{ color: airAnomaly.color }}>{airOil} psi</span>
                    </div>
                    <input type="range" className={styles.slider} min="20" max="60" step="2" value={airOil} onChange={(e) => setAirOil(parseInt(e.target.value))} />
                  </div>
                </>
              )}

              {/* 20. NLPRESUME roles */}
              {activeNode.id === 'nlpresume' && (
                <div style={{ fontSize: '9px', color: 'var(--text-dim)', textAlign: 'center', fontFamily: 'monospace' }}>
                  FILTER BY TARGET HIRING DISCIPLINE TO SORT APPLICANT ALIGNMENTS
                </div>
              )}

              {/* 21. Default Fallback waveform info */}
              {activeNode.id !== 'mtj' && activeNode.id !== 'cmos' && activeNode.id !== 'uart' && activeNode.id !== 'lhc' && activeNode.id !== 'fors2' && activeNode.id !== 'rv32i' && activeNode.id !== 'tapeout' && activeNode.id !== 'snn' && activeNode.id !== 'aerux' && activeNode.id !== 'restapi' && activeNode.id !== 'munsoc' && activeNode.id !== 'logpipe' && activeNode.id !== 'eda' && activeNode.id !== 'pred' && activeNode.id !== 'antenna' && activeNode.id !== 'mtjedge' && activeNode.id !== 'cctv' && activeNode.id !== 'har' && activeNode.id !== 'aircraft' && activeNode.id !== 'nlpresume' && (
                <div style={{ fontSize: '9px', color: 'var(--text-dim)', textAlign: 'center', fontFamily: 'monospace' }}>
                  WAVE SAMPLER ENGINE ACTIVE // SAMPLING FREQUENCY: 50.00 MHz
                </div>
              )}

            </div>
          </div>

          {/* Retro Command Diagnostics Terminal */}
          <div className={`${styles.panel} ${styles.terminalPanel}`}>
            <div className={styles.cornerTL} />
            <div className={styles.cornerTR} />
            <div className={styles.cornerBL} />
            <div className={styles.cornerBR} />
            
            <div className={styles.panelHeader}>
              <div className={styles.panelTitle}>
                <span style={{ color: '#39ff14' }}>&gt;_</span>
                SECURE CONSOLE SHELL
              </div>
              <button
                className={styles.terminalBtn}
                onClick={runDiagnostic}
                disabled={isTerminalRunning}
              >
                {isTerminalRunning ? 'RUNNING...' : 'RUN DIAGNOSTIC'}
              </button>
            </div>

            <div className={styles.terminalWrapper}>
              <div className={styles.terminalText}>
                {terminalText}
                {isTerminalRunning && <span className={styles.terminalPrompt}>█</span>}
              </div>
              <div ref={terminalEndRef} />
            </div>
          </div>
        </div>

        {/* Right Column: Chronicles Narrative, Specifications & Objectives */}
        <div className={styles.chroniclePanel}>
          <div className={styles.panel}>
            <div className={styles.cornerTL} />
            <div className={styles.cornerTR} />
            <div className={styles.cornerBL} />
            <div className={styles.cornerBR} />
            
            <div className={styles.detailsLabel}>QUEST CHRONICLE</div>
            <p className={styles.details}>{activeNode.details}</p>

            {activeNode.impact && (
              <div className={styles.impactBlock}>
                <div className={styles.impactLabel}>⚔ CORE IMPACT & DELIVERABLES</div>
                <p className={styles.impactText}>{activeNode.impact}</p>
              </div>
            )}
          </div>

          {/* Specifications Panel */}
          <div className={`${styles.panel} ${styles.specsPanel}`}>
            <div className={styles.cornerTL} />
            <div className={styles.cornerTR} />
            <div className={styles.cornerBL} />
            <div className={styles.cornerBR} />
            
            <div className={styles.panelHeader}>
              <div className={styles.panelTitle}>SPECIFICATION REGISTER</div>
            </div>
            
            <div className={styles.specsGrid}>
              {catalog.specs.map((spec, i) => (
                <div key={i} className={styles.specCard}>
                  <span className={styles.specLabel}>{spec.label}</span>
                  <span className={styles.specValue}>{spec.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Objectives Checkboxes */}
          <div className={`${styles.panel} ${styles.objectivesPanel}`}>
            <div className={styles.cornerTL} />
            <div className={styles.cornerTR} />
            <div className={styles.cornerBL} />
            <div className={styles.cornerBR} />
            
            <div className={styles.panelHeader}>
              <div className={styles.panelTitle}>QUEST OBJECTIVES LOG</div>
            </div>

            <div className={styles.objectiveList}>
              {catalog.objectives.map((obj, i) => (
                <div key={i} className={styles.objectiveItem}>
                  <div className={styles.objCheckbox}>✓</div>
                  <div className={styles.objContent}>
                    <div className={styles.objTitle}>{obj.title}</div>
                    <div className={styles.objDesc}>{obj.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// Fallback metadata generator
function getFallbackMetadata(node) {
  const isHardware = node.tags.some(t => ['Verilog', 'SystemVerilog', 'Chisel3', 'Sky130', 'FPGA', 'Artix-7'].includes(t));
  return {
    specs: [
      { label: 'Primary Language/Tool', value: node.tags[0] || 'Python' },
      { label: 'Clock / Ingest Speed', value: isHardware ? '131.8 MHz Fmax' : '<5 ms Latency' },
      { label: 'System Design Standard', value: isHardware ? 'IEEE-1364 Verilog' : 'Layered service DAO' },
      { label: 'Resource Area Scale', value: isHardware ? '840 Slice LUTs' : '12,000+ data points' },
    ],
    objectives: [
      { title: 'System Architecture Design', desc: 'Formulated clean module layers and data transfer interfaces.' },
      { title: 'Verification & Simulation', desc: 'Executed automated regression test suites with zero failures.' },
      { title: 'Physical Optimization', desc: 'Quantified system throughput, area constraints, and latency profiles.' },
    ],
    terminalLogs: [
      `Initializing system model for: ${node.title}...`,
      'Loading configuration profiles...',
      'Compiling source blocks and references...',
      'RTL/Data stream verification initialized...',
      'Running randomized regression test vectors...',
      'Test 100/1000 passed. Status: OK',
      'Test 500/1000 passed. Status: OK',
      'Test 1000/1000 passed. Status: OK',
      'Regression complete: 0 failures, 100.00% coverage.',
      'Analyzing resource and timing reports...',
      'SYSTEM DIAGNOSTIC: 100% OPERATIONAL.'
    ]
  };
}
