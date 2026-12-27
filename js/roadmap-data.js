// UHF Engineering: Complete Mastery Roadmap.
// Chapters 56-135 (the expansion from 55 to 135 major chapters).
// Chapters 1-55 are not in this file yet. Add them to ROADMAP.chapters with the same shape.
// Content is plain data. app.js renders it.
//
// Chapter shape:
//   no       chapter number
//   title    chapter title
//   levels   [lowest, highest] mastery level
//   track    curriculum track name (used to group the chapter list)
//   priority "Critical" | "High" | null (null when the source gives no priority)
//   items    subtopics to study
//   note     optional source context (standards body, regulation)

const ROADMAP = {
  levelOverview: [
    { level: 1, expertise: "Foundations", focus: "Electrical, mathematical, and electromagnetic foundations" },
    { level: 2, expertise: "Transmission lines and passive circuits", focus: "Transmission lines, passive circuits, matching, and antennas" },
    { level: 3, expertise: "Active UHF circuitry", focus: "Oscillators, PLLs, amplifiers, and mixers" },
    { level: 4, expertise: "Wireless systems", focus: "Wireless systems, propagation, modulation, antennas, and testing" },
    { level: 5, expertise: "RFICs and production", focus: "RFICs, MMICs, advanced DSP, packaging, and production engineering" },
    { level: 6, expertise: "Research and advanced engineering", focus: "Semiconductor physics, computational electromagnetics, formal system models, high-precision measurement, and research" }
  ],

  levels: [
    { level: 1, name: "Foundations", objective: "Build the electrical, mathematical, and electromagnetic foundations.", goal: "Analyze UHF impedance, power, waveforms, and basic electromagnetic behavior.", chapterNote: "Chapters 1–13 are a draft and can be replaced with the original list." },
    { level: 2, name: "Transmission Lines and Passive Circuits", objective: "Master transmission lines, matching, passive components, and antennas.", goal: "Design and characterize matching networks, transmission lines, and passive UHF circuits.", chapterNote: "Chapters 14–30 are a draft and can be replaced with the original list." },
    { level: 3, name: "Active UHF Circuitry", objective: "Design active UHF circuits: oscillators, PLLs, amplifiers, and mixers.", goal: "Build and measure amplifiers, mixers, and synthesizers within a UHF receiver or transmitter." },
    { level: 4, name: "Wireless Systems", objective: "Apply propagation, modulation, antennas, protocols, and testing to complete wireless links.", goal: "Predict link performance and verify a wireless system against its standard." },
    { level: 5, name: "RFICs, Packaging, and Production", objective: "Design RFICs and MMICs, control them through digital interfaces, and take them to production.", goal: "Take an RF chip from schematic through layout, test, reliability, and production calibration." },
    { level: 6, name: "Research and Advanced Engineering", objective: "Work at the level of semiconductor physics, computational electromagnetics, system modeling, and measurement science.", goal: "Produce validated, reproducible engineering results with quantified uncertainty." }
  ],

  // Six-part mastery criterion. Each major chapter should meet all six.
  masteryRequirements: [
    { requirement: "1. Theory", evidence: "Explain fundamental principles and assumptions" },
    { requirement: "2. Mathematics", evidence: "Derive governing equations and performance limits" },
    { requirement: "3. Design", evidence: "Develop a circuit, architecture, or electromagnetic structure" },
    { requirement: "4. Simulation", evidence: "Model and analyze practical operating conditions" },
    { requirement: "5. Measurement", evidence: "Validate predictions using laboratory measurements" },
    { requirement: "6. Verification", evidence: "Demonstrate specification compliance, corner-case coverage, and reliability" }
  ],

  // Level 6 capabilities. Used as the final mastery targets.
  targets: [
    "Design complete UHF transmitters and receivers.",
    "Develop RFIC and MMIC circuits.",
    "Design high-performance filters, switches, and front-end modules.",
    "Build and characterize antennas and phased arrays.",
    "Simulate electromagnetic propagation and multipath channels.",
    "Implement FPGA-based radio signal processing.",
    "Analyze nonlinear RF circuits and phase noise.",
    "Validate RF semiconductors across operating conditions.",
    "Perform calibrated measurements with quantified uncertainty.",
    "Design RF test architectures and automated verification systems.",
    "Optimize radio performance, power consumption, and reliability.",
    "Interpret and apply communication standards and applicable regulations."
  ],

  // Recommended study priorities, as given in the source plan.
  recommendedFirst: [
    { chapter: 63, why: "SAW/BAW acoustic filters: resonator physics and filter synthesis" },
    { chapter: 66, why: "Packaging: chip-to-package electromagnetic effects" },
    { chapter: 78, why: "Advanced ADC/DAC design and direct RF sampling" },
    { chapter: 82, why: "RF DFT and built-in self-test" },
    { chapter: 84, why: "Precision UHF metrology and calibration" },
    { chapter: 76, why: "System-level interference and coexistence" }
  ],

  finalTracks: [
    "UHF RFIC and semiconductor engineering.",
    "Advanced electromagnetic theory and computational electromagnetics.",
    "Antenna, MIMO, and propagation engineering.",
    "RF mixed-signal processing and SoC architecture.",
    "Precision RF measurement, testing, and validation."
  ],

  // Completeness audit, from the source plan.
  audit: [
    ["UHF fundamentals", "Complete at roadmap level", "Core"],
    ["Advanced mathematics", "Covered", "Core"],
    ["Electromagnetic field theory", "Expanded", "Core"],
    ["Transmission line engineering", "Covered", "Core"],
    ["S-parameters and network theory", "Covered", "Core"],
    ["Impedance matching", "Covered", "Core"],
    ["RF passive components", "Covered", "Core"],
    ["UHF filter synthesis", "Expanded", "Core"],
    ["SAW/BAW/FBAR engineering", "Expanded", "Specialized"],
    ["RF MEMS", "Covered", "Specialized"],
    ["RF amplifier design", "Covered", "Core"],
    ["RF power amplifier design", "Covered", "Core"],
    ["RF oscillator and PLL design", "Covered", "Core"],
    ["Mixer design", "Covered", "Core"],
    ["Semiconductor device physics", "Expanded", "Core"],
    ["RFIC/MMIC design", "Expanded", "Core"],
    ["Analog/mixed-signal engineering", "Expanded", "Core"],
    ["UHF antenna theory", "Expanded", "Core"],
    ["Antenna arrays and MIMO", "Expanded", "Core"],
    ["UHF propagation modeling", "Expanded", "Core"],
    ["Wireless digital signal processing", "Expanded", "Core"],
    ["ADC/DAC design", "Expanded", "Core"],
    ["SDR and FPGA integration", "Expanded", "Core"],
    ["RF control interfaces", "Added", "Core"],
    ["Wireless PHY/MAC protocols", "Expanded", "Specialized"],
    ["UHF satellite engineering", "Covered", "Specialized"],
    ["UHF radar engineering", "Covered", "Specialized"],
    ["UHF RFID", "Covered", "Specialized"],
    ["UHF broadcasting", "Covered", "Specialized"],
    ["RF packaging", "Covered", "Core"],
    ["PCB electromagnetic design", "Covered", "Core"],
    ["RF calibration", "Covered", "Core"],
    ["RF measurements", "Covered", "Core"],
    ["OTA testing", "Covered", "Core"],
    ["Semiconductor DFT/BIST", "Covered", "Core"],
    ["Post-silicon validation", "Covered", "Core"],
    ["RF reliability", "Expanded", "Core"],
    ["RF safety", "Expanded", "Core"],
    ["EMC and interference", "Covered", "Core"],
    ["Formal and mixed-signal verification", "Expanded", "Core"],
    ["Machine-learning-assisted RF design", "Expanded", "Research"],
    ["Multidisciplinary optimization", "Expanded", "Research"]
  ],

  references: [
    { name: "3GPP", url: "https://www.3gpp.org", use: "Cellular RF requirements and over-the-air (OTA) test methods", chapters: "59, 110, 125" },
    { name: "GS1", url: "https://www.gs1.org", use: "EPC Gen2 UHF RFID physical and logical requirements (860-930 MHz)", chapters: "70" },
    { name: "ATSC", url: "https://www.atsc.org", use: "Digital television system specification and physical layer (ATSC 1.0 and 3.0)", chapters: "73" },
    { name: "DVB", url: "https://dvb.org", use: "DVB-T and DVB-T2 terrestrial broadcast standards", chapters: "73" },
    { name: "ETSI", url: "https://www.etsi.org", use: "Professional mobile and critical communication standards (TETRA, DMR-related)", chapters: "74" },
    { name: "IEEE and IEEE MTT-S", url: "https://mtt.org", use: "Microwave theory, RF MEMS, acoustics, filters, and multiplexers", chapters: "60-66" },
    { name: "ITU", url: "https://www.itu.int", use: "Radio regulations, spectrum, and ITU-R propagation recommendations (for example P.1546)", chapters: "116, 117" },
    { name: "MIPI Alliance", url: "https://www.mipi.org", use: "RFFE front-end control and related interface specifications", chapters: "101" },
    { name: "JEDEC", url: "https://www.jedec.org", use: "Semiconductor reliability and interface standards", chapters: "99, 102" },
    { name: "LoRa Alliance", url: "https://lora-alliance.org", use: "LoRaWAN regional channel parameters", chapters: "109" },
    { name: "FCC", url: "https://www.fcc.gov", use: "RF exposure and SAR requirements", chapters: "124, 125" },
    { name: "NIST", url: "https://www.nist.gov", use: "Measurement science, on-wafer calibration (CalNet), and traceability", chapters: "84" }
  ],

  // Track names group chapters on the chapter list page.
  chapters: [
    ...CHAPTERS_1_55,
    // ---- Chapters 56-85 (source plan 1) ----
    { no: 56, title: "Advanced UHF Propagation Modeling", levels: [4, 6], track: "Propagation and Channels", priority: "Critical", items: [
      "Three-dimensional electromagnetic propagation", "Deterministic propagation models", "Statistical propagation models", "Urban propagation", "Suburban propagation", "Rural propagation", "Indoor propagation", "Building penetration models", "Material-dependent attenuation", "Vegetation attenuation", "Ground reflection", "Terrain diffraction", "Multiple-edge diffraction", "Multipath fading", "Ray tracing", "Geometry-based stochastic channels", "Time-varying propagation models", "Spatial channel correlation", "Propagation uncertainty", "Measurement-based model validation"] },
    { no: 57, title: "UHF Channel Sounding and Characterization", levels: [4, 6], track: "Propagation and Channels", priority: "High", items: [
      "Channel impulse-response measurement", "Channel transfer functions", "Power delay profiles", "Delay spread", "Doppler spread", "Channel coherence time", "Channel coherence bandwidth", "Wideband sounding", "Multichannel sounding", "MIMO channel sounding", "Spatial channel characterization", "Polarization measurements", "Direction-of-arrival estimation", "Channel sounder calibration", "Measurement uncertainty", "Channel database development"] },
    { no: 58, title: "Advanced UHF Antenna Measurement", levels: [4, 6], track: "Antennas and Arrays", priority: "Critical", items: [
      "Antenna gain measurement", "Radiation pattern measurement", "Antenna efficiency measurement", "Polarization purity", "Cross-polarization discrimination", "Axial ratio", "Near-field scanning", "Far-field measurements", "Gain comparison methods", "Antenna phase-center measurement", "Antenna group delay", "Active antenna measurement", "Embedded element patterns", "Mutual coupling measurement", "Antenna uncertainty analysis", "Automated pattern measurements"] },
    { no: 59, title: "Over-the-Air Testing", levels: [4, 6], track: "Measurement and Test", priority: "Critical", items: [
      "Anechoic chambers", "Reverberation chambers", "Compact antenna test ranges", "Near-field test ranges", "Far-field test ranges", "Total Radiated Power (TRP)", "Total Radiated Sensitivity (TRS)", "Total Isotropic Sensitivity (TIS)", "Effective isotropic radiated power", "MIMO OTA testing", "Multiprobe chamber systems", "Channel emulation", "Device positioning", "Phantom-based testing", "Chamber calibration", "Measurement uncertainty", "Radiated spurious emissions", "OTA conformance automation"],
      note: "3GPP defines OTA performance and conformance methodologies involving TRP, TRS, and MIMO measurements." },
    { no: 60, title: "UHF Antenna Miniaturization", levels: [4, 6], track: "Antennas and Arrays", priority: "High", items: [
      "Electrically small antennas", "Chu limits", "Bode-Fano constraints", "Meandered antennas", "Dielectric loading", "Adaptive matching"] },
    { no: 61, title: "UHF Near-Field and Far-Field Engineering", levels: [3, 6], track: "Antennas and Arrays", priority: "High", items: [
      "Reactive near fields", "Radiating near fields", "Field coupling", "Near-field scanning", "Near-to-far-field transformation"] },
    { no: 62, title: "UHF RF MEMS Engineering", levels: [5, 6], track: "Devices and Packaging", priority: "High", items: [
      "MEMS switches", "Electrostatic actuation", "RF contact resistance", "MEMS phase shifters", "Tunable capacitors", "MEMS reliability"] },
    { no: 63, title: "SAW, BAW, and FBAR Device Physics", levels: [4, 6], track: "Devices and Packaging", priority: "Critical", items: [
      "SAW resonators", "BAW resonators", "FBAR", "Piezoelectric coupling", "Acoustic loss", "Filter synthesis", "Acoustic simulation"],
      note: "IEEE maintains a dedicated technical committee covering RF MEMS, microwave acoustics, SAW/BAW devices, tunable components, filters, and multiplexers." },
    { no: 64, title: "Advanced UHF Multiplexer Design", levels: [4, 6], track: "Devices and Packaging", priority: "High", items: [
      "Duplexers", "Diplexers", "Triplexers", "Multiplexers", "Isolation", "Insertion loss", "Cross-coupling", "Common-port matching"] },
    { no: 65, title: "UHF Materials and Dielectric Engineering", levels: [4, 6], track: "Devices and Packaging", priority: "High", items: [
      "Dielectric constant", "Loss tangent", "Dispersion", "Conductor roughness", "Ceramic materials", "Substrate characterization"] },
    { no: 66, title: "UHF Packaging and Heterogeneous Integration", levels: [5, 6], track: "Devices and Packaging", priority: "Critical", items: [
      "Flip-chip", "Wire bonds", "Interposers", "System-in-package", "RF chiplets", "Fan-out packaging", "Thermal interfaces", "Package EM modeling"] },
    { no: 67, title: "Advanced UHF RF Switch Design", levels: [4, 6], track: "Devices and Packaging", priority: "High", items: [
      "PIN-diode switches", "RF MOSFET switches", "SOI RF switches", "GaAs switches", "MEMS switches", "SPST architectures", "SPDT architectures", "Multi-throw architectures", "Series-shunt switching", "Insertion loss", "Isolation", "Power handling", "Switching speed", "Harmonic distortion", "Intermodulation", "Switching transients", "Bias networks", "Switch reliability"] },
    { no: 68, title: "UHF Passive Intermodulation", levels: [4, 6], track: "Devices and Packaging", priority: "Critical", items: [
      "Passive nonlinearities", "Nonlinear contact resistance", "Connector-induced PIM", "Material-induced PIM", "Surface oxidation effects", "Mechanical stress effects", "PIM in antennas", "PIM in cables", "PIM in filters", "PIM in duplexers", "Two-tone PIM measurements", "PIM measurement uncertainty", "Temperature effects", "PIM fault localization", "PIM mitigation", "Production PIM qualification"] },
    { no: 69, title: "UHF Wireless Power Transfer", levels: [4, 6], track: "Specialized Systems", priority: "High", items: [
      "RF energy harvesting", "Far-field power transfer", "Rectenna architecture", "RF rectifiers", "Schottky-diode rectifiers", "CMOS rectifiers", "Rectifier impedance matching", "RF-to-DC conversion efficiency", "Power management", "Energy storage interfaces", "Multiband harvesting", "Adaptive matching", "Rectenna antenna design", "Conversion efficiency measurement", "Low-power system integration", "RF exposure considerations"] },
    { no: 70, title: "UHF RFID and Backscatter Engineering", levels: [3, 6], track: "Specialized Systems", priority: "High", items: [
      "Passive UHF RFID", "RFID reader architecture", "RFID tag architecture", "RFID antenna design", "Backscatter modulation", "Load modulation", "Reader sensitivity", "Tag sensitivity", "Tag powering", "RFID link budgets", "Tag collision management", "Reader collision management", "RFID inventory protocols", "Tag memory architecture", "RFID security", "RFID interoperability", "RFID performance measurements", "RFID system optimization"],
      note: "GS1's EPC Gen2 standard defines physical and logical requirements for UHF RFID systems operating in the 860-930 MHz range." },
    { no: 71, title: "UHF GNSS Receiver Engineering", levels: [4, 6], track: "Specialized Systems", priority: "High", items: [
      "Satellite navigation fundamentals", "GNSS frequency bands within UHF", "Weak-signal receiver architecture", "GNSS antenna design", "Low-noise front ends", "RF filtering", "Downconversion", "Direct sampling", "Correlator architecture", "Acquisition", "Tracking loops", "Code tracking", "Carrier tracking", "Multipath mitigation", "Interference detection", "Receiver sensitivity", "Timing accuracy", "Navigation receiver verification"] },
    { no: 72, title: "UHF Radar and Sensing Systems", levels: [4, 6], track: "Specialized Systems", priority: "High", items: [
      "Radar fundamentals", "Radar range equations", "Radar cross section", "Continuous-wave radar", "Pulsed radar", "FMCW radar", "Doppler processing", "Matched filtering", "Pulse compression", "Clutter modeling", "Target detection", "Radar tracking", "MIMO radar", "Phased-array radar", "Radar antenna design", "Radar calibration"] },
    { no: 73, title: "UHF Digital Television Broadcasting", levels: [4, 6], track: "Specialized Systems", priority: "High", items: [
      "Terrestrial digital broadcasting", "ATSC 1.0 physical layer", "ATSC 3.0 physical layer", "DVB-T", "DVB-T2", "OFDM broadcasting", "Forward error correction", "Broadcast synchronization", "Transmitter architecture", "Broadcast receiver architecture", "Single-frequency networks", "Coverage prediction", "Multipath reception", "Spectral emission requirements", "Broadcast antenna systems", "Broadcast conformance testing"],
      note: "ATSC publishes a complete digital television system specification and a separate physical-layer standard." },
    { no: 74, title: "UHF Professional Mobile Radio", levels: [3, 6], track: "Specialized Systems", priority: "High", items: [
      "Analog land mobile radio", "Digital Mobile Radio (DMR)", "TETRA architecture", "Conventional radio networks", "Trunked radio networks", "Direct-mode communication", "Repeater architecture", "Receiver selectivity", "Narrowband modulation", "Frequency planning", "Network synchronization", "Interoperability", "Resilience and failover", "RF equipment testing"],
      note: "ETSI develops professional mobile and critical communication standards, including TETRA and DMR-related technologies." },
    { no: 75, title: "UHF Satellite Communication", levels: [4, 6], track: "Specialized Systems", priority: "High", items: [
      "Satellite link budgets", "Orbital dynamics", "Doppler correction", "Ground-station equipment", "Satellite transponders", "Telemetry", "Telecommand", "Satellite antenna systems", "Polarization effects", "Satellite receiver design", "RF redundancy", "Radiation effects", "Space-qualified components", "Satellite RF testing"] },
    { no: 76, title: "Advanced UHF Interference and Coexistence", levels: [4, 6], track: "Spectrum and Interference", priority: "Critical", items: [
      "Co-channel interference", "Adjacent-channel interference", "Receiver blocking", "Intermodulation interference", "Transmitter leakage", "Harmonic interference", "Reciprocal mixing", "Self-interference", "Antenna isolation", "Multi-radio coexistence", "Receiver desensitization", "Cross-band coupling", "Passive intermodulation", "Adaptive interference cancellation", "Spectrum monitoring", "Interference budgeting", "Coexistence testing", "System-level mitigation"] },
    { no: 77, title: "UHF Frequency Planning and Spectrum Engineering", levels: [4, 6], track: "Spectrum and Interference", priority: "High", items: [
      "Spectrum allocation", "Channel assignment", "Frequency reuse", "Adjacent-channel coordination", "Interference prediction", "Coverage prediction", "Spectrum occupancy", "Channel bandwidth", "Guard bands", "Emission masks", "Cellular frequency planning", "Broadcast frequency planning", "Frequency coordination", "Dynamic spectrum access", "Spectrum-sharing strategies", "Regulatory compliance"] },
    { no: 78, title: "Advanced UHF ADC/DAC Engineering", levels: [4, 6], track: "Mixed-Signal and Clocking", priority: "Critical", items: [
      "Direct RF sampling", "Bandpass sampling", "Undersampling", "Pipeline ADCs", "SAR ADCs", "Flash ADCs", "Time-interleaved ADCs", "RF DACs", "Current-steering DACs", "Sampling clock jitter", "Aperture uncertainty", "Quantization noise", "Effective number of bits", "Spurious-free dynamic range", "Harmonic distortion", "Interleaving mismatch", "Digital calibration", "Converter-to-RF front-end integration"] },
    { no: 79, title: "UHF Clocking and Synchronization", levels: [4, 6], track: "Mixed-Signal and Clocking", priority: "High", items: [
      "Reference clock generation", "TCXO", "OCXO", "Frequency synthesis", "Clock distribution", "PLL architectures", "Clock jitter", "Phase noise", "Deterministic latency", "Multichannel synchronization", "Phase-coherent receivers", "Phase-coherent transmitters", "Clock alignment", "Time synchronization", "Frequency calibration", "Distributed radio synchronization"] },
    { no: 80, title: "UHF Hardware Security", levels: [5, 6], track: "Silicon Security and Test", priority: "High", items: [
      "RF fingerprinting", "Physical-layer authentication", "Secure radio control", "Hardware roots of trust", "Side-channel analysis", "Security validation"] },
    { no: 81, title: "UHF Thermal and Multiphysics Engineering", levels: [5, 6], track: "Silicon Security and Test", priority: "High", items: [
      "Electrothermal modeling", "Junction temperature", "Thermal impedance", "Package cooling", "PA self-heating", "Thermomechanical stress"] },
    { no: 82, title: "UHF Semiconductor DFT and Built-In Self-Test", levels: [5, 6], track: "Silicon Security and Test", priority: "Critical", items: [
      "RF loopback", "On-chip test sensors", "RF BIST", "Production calibration", "Scan integration", "Test coverage", "Design for manufacturability"] },
    { no: 83, title: "UHF Post-Silicon Validation", levels: [5, 6], track: "Silicon Security and Test", priority: "Critical", items: [
      "Silicon bring-up", "On-wafer measurement", "PVT characterization", "Design-to-silicon correlation", "Failure analysis", "Silicon errata"] },
    { no: 84, title: "Advanced UHF Metrology and Calibration", levels: [5, 6], track: "Measurement and Test", priority: "Critical", items: [
      "Traceability", "Multiline TRL", "Fixture de-embedding", "On-wafer calibration", "Noise parameter extraction", "Uncertainty budgets"],
      note: "NIST's CalNet program specifically addresses on-wafer S-parameter calibration and measurement accuracy, demonstrating the importance of metrology in semiconductor characterization." },
    { no: 85, title: "UHF System-Level Research and Optimization", levels: [6, 6], track: "Research", priority: "High", items: [
      "Integrated RF system models", "Statistical optimization", "Machine learning", "Surrogate modeling", "Digital twins", "Reproducible experiments"] },

    // ---- Chapters 86-135 (source plan 2) ----
    // A. Advanced electromagnetic theory and mathematical engineering
    { no: 86, title: "Advanced Boundary-Value Problems in Electromagnetics", levels: [5, 6], track: "Electromagnetic Theory", priority: null, items: [
      "Helmholtz equations", "Eigenfunction expansions", "Boundary conditions", "Green's function formulations", "Radiation conditions"] },
    { no: 87, title: "Electromagnetic Reciprocity and Network Theorems", levels: [5, 6], track: "Electromagnetic Theory", priority: null, items: [
      "Lorentz reciprocity", "Nonreciprocal systems", "Scattering-matrix symmetry", "Passivity", "Conservation laws"] },
    { no: 88, title: "Advanced Wave Polarization and Depolarization", levels: [4, 6], track: "Electromagnetic Theory", priority: null, items: [
      "Jones vectors", "Stokes parameters", "Polarization mismatch", "Axial ratio", "Cross-polarization", "Depolarization"] },
    { no: 89, title: "Electromagnetic Scattering Theory", levels: [5, 6], track: "Electromagnetic Theory", priority: null, items: [
      "Radar cross section", "Physical optics", "Diffraction", "Scattering matrices", "Inverse scattering"] },
    { no: 90, title: "Advanced Surface-Wave and Guided-Wave Theory", levels: [5, 6], track: "Electromagnetic Theory", priority: null, items: [
      "Surface-wave modes", "Dielectric waveguides", "Coupled transmission lines", "Modal dispersion", "Numerical mode solving"] },
    { no: 91, title: "Electromagnetic Material Dispersion", levels: [5, 6], track: "Electromagnetic Theory", priority: null, items: [
      "Complex permittivity", "Permeability", "Loss tangents", "Causal material response", "Kramers-Kronig relationships"] },
    { no: 92, title: "Advanced Electromagnetic Optimization", levels: [6, 6], track: "Electromagnetic Theory", priority: null, items: [
      "Adjoint methods", "Topology optimization", "Inverse design", "Constrained optimization", "Robust electromagnetic design"] },

    // B. Advanced semiconductor and RFIC design
    { no: 93, title: "Advanced Semiconductor Compact Modeling", levels: [5, 6], track: "RFIC and Semiconductor Design", priority: null, items: [
      "BSIM and other transistor compact models", "Small-signal versus large-signal models", "Device parameter extraction"] },
    { no: 94, title: "RFIC Noise-Correlation Theory", levels: [5, 6], track: "RFIC and Semiconductor Design", priority: null, items: [
      "Noise correlation matrices", "Noise parameter measurements", "Noise matching versus power matching"] },
    { no: 95, title: "RFIC Stability and Oscillation Analysis", levels: [5, 6], track: "RFIC and Semiconductor Design", priority: null, items: [
      "RF amplifier stability circles", "Loop-gain stability analysis", "Large-signal stability", "Injection locking", "Unwanted oscillations"] },
    { no: 96, title: "Advanced RFIC Layout and Parasitic Engineering", levels: [5, 6], track: "RFIC and Semiconductor Design", priority: null, items: [
      "Layout-dependent parasitics", "On-chip transformer design", "On-chip spiral inductor modeling", "Electromagnetic extraction"] },
    { no: 97, title: "RFIC Process Design Kits and Foundry Design Flow", levels: [5, 6], track: "RFIC and Semiconductor Design", priority: null, items: [
      "Foundry design rules", "PDK modeling", "Post-layout verification"] },
    { no: 98, title: "RFIC Statistical Yield and Variation-Aware Design", levels: [5, 6], track: "RFIC and Semiconductor Design", priority: null, items: [
      "Process-voltage-temperature variations", "Monte Carlo simulations", "Statistical yield optimization"] },
    { no: 99, title: "RFIC Electromigration and Aging Reliability", levels: [5, 6], track: "RFIC and Semiconductor Design", priority: null, items: [
      "Electromigration limits", "Hot-carrier degradation", "Bias-temperature instability", "Time-dependent dielectric breakdown", "Lifetime modeling"] },
    { no: 100, title: "RFIC Power Integrity and Substrate Coupling", levels: [5, 6], track: "RFIC and Semiconductor Design", priority: null, items: [
      "Substrate noise coupling", "Supply and ground integrity", "Power-distribution network analysis", "Isolation structures"] },

    // C. RF control interfaces and semiconductor system integration
    { no: 101, title: "MIPI RFFE Architecture", levels: [4, 6], track: "RF Control and SoC Integration", priority: null, items: [
      "MIPI RFFE bus architecture", "Register addressing", "Read and write transactions", "Trigger mechanisms", "Synchronized RF configuration", "Power-amplifier control", "LNA control", "RF switch control", "Antenna tuner control", "Timing and latency", "Bus verification", "RF front-end firmware integration"],
      note: "MIPI RFFE is specifically intended for controlling RF front-end components, including amplifiers, filters, switches, and antenna tuners." },
    { no: 102, title: "JESD204B/C Converter Interfaces", levels: [5, 6], track: "RF Control and SoC Integration", priority: null, items: [
      "JESD204 architecture", "ADC-to-FPGA interfaces", "DAC-to-FPGA interfaces", "Transport layers", "Data framing", "Lane alignment", "High-speed serialization", "SYSREF timing", "Deterministic latency", "Multichannel synchronization", "Subclass architectures", "Link initialization", "Error detection", "FPGA implementation", "Interface signal integrity", "Converter-interface debugging"],
      note: "JESD204B/C is relevant to high-speed converter-to-FPGA integration in wireless RF systems." },
    { no: 103, title: "RF Transceiver Register and Control Architecture", levels: [4, 6], track: "RF Control and SoC Integration", priority: null, items: [
      "Register map design", "Control-plane and data-plane separation", "Configuration sequencing", "Read-back verification", "Access-permission design"] },
    { no: 104, title: "RF Calibration State Machines", levels: [5, 6], track: "RF Control and SoC Integration", priority: null, items: [
      "Calibration sequencing", "State transitions", "Timeout and error recovery", "Stored calibration data", "Temperature-triggered recalibration"] },
    { no: 105, title: "RF SoC Hardware-Software Co-Design", levels: [5, 6], track: "RF Control and SoC Integration", priority: null, items: [
      "Hardware-software partitioning", "Driver stack design", "Firmware bring-up", "DMA and interrupt design", "Real-time control loops"] },

    // D. Advanced UHF communication protocols
    { no: 106, title: "IEEE 802.11 Physical Layer Engineering", levels: [4, 6], track: "Wireless Protocols", priority: null, items: [
      "OFDM PHY implementation", "Synchronization", "Channel coding, interleaving, and bit mapping", "Error vector magnitude", "Packet error rate", "Adjacent-channel leakage"] },
    { no: 107, title: "Bluetooth RF PHY and Baseband Engineering", levels: [4, 6], track: "Wireless Protocols", priority: null, items: [
      "Bluetooth RF PHY", "Packet structures", "Channel hopping", "Coexistence"] },
    { no: 108, title: "IEEE 802.15.4 PHY and MAC Engineering", levels: [4, 6], track: "Wireless Protocols", priority: null, items: [
      "802.15.4 physical-layer requirements", "Medium access", "Low-rate network operation"],
      note: "IEEE 802.15.4 defines PHY and MAC requirements for low-rate networks." },
    { no: 109, title: "LoRa and LoRaWAN RF Engineering", levels: [4, 6], track: "Wireless Protocols", priority: null, items: [
      "LoRa chirp spread-spectrum modulation", "LoRa demodulation", "LoRaWAN regional channel parameters"],
      note: "LoRaWAN defines regional channel parameters." },
    { no: 110, title: "Cellular LTE/5G NR Sub-3 GHz RF Engineering", levels: [4, 6], track: "Wireless Protocols", priority: null, items: [
      "LTE and 5G duplexing", "Carrier aggregation", "Receiver coexistence", "Error vector magnitude", "Adjacent-channel leakage ratio"] },
    { no: 111, title: "Low-Power UHF IoT Radio Architecture", levels: [4, 6], track: "Wireless Protocols", priority: null, items: [
      "UHF IoT receiver sensitivity", "Energy optimization", "Duty-cycled operation"] },
    { no: 112, title: "Wireless MAC and Cross-Layer Optimization", levels: [5, 6], track: "Wireless Protocols", priority: null, items: [
      "MAC scheduling", "Interference coordination", "Link adaptation", "Hardware accelerators for baseband processing"] },

    // E. Advanced UHF propagation and channel engineering
    { no: 113, title: "Tropospheric Propagation and Ducting", levels: [4, 6], track: "Propagation and Channels", priority: null, items: [
      "Atmospheric refractivity", "Tropospheric ducting", "Tropospheric scattering", "Earth curvature"] },
    { no: 114, title: "Advanced Diffraction and Terrain Modeling", levels: [4, 6], track: "Propagation and Channels", priority: null, items: [
      "Knife-edge diffraction", "Multiple-edge diffraction", "Terrain databases", "Geographical information systems", "Digital elevation models"] },
    { no: 115, title: "Indoor Electromagnetic Environment Modeling", levels: [4, 6], track: "Propagation and Channels", priority: null, items: [
      "Building penetration", "Indoor material models", "Floor penetration", "Vegetation losses"] },
    { no: 116, title: "UHF Propagation Model Standards", levels: [5, 6], track: "Propagation and Channels", priority: null, items: [
      "ITU-R P.1546 point-to-area prediction", "Propagation-model validation"],
      note: "ITU-R P.1546 provides a standardized framework for terrestrial point-to-area propagation prediction across frequencies that include UHF." },
    { no: 117, title: "Statistical Radio Coverage and Network Planning", levels: [5, 6], track: "Propagation and Channels", priority: null, items: [
      "Coverage probability", "Spatial signal variability", "Path-loss uncertainty", "Link availability"] },

    // F. Advanced UHF antenna and array engineering
    { no: 118, title: "Fundamental Antenna Bandwidth Limits", levels: [5, 6], track: "Antennas and Arrays", priority: null, items: [
      "Chu-Harrington bounds", "Bode-Fano matching limits"] },
    { no: 119, title: "Characteristic Mode Analysis", levels: [5, 6], track: "Antennas and Arrays", priority: null, items: [
      "Characteristic modes", "Modal current distributions"] },
    { no: 120, title: "Advanced Mutual Coupling Compensation", levels: [5, 6], track: "Antennas and Arrays", priority: null, items: [
      "Array coupling matrices", "Embedded element patterns", "Mutual coupling calibration"] },
    { no: 121, title: "Active Antenna Impedance and Scan Impedance", levels: [5, 6], track: "Antennas and Arrays", priority: null, items: [
      "Active reflection coefficients", "Array scan impedance", "Beam squint", "Array scan blindness"] },
    { no: 122, title: "Human-Body and Device-Antenna Interaction", levels: [5, 6], track: "Antennas and Arrays", priority: null, items: [
      "Human-body loading", "User proximity detuning", "Antenna efficiency reduction", "Antenna-enclosure interaction"] },
    { no: 123, title: "Advanced Antenna Tuning and Reconfiguration", levels: [5, 6], track: "Antennas and Arrays", priority: null, items: [
      "Adaptive antenna tuning", "Multiband antenna optimization", "Antenna-system electromagnetic co-simulation"] },

    // G. RF safety and human exposure
    { no: 124, title: "Specific Absorption Rate Engineering", levels: [4, 6], track: "RF Safety", priority: null, items: [
      "Specific absorption rate", "RF energy absorption in tissue", "Tissue dielectric properties", "Numerical SAR simulation"],
      note: "FCC regulations provide RF exposure requirements, including SAR-based evaluation for relevant frequencies within the UHF band." },
    { no: 125, title: "RF Exposure Modeling and Measurement", levels: [4, 6], track: "RF Safety", priority: null, items: [
      "Near-field exposure", "Whole-body exposure", "Localized exposure", "RF power density", "Exposure measurement uncertainty", "RF exposure compliance assessment"] },
    { no: 126, title: "Biomedical Electromagnetic Modeling", levels: [5, 6], track: "RF Safety", priority: null, items: [
      "Human-body electromagnetic models", "Medical device electromagnetic compatibility"] },

    // H. Advanced UHF verification and system engineering
    { no: 127, title: "Formal Verification of Digital RF Control", levels: [5, 6], track: "Verification and System Engineering", priority: null, items: [
      "SystemVerilog Assertions", "Formal state-machine verification"] },
    { no: 128, title: "Mixed-Signal Verification Methodologies", levels: [5, 6], track: "Verification and System Engineering", priority: null, items: [
      "UVM testbenches", "Mixed-signal behavioral models", "Verilog-AMS", "SystemVerilog real-number modeling", "Analog/digital co-simulation"] },
    { no: 129, title: "RF Hardware-in-the-Loop Verification", levels: [5, 6], track: "Verification and System Engineering", priority: null, items: [
      "Hardware-in-the-loop testing", "RF calibration verification", "Environmental verification"] },
    { no: 130, title: "RF System Digital Twins", levels: [6, 6], track: "Verification and System Engineering", priority: null, items: [
      "Digital-twin model correlation", "Digital-twin validation", "Simulation-to-measurement agreement metrics"] },
    { no: 131, title: "Automated RF Fault Injection", levels: [5, 6], track: "Verification and System Engineering", priority: null, items: [
      "RF fault injection", "Predictive fault analysis", "System-level regression testing"] },
    { no: 132, title: "Mission-Critical UHF System Reliability", levels: [5, 6], track: "Verification and System Engineering", priority: null, items: [
      "Reliability-based design optimization", "Environmental stress and qualification", "Failure-rate modeling"] },

    // I. Research-level multidisciplinary engineering
    { no: 133, title: "Advanced UHF System Identification", levels: [6, 6], track: "Research", priority: null, items: [
      "Nonlinear system identification", "Behavioral model extraction"] },
    { no: 134, title: "Physics-Informed RF Machine Learning", levels: [6, 6], track: "Research", priority: null, items: [
      "Physics-informed neural networks", "Surrogate electromagnetic models", "Uncertainty quantification"] },
    { no: 135, title: "Multidisciplinary RF Design Optimization", levels: [6, 6], track: "Research", priority: null, items: [
      "Bayesian optimization", "Multi-objective optimization", "Robust circuit optimization", "Statistical design-space exploration", "Automated RF design-space exploration", "Simulation-to-measurement correlation", "Reproducible research methodologies"] }
  ]
};

