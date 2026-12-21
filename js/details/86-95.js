// Descriptions and reading materials for chapters 86-95.
// Each chapter: desc (summary), reading (sources), items (one description per subtopic,
// in the same order as ROADMAP.chapters[].items). Reading entries with no u link to a Google Books search.
(window.TOPIC_DETAILS = window.TOPIC_DETAILS || {});
Object.assign(window.TOPIC_DETAILS, {
  86: {
    desc: "Solving Maxwell's equations for fields in bounded or open regions by imposing boundary conditions and radiation conditions.",
    reading: [
      { t: "Harrington, Time-Harmonic Electromagnetic Fields" },
      { t: "Jin, The Finite Element Method in Electromagnetics" }
    ],
    items: [
      "The wave equation for time-harmonic fields, which governs propagation and resonance.",
      "Writing a field as a sum of the natural modes of a region, which solves boundary problems exactly.",
      "The conditions that fields must satisfy at material interfaces and conductors.",
      "A response function for a point source, from which fields for any source are built.",
      "The condition that outgoing waves must satisfy at infinity, which selects the physical solution."
    ]
  },
  87: {
    desc: "Reciprocity and the network properties it implies, including symmetry of scattering matrices, passivity, and energy conservation.",
    reading: [
      { t: "Pozar, Microwave Engineering" },
      { t: "Harrington, Time-Harmonic Electromagnetic Fields" }
    ],
    items: [
      "The principle that exchanging source and receiver leaves the transfer response unchanged in linear media.",
      "Devices such as isolators and circulators that break reciprocity with magnetized materials.",
      "The symmetry of the scattering matrix that reciprocity imposes.",
      "The requirement that a passive network cannot deliver more power than it receives.",
      "Energy balance in lossy and lossless networks, which constrains their response."
    ]
  },
  88: {
    desc: "Describing the polarization of waves and how polarization mismatch and depolarization reduce the signal in real links.",
    reading: [
      { t: "Born and Wolf, Principles of Optics" },
      { t: "Balanis, Antenna Theory: Analysis and Design" }
    ],
    items: [
      "A vector that describes the complex amplitude and phase of the two orthogonal field components.",
      "Four parameters that describe partially polarized or unpolarized waves from measurable intensities.",
      "The loss that occurs when the transmit and receive polarizations do not match.",
      "The ratio of the major and minor axes of the polarization ellipse.",
      "Energy in the orthogonal polarization, which reduces the co-polarized signal.",
      "The loss of polarization purity caused by reflection, scattering, or propagation."
    ]
  },
  89: {
    desc: "How objects reradiate incident waves, the basis of radar cross section and of inverse problems that infer structure from scattered fields.",
    reading: [
      { t: "Balanis, Advanced Engineering Electromagnetics" },
      { t: "Skolnik, Introduction to Radar Systems" }
    ],
    items: [
      "The equivalent area that describes how much power an object scatters toward a radar.",
      "An approximation that uses the surface currents from geometric optics to predict scattering.",
      "Bending and spreading of waves around edges and corners of an object.",
      "The matrix that relates incident and scattered fields for a target in each polarization.",
      "Estimating the shape or material of an object from measured scattered fields."
    ]
  },
  90: {
    desc: "Guided modes on surfaces, in dielectric waveguides, and in coupled lines, with the dispersion that sets their bandwidth and loss.",
    reading: [
      { t: "Collin, Foundations for Microwave Engineering" },
      { t: "Pozar, Microwave Engineering" }
    ],
    items: [
      "Waves that travel along a boundary and decay away from it, such as those on a grounded dielectric layer.",
      "Guided waves in dielectric rods and slabs, used in antennas and some filters.",
      "Modes on pairs of lines that couple energy between them, used in filters and couplers.",
      "The change of mode velocity with frequency, which distorts signals and limits bandwidth.",
      "Computing the propagation constants and field patterns of guided modes numerically."
    ]
  },
  91: {
    desc: "The frequency dependence of material permittivity and permeability, and the causality constraints that tie loss to dispersion.",
    reading: [
      { t: "Jackson, Classical Electrodynamics" },
      { t: "Pozar, Microwave Engineering" }
    ],
    items: [
      "The complex permittivity whose real part stores energy and imaginary part dissipates it.",
      "The magnetic counterpart of permittivity, which matters for ferrites and magnetic materials.",
      "The ratio of loss to stored energy, used to compare materials.",
      "The response of a material that does not precede its cause, which ties loss and dispersion together.",
      "The integral relation between the real and imaginary parts of a causal response."
    ]
  },
  92: {
    desc: "Automated design of electromagnetic structures using gradients, topology changes, and constraints, including designs that hold up under manufacturing variation.",
    reading: [
      { t: "Boyd and Vandenberghe, Convex Optimization", u: "https://web.stanford.edu/~boyd/cvxbook/" },
      { t: "Jin, The Finite Element Method in Electromagnetics" }
    ],
    items: [
      "Computing the gradient of a performance measure with respect to all design variables in one extra simulation.",
      "Letting the optimizer add or remove material everywhere in a region to find new shapes.",
      "Specifying a target response and solving for the structure that produces it.",
      "Optimizing performance while keeping quantities such as size, loss, or field levels within limits.",
      "Designing so that performance stays acceptable under variations in dimensions and material."
    ]
  },
  93: {
    desc: "Transistor models for circuit simulation, from the BSIM family to small-signal and large-signal forms, and how their parameters are extracted from measurements.",
    reading: [
      { t: "BSIM model documentation, UC Berkeley device group", u: "https://bsim.berkeley.edu" },
      { t: "Razavi, RF Microelectronics" }
    ],
    items: [
      "The industry-standard physical transistor model family used for CMOS circuit simulation.",
      "Linear models around a bias point, used for gain, matching, and stability. Large-signal models add the nonlinear behavior needed for power and distortion.",
      "Fitting model parameters to measured device data so that simulations match silicon."
    ]
  },
  94: {
    desc: "Noise in RF circuits as correlated quantities, the measurement of noise parameters, and why noise and power matching differ.",
    reading: [
      { t: "Lee, The Design of CMOS Radio-Frequency Integrated Circuits" },
      { t: "Razavi, RF Microelectronics" }
    ],
    items: [
      "The matrix that describes how noise sources in a two-port are correlated with each other.",
      "Measuring the four noise parameters of a device from its noise figure at several source impedances.",
      "The source impedance that gives minimum noise figure, which generally differs from the conjugate match for maximum gain."
    ]
  },
  95: {
    desc: "Whether an RF amplifier or circuit is stable, and how loop gain, large-signal effects, and injection can create unwanted oscillations.",
    reading: [
      { t: "Razavi, RF Microelectronics" },
      { t: "Pozar, Microwave Engineering" }
    ],
    items: [
      "Circles on the Smith chart that show source and load impedances that cause instability.",
      "The gain around a feedback loop, which must stay below one where its phase is 180 degrees.",
      "Instability that appears only at large signal levels, such as compression or bias shift.",
      "A strong external signal that pulls an oscillator into lock at its own frequency.",
      "Oscillations at frequencies outside the intended band, often caused by parasitic feedback."
    ]
  }
});
