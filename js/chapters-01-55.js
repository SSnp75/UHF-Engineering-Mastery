// Chapters 1-55: drafted to cover the core UHF disciplines in order of prerequisites.
// The original 55-chapter roadmap was not available when this was written. Replace these entries
// with the original list if it differs. Chapters 56-135 are in roadmap-data.js.
// Descriptions and reading lists for these chapters are in js/details/01-55.js.
const CHAPTERS_1_55 = [
  { no: 1, title: "UHF Fundamentals and the Radio Spectrum", levels: [1, 1], track: "Foundations", priority: null, items: [
    "The UHF band and where it sits in the radio spectrum", "Wavelength and frequency at UHF", "RF system block diagrams",
    "Narrowband and wideband systems", "Analog and digital RF systems"] },
  { no: 2, title: "Engineering Mathematics for RF", levels: [1, 1], track: "Foundations", priority: null, items: [
    "Complex numbers and phasors", "Fourier and Laplace transforms", "Linear algebra for networks", "Differential equations for circuits", "Numerical methods for RF calculations"] },
  { no: 3, title: "Probability, Random Signals, and Noise", levels: [1, 1], track: "Foundations", priority: null, items: [
    "Random processes and their statistics", "Thermal noise and kT", "Noise bandwidth", "Gaussian noise", "Signal-to-noise ratio"] },
  { no: 4, title: "DC and AC Circuit Analysis", levels: [1, 1], track: "Foundations", priority: null, items: [
    "Ohm's law and Kirchhoff's laws", "Thevenin and Norton equivalents", "AC impedance and phasor analysis", "Network theorems", "Power transfer and maximum power"] },
  { no: 5, title: "RLC Circuits and Resonance", levels: [1, 1], track: "Foundations", priority: null, items: [
    "Series and parallel resonance", "Quality factor Q", "Bandwidth of resonant circuits", "Loaded and unloaded Q"] },
  { no: 6, title: "Decibels and RF Power", levels: [1, 1], track: "Foundations", priority: null, items: [
    "dBm, dBW, and dBc", "Power and voltage relations", "Gain, loss, and cascaded gain", "Peak, average, and RMS power"] },
  { no: 7, title: "Static Electric and Magnetic Fields", levels: [1, 1], track: "Foundations", priority: null, items: [
    "Gauss's law", "Ampere's law", "Faraday's law of induction", "Boundary conditions at interfaces"] },
  { no: 8, title: "Maxwell's Equations", levels: [1, 1], track: "Foundations", priority: null, items: [
    "Integral and differential forms", "Displacement current", "Constitutive relations", "Time-harmonic Maxwell equations"] },
  { no: 9, title: "Electromagnetic Waves in Media", levels: [1, 1], track: "Foundations", priority: null, items: [
    "Plane waves and wave impedance", "Skin depth in conductors", "Polarization basics", "Phase and group velocity"] },
  { no: 10, title: "Reflection, Refraction, and Interference of Waves", levels: [1, 1], track: "Foundations", priority: null, items: [
    "Snell's law and refraction", "Fresnel reflection coefficients", "Standing waves", "Constructive and destructive interference"] },
  { no: 11, title: "Basic RF Signals and Modulation Concepts", levels: [1, 1], track: "Foundations", priority: null, items: [
    "Sinusoidal signals and harmonics", "Amplitude and frequency modulation", "Sidebands and mixing", "Carrier and baseband concepts"] },
  { no: 12, title: "Time-Domain and Frequency-Domain Analysis", levels: [1, 1], track: "Foundations", priority: null, items: [
    "The Fourier transform in practice", "The fast Fourier transform", "Spectrum analyzer basics", "Relating time and frequency views"] },
  { no: 13, title: "RF Measurement Basics", levels: [1, 1], track: "Foundations", priority: null, items: [
    "Power meters and sensors", "Spectrum analyzers", "Oscilloscope limits at RF", "Connectors, grounding, and fixtures"] },

  { no: 14, title: "Transmission Line Equations", levels: [2, 2], track: "Transmission Lines and Passives", priority: null, items: [
    "Telegrapher's equations", "Characteristic impedance Z0", "Propagation constant", "Lossy transmission lines"] },
  { no: 15, title: "Reflections and Standing Waves on Lines", levels: [2, 2], track: "Transmission Lines and Passives", priority: null, items: [
    "Reflection coefficient", "Voltage standing wave ratio", "Input impedance of a line", "Quarter-wave transformers"] },
  { no: 16, title: "Smith Chart Fundamentals", levels: [2, 2], track: "Transmission Lines and Passives", priority: null, items: [
    "Smith chart construction", "Reading impedance on the chart", "Admittance chart", "Moving along the chart with lines and components"] },
  { no: 17, title: "Coaxial Lines and Connectors", levels: [2, 2], track: "Transmission Lines and Passives", priority: null, items: [
    "Coaxial modes and dielectric", "Connector families such as SMA and N", "Cable loss and phase stability", "Connector care and repeatability"] },
  { no: 18, title: "Planar Transmission Lines", levels: [2, 2], track: "Transmission Lines and Passives", priority: null, items: [
    "Microstrip", "Stripline", "Coplanar waveguide", "Substrate effects on impedance and loss"] },
  { no: 19, title: "Waveguides and Cavities", levels: [2, 2], track: "Transmission Lines and Passives", priority: null, items: [
    "Rectangular waveguide cutoff and modes", "Cavity resonance", "Waveguide transitions"] },
  { no: 20, title: "Two-Port Networks and S-Parameters", levels: [2, 2], track: "Transmission Lines and Passives", priority: null, items: [
    "Definitions of S11, S21, S12, and S22", "Reciprocity and passivity", "Cascading two-ports", "Touchstone files"] },
  { no: 21, title: "Z, Y, and ABCD Parameters", levels: [2, 2], track: "Transmission Lines and Passives", priority: null, items: [
    "Impedance and admittance parameters", "ABCD parameters", "Converting between parameter sets"] },
  { no: 22, title: "Attenuators and Lossy Components", levels: [2, 2], track: "Transmission Lines and Passives", priority: null, items: [
    "Fixed and variable attenuator design", "Insertion loss and return loss", "Power rating of attenuators"] },
  { no: 23, title: "Lumped-Element Impedance Matching", levels: [2, 2], track: "Transmission Lines and Passives", priority: null, items: [
    "L-networks", "Pi and T networks", "Matching bandwidth and Q", "Matching with component losses"] },
  { no: 24, title: "Distributed Impedance Matching", levels: [2, 2], track: "Transmission Lines and Passives", priority: null, items: [
    "Single-stub matching", "Double-stub matching", "Multisection transformers", "Bandwidth of distributed matches"] },
  { no: 25, title: "Passive RF Components", levels: [2, 2], track: "Transmission Lines and Passives", priority: null, items: [
    "Parasitics in resistors, capacitors, and inductors", "Self-resonant frequency", "Transformers and baluns", "Directional couplers and hybrids"] },

  { no: 26, title: "Filter Fundamentals and Prototype Design", levels: [2, 2], track: "Filters and Antennas", priority: null, items: [
    "Lowpass prototype filters", "Butterworth and Chebyshev responses", "Frequency and impedance scaling", "Element values from tables"] },
  { no: 27, title: "Microwave Filter Realization", levels: [2, 2], track: "Filters and Antennas", priority: null, items: [
    "Coupled-resonator filters", "Distributed and stepped-impedance filters", "Bandpass transformation", "Tuning and measuring filters"] },
  { no: 28, title: "Antenna Fundamentals", levels: [2, 2], track: "Filters and Antennas", priority: null, items: [
    "Radiation patterns", "Directivity, gain, and efficiency", "Antenna impedance and bandwidth", "Reciprocity in antennas"] },
  { no: 29, title: "Dipole and Monopole Antennas", levels: [2, 2], track: "Filters and Antennas", priority: null, items: [
    "Half-wave dipole", "Monopole over a ground plane", "Feed and balun design", "Pattern and gain"] },
  { no: 30, title: "Patch Antennas and Simple Arrays", levels: [2, 2], track: "Filters and Antennas", priority: null, items: [
    "Microstrip patch antennas", "Two-element arrays", "Array factor and beam steering basics", "Mutual coupling basics"] },

  { no: 31, title: "RF Transistors and Diodes", levels: [3, 3], track: "Active Circuits", priority: null, items: [
    "Bipolar and field-effect transistor operation", "Small-signal models", "RF diodes and their parasitics", "Bias and operating point"] },
  { no: 32, title: "Small-Signal Amplifier Design", levels: [3, 3], track: "Active Circuits", priority: null, items: [
    "Gain and bias design", "Input and output matching", "Stability basics", "Bandwidth limits"] },
  { no: 33, title: "Low-Noise Amplifier Design", levels: [3, 3], track: "Active Circuits", priority: null, items: [
    "Noise figure of an amplifier", "Noise matching and power matching", "Inductive degeneration", "Linearity versus noise trade-off"] },
  { no: 34, title: "Power Amplifier Fundamentals", levels: [3, 3], track: "Active Circuits", priority: null, items: [
    "Amplifier classes A through F", "Efficiency and output power", "Load-line design", "Thermal limits"] },
  { no: 35, title: "Mixer Fundamentals", levels: [3, 3], track: "Active Circuits", priority: null, items: [
    "Diode and transistor mixers", "Conversion gain and loss", "Spurious products", "Third-order intercept of a mixer"] },
  { no: 36, title: "Oscillator Fundamentals", levels: [3, 3], track: "Active Circuits", priority: null, items: [
    "Barkhausen criteria", "Colpitts and Clapp oscillators", "Resonator loading", "Startup and steady-state amplitude"] },
  { no: 37, title: "Voltage-Controlled Oscillators", levels: [3, 3], track: "Active Circuits", priority: null, items: [
    "Varactor tuning", "Tuning range and gain", "Phase noise basics", "Leeson's equation"] },
  { no: 38, title: "Phase-Locked Loop Fundamentals", levels: [3, 3], track: "Active Circuits", priority: null, items: [
    "Phase detector and loop filter", "Loop bandwidth and stability", "Lock time", "Integer-N operation"] },
  { no: 39, title: "Frequency Synthesizers", levels: [3, 3], track: "Active Circuits", priority: null, items: [
    "Integer-N and fractional-N synthesis", "Reference spurs", "Phase noise budget", "Channel switching"] },
  { no: 40, title: "Amplifier Linearity and Distortion", levels: [3, 3], track: "Active Circuits", priority: null, items: [
    "Compression point P1dB", "Third-order intercept IP3", "Harmonic distortion", "Two-tone testing"] },
  { no: 41, title: "Noise Figure and Cascaded Noise", levels: [3, 3], track: "Active Circuits", priority: null, items: [
    "Noise factor and noise figure", "Friis cascade formula", "Noise temperature", "Measuring noise figure"] },
  { no: 42, title: "Bias and Thermal Design of RF Stages", levels: [3, 3], track: "Active Circuits", priority: null, items: [
    "Bias networks and RF chokes", "Temperature compensation", "Thermal runaway", "Decoupling and bias stability"] },

  { no: 43, title: "Digital Modulation for Wireless", levels: [4, 4], track: "Wireless Systems", priority: null, items: [
    "PSK and QAM constellations", "Pulse shaping and bandwidth", "Error vector magnitude", "OFDM basics"] },
  { no: 44, title: "Link Budgets and Propagation Basics", levels: [4, 4], track: "Wireless Systems", priority: null, items: [
    "Free-space path loss", "Link budget calculation", "Fade margin", "Receiver sensitivity"] },
  { no: 45, title: "Receiver and Transmitter Architectures", levels: [4, 4], track: "Wireless Systems", priority: null, items: [
    "Superheterodyne receivers", "Direct-conversion receivers", "Low-IF receivers", "Transmitter upconversion"] },
  { no: 46, title: "Software-Defined Radio Basics", levels: [4, 4], track: "Wireless Systems", priority: null, items: [
    "SDR architecture", "Sampling and converters in SDR", "Host and FPGA partitioning", "Streaming and buffering"] },
  { no: 47, title: "Wireless Testing Basics", levels: [4, 4], track: "Wireless Systems", priority: null, items: [
    "Transmitter tests: power, EVM, and spectrum mask", "Receiver tests: sensitivity and selectivity", "Adjacent-channel power", "Test setup and calibration"] },
  { no: 48, title: "Digital Filtering and Decimation", levels: [4, 4], track: "Wireless Systems", priority: null, items: [
    "FIR and IIR filters", "Decimation and interpolation", "Quantization in digital filters", "Filter implementation in FPGA"] },

  { no: 49, title: "RFIC Design Fundamentals", levels: [5, 5], track: "RFIC and Production", priority: null, items: [
    "CMOS devices for RF", "RFIC layout basics", "Passive devices on chip", "Substrate effects"] },
  { no: 50, title: "MMIC Design on GaAs and GaN", levels: [5, 5], track: "RFIC and Production", priority: null, items: [
    "GaAs and GaN device characteristics", "MMIC matching and bias", "Power density and heat", "MMIC test structures"] },
  { no: 51, title: "PCB Design for RF", levels: [5, 5], track: "RFIC and Production", priority: null, items: [
    "Stackup selection", "Grounding and return paths", "Via transitions", "Shielding and isolation"] },
  { no: 52, title: "Production Test and Calibration Basics", levels: [5, 5], track: "RFIC and Production", priority: null, items: [
    "Production test flow", "Test limits and guard bands", "Calibration in production", "Yield and test cost"] },

  { no: 53, title: "Semiconductor Physics for RF Devices", levels: [6, 6], track: "Semiconductor and CEM", priority: null, items: [
    "Band theory and carrier density", "Carrier transport and mobility", "MOS device physics", "Junctions and heterojunctions"] },
  { no: 54, title: "Computational Electromagnetics Basics", levels: [6, 6], track: "Semiconductor and CEM", priority: null, items: [
    "Method of moments", "Finite-element method basics", "Finite-difference time-domain basics", "Meshing and convergence"] },
  { no: 55, title: "Precision RF Measurement and Uncertainty", levels: [6, 6], track: "Measurement Basics", priority: null, items: [
    "Vector network analyzer calibration", "Error terms and calibration standards", "Measurement uncertainty budgets", "Traceability to standards"] }
];
