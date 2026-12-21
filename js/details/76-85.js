// Descriptions and reading materials for chapters 76-85.
// Each chapter: desc (summary), reading (sources), items (one description per subtopic,
// in the same order as ROADMAP.chapters[].items). Reading entries with no u link to a Google Books search.
(window.TOPIC_DETAILS = window.TOPIC_DETAILS || {});
Object.assign(window.TOPIC_DETAILS, {
  76: {
    desc: "How other signals and internal transmitters degrade a UHF receiver, and how engineers budget, measure, and mitigate that interference.",
    reading: [
      { t: "Rappaport, Wireless Communications: Principles and Practice" },
      { t: "Ott, Electromagnetic Compatibility Engineering" }
    ],
    items: [
      "An interferer on the same frequency as the wanted signal.",
      "An interferer on a neighboring channel that leaks through the receive filter.",
      "A strong out-of-band signal that drives the receiver into compression and reduces its gain.",
      "Two strong signals that mix in the receiver and produce a product inside the band.",
      "Leakage from a transmitter into its own or a nearby receiver.",
      "Harmonics of a transmitter or oscillator that fall in another band.",
      "Phase noise of a strong interferer that mixes with a nearby signal and degrades reception.",
      "A radio's own transmitter desensitizing its own receiver.",
      "How much isolation the antennas and filters provide between transmit and receive.",
      "Several radios in one device, such as Wi-Fi, Bluetooth, and cellular, sharing space and spectrum.",
      "A strong nearby signal that reduces a receiver's sensitivity without a single clear spur.",
      "Coupling between frequency bands in the same device or structure.",
      "Nonlinear contacts that generate intermodulation in the receive band.",
      "Cancelling a known interferer by subtracting an estimate of it.",
      "Measuring the spectrum to find and characterize interferers.",
      "Allocating the allowed interference level among the contributors in a system.",
      "Testing a radio against standard interference scenarios.",
      "Reducing interference through frequency planning, filtering, and time coordination."
    ]
  },
  77: {
    desc: "How spectrum is allocated, assigned, and planned so that cellular, broadcast, and other services can share UHF without harmful interference.",
    reading: [
      { t: "ITU Radio Regulations", u: "https://www.itu.int" },
      { t: "Rappaport, Wireless Communications: Principles and Practice" }
    ],
    items: [
      "Assigning bands to services in a country or region.",
      "Deciding which channels each transmitter uses.",
      "Reusing the same frequency in distant cells or sites to increase capacity.",
      "Coordinating channels next to each other to limit adjacent interference.",
      "Predicting interference between systems before they operate.",
      "Predicting the service area of a network or transmitter.",
      "How much of a band is used in a given place and time.",
      "The width of a channel, which sets data rate and spectrum use.",
      "Unused spectrum between channels that protects neighboring services.",
      "Limits on power in each frequency offset, set by regulators or standards.",
      "Frequency planning for cellular networks, including reuse patterns.",
      "Frequency planning for broadcast networks, including coverage and protection.",
      "Coordinating frequencies between operators or organizations.",
      "Radios that sense the spectrum and choose unused channels automatically.",
      "Rules that let multiple users share the same band under defined conditions.",
      "Meeting national and regional rules for use of the spectrum."
    ]
  },
  78: {
    desc: "Converting RF and IF signals to digits and back, and the sampling, noise, and linearity limits that set the performance of converters.",
    reading: [
      { t: "Razavi, Principles of Data Conversion System Design" },
      { t: "Schreier and Temes, Understanding Delta-Sigma Data Converters" }
    ],
    items: [
      "Sampling the RF signal directly without a mixer, which needs very high sampling rates.",
      "Sampling a bandpass signal at a rate set by its bandwidth, so the band aliases cleanly into baseband.",
      "Sampling below the signal's highest frequency, folding the band down to a lower frequency.",
      "A converter that uses several stages, each resolving a few bits, for high speed.",
      "A converter that uses a binary search with a comparator for moderate speed and low power.",
      "A converter with one comparator per level, which is the fastest and most power-hungry.",
      "Several converters operating in turns to multiply the effective sampling rate.",
      "Generating an RF or IF output directly from a DAC, which removes the need for an analog upconverter.",
      "A current-steering DAC that uses an array of current sources to produce the output.",
      "Random variation in the timing of samples, which adds noise that rises with signal frequency.",
      "Uncertainty in the moment the sample is taken, which adds noise.",
      "The noise floor set by the finite number of converter levels.",
      "Converter resolution after accounting for noise and distortion, in bits.",
      "The ratio between the signal and the largest spur in the output.",
      "Spurs from converter nonlinearity that appear at harmonic frequencies.",
      "Spurs caused by mismatch between the time-interleaved converters.",
      "Correcting mismatch and errors in the digital domain.",
      "Connecting the converter to the RF front end, including filters, drive, and clocking."
    ]
  },
  79: {
    desc: "Generating and distributing the clocks that every UHF transmitter and receiver depends on, including phase noise, jitter, and time alignment across many channels.",
    reading: [
      { t: "Razavi, RF Microelectronics" },
      { t: "Best, Phase-Locked Loops: Design, Simulation, and Applications" }
    ],
    items: [
      "The basic oscillator that sets the frequency reference for the system.",
      "A temperature-compensated crystal oscillator, which holds frequency over temperature.",
      "An oven-controlled crystal oscillator, which holds frequency tightly at higher cost and power.",
      "Generating many output frequencies from a reference, usually with a PLL.",
      "Routing the clock to all chips and converters with matched delay and low noise.",
      "The PLL architectures used for synthesis, including integer-N and fractional-N.",
      "Timing errors in the clock, which set the noise floor in converters and mixers.",
      "The frequency-domain noise of an oscillator, which limits channel separation.",
      "Making data and control events occur at fixed, predictable times.",
      "Keeping several channels aligned in phase and time.",
      "A receiver whose channels maintain a fixed phase relation for beamforming or direction finding.",
      "A transmitter whose channels maintain a fixed phase relation for beamforming.",
      "Adjusting clock phase and delay so signals line up across devices.",
      "Distributing an accurate time reference over the network or cables.",
      "Calibrating frequency offsets against a reference.",
      "Keeping radio sites synchronized over distance, such as for network timing."
    ]
  },
  80: {
    desc: "Using the physical properties of a radio to identify and authenticate devices, and protecting radio control and hardware from attack.",
    reading: [
      { t: "Tehranipoor and Koushanfar, Hardware Security" },
      { t: "NIST cybersecurity publications", u: "https://www.nist.gov" }
    ],
    items: [
      "Identifying a transmitter from small imperfections in its analog hardware.",
      "Verifying a device's identity using properties of its physical layer rather than only keys.",
      "Protecting the commands that configure the radio from tampering.",
      "A root of trust built into hardware that anchors secure boot and keys.",
      "Recovering secret data from power, timing, or electromagnetic leakage.",
      "Testing that the security features resist the attacks they are designed for."
    ]
  },
  81: {
    desc: "Heat generated by UHF power amplifiers and chips, and how temperature, package, and mechanical stress limit power and reliability.",
    reading: [
      { t: "JEDEC standards", u: "https://www.jedec.org" },
      { t: "Pozar, Microwave Engineering" }
    ],
    items: [
      "Coupled electrical and thermal behavior, where heat changes the electrical performance.",
      "The temperature of the active region in a transistor, which sets reliability.",
      "How much a path resists heat flow, expressed as a thermal impedance over time.",
      "The package and heat sink that remove heat from the chip.",
      "How a power amplifier heats itself, which changes its gain and linearity.",
      "Stress from differing thermal expansion of materials, which can crack joints."
    ]
  },
  82: {
    desc: "Building test features into the chip so that RF functions can be tested in production with high coverage and low cost.",
    reading: [
      { t: "Bushnell and Agrawal, Essentials of Electronic Testing" },
      { t: "Razavi, RF Microelectronics" }
    ],
    items: [
      "Routing a transmitted signal back into the receiver to test the chain without external equipment.",
      "Small sensors on the chip that report temperature, voltage, or process condition.",
      "Test circuitry built into the chip that measures RF performance without a bench instrument.",
      "Calibrating each part in production to compensate for its own variations.",
      "Connecting digital scan chains to the RF test structures.",
      "The fraction of faults or specifications the test set covers.",
      "Designing the chip so it can be produced reliably and at good yield."
    ]
  },
  83: {
    desc: "Bringing up new silicon, measuring it on wafer, and tying measured results back to the design model to find and fix problems.",
    reading: [
      { t: "Bushnell and Agrawal, Essentials of Electronic Testing" },
      { t: "NIST measurement services", u: "https://www.nist.gov" }
    ],
    items: [
      "The first power-on and functional checks of new silicon.",
      "Measuring RF performance on the wafer with probes before packaging.",
      "Measuring performance across process, voltage, and temperature corners.",
      "Comparing measured silicon with the simulated design to find the source of differences.",
      "Finding the physical cause of a failed part, using imaging and electrical tests.",
      "Documenting known defects in silicon and any workarounds."
    ]
  },
  84: {
    desc: "Traceable RF measurements and the calibration, de-embedding, and uncertainty methods that make those measurements credible.",
    reading: [
      { t: "NIST, CalNet on-wafer calibration", u: "https://www.nist.gov" },
      { t: "Pozar, Microwave Engineering" }
    ],
    items: [
      "A chain of calibrations linking each measurement to a national standard.",
      "A calibration method using several lines of different lengths to set the reference plane.",
      "Removing the effect of the test fixture from the measured data.",
      "Calibrating probes on the wafer so measurements reflect the device alone.",
      "Extracting the noise parameters of a device from measured noise figures.",
      "Listing every source of error and combining them into a total uncertainty."
    ]
  },
  85: {
    desc: "Using integrated system models, optimization, and machine learning to explore designs and build digital twins, with reproducible experiments.",
    reading: [
      { t: "Boyd and Vandenberghe, Convex Optimization", u: "https://web.stanford.edu/~boyd/cvxbook/" },
      { t: "Rasmussen and Williams, Gaussian Processes for Machine Learning", u: "https://gaussianprocess.org/gpml/" }
    ],
    items: [
      "Models that combine RF, digital, and system behavior in one simulation.",
      "Optimization methods that account for variation and uncertainty in the design.",
      "Learning models from data to speed up design and prediction.",
      "Fast approximate models that replace slow simulations during design.",
      "A model that mirrors a physical system and is updated with its measurements.",
      "Recording data, code, and settings so experiments can be repeated and checked."
    ]
  }
});
