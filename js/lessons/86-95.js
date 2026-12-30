// Full lessons for chapters 86-95 (boundary-value problems, reciprocity, polarization, scattering, guided waves, material dispersion, EM optimization, compact models, noise correlation, stability).
// Each lesson: intro, sections, example (question and worked answer), practice (question and answer).
(window.TOPIC_LESSONS = window.TOPIC_LESSONS || {});
Object.assign(window.TOPIC_LESSONS, {
  86: {
    intro: "A boundary-value problem asks for fields inside a region given conditions on its boundary. Solving one exactly, or choosing a numerical method, is the core task of electromagnetic analysis.",
    sections: [
      { h: "Helmholtz equation", p: [
        "For time-harmonic fields in a homogeneous region, each field component satisfies the Helmholtz equation, with wavenumber k set by frequency and material."
      ], eq: "(nabla^2 + k^2) psi = 0,   k = omega sqrt(mu eps)" },
      { h: "Radiation condition", p: [
        "In an unbounded region, the solution must represent waves that travel outward and decay with distance. This condition picks the physical solution among the mathematical ones."
      ] }
    ],
    example: {
      q: "What is the wavenumber k in free space at 3 GHz?",
      a: "k = 2 pi f / c = 2 pi x 3e9 / 3e8 = 62.8 rad/m."
    },
    practice: [
      { q: "What is k in free space at 300 MHz?", a: "6.28 rad/m." },
      { q: "Why is a radiation condition needed?", a: "Without it the mathematics allows incoming waves from infinity, which have no physical source." }
    ]
  },
  87: {
    intro: "Reciprocity says that for most linear, passive media, swapping source and receiver gives the same transfer. It reduces work in antenna measurement and network analysis.",
    sections: [
      { h: "Reciprocal networks", p: [
        "A reciprocal network has a symmetric scattering matrix, so S12 equals S21. Nonreciprocal parts such as ferrite isolators break this symmetry on purpose."
      ], eq: "S_ij = S_ji" },
      { h: "Passivity", p: [
        "A passive network cannot return more power than it receives, which limits the magnitude of every S-parameter."
      ] }
    ],
    example: {
      q: "A reciprocal two-port has S21 = 0.7 at 2 GHz. What is S12?",
      a: "S12 = 0.7."
    },
    practice: [
      { q: "A circulator is measured with S21 = 0.9 and S12 = 0.01. Is it reciprocal?", a: "No. Its S-matrix is nonreciprocal, as a circulator must be." },
      { q: "Why does reciprocity help antenna measurement?", a: "One measurement with a known setup can give both transmit and receive patterns." }
    ]
  },
  88: {
    intro: "Polarization describes the orientation of the electric field. A mismatch between transmit and receive polarizations costs signal power, and real channels depolarize waves.",
    sections: [
      { h: "Polarization loss", p: [
        "A linearly polarized receiver loses power when its polarization is rotated relative to the incoming wave. The loss is the cosine squared of the angle between the two polarizations."
      ], eq: "L_pol = cos^2(theta)" },
      { h: "Stokes parameters", p: [
        "Four Stokes parameters describe the total power, the two linear polarization components, and the circular component. They can describe partially polarized waves."
      ] }
    ],
    example: {
      q: "A linear receiver is rotated 30 degrees from the incoming wave. What is the polarization loss?",
      a: "cos^2(30) = 0.75, so the loss is -1.25 dB."
    },
    practice: [
      { q: "The same receiver is rotated 60 degrees. What is the loss in dB?", a: "cos^2(60) = 0.25, so the loss is -6.0 dB." },
      { q: "What does an axial ratio of 3 dB mean?", a: "The polarization is elliptical, and the ratio of its axes is 1.41 in amplitude." }
    ]
  },
  89: {
    intro: "Scattering is how an object reradiates an incident wave. Radar cross section (RCS) is the measure of how much an object scatters back to the radar.",
    sections: [
      { h: "Radar cross section", p: [
        "RCS is the area that would give the same echo if it scattered isotropically. Large flat plates in a normal direction have large RCS, and shapes that deflect energy away have small RCS."
      ], eq: "sigma = 4 pi R^2 |E_s|^2 / |E_i|^2 (far field)" },
      { h: "Physical optics", p: [
        "For a large smooth object, physical optics approximates the surface current as the incident field on the lit side, and zero on the shadow side. It gives a fast estimate of RCS."
      ] }
    ],
    example: {
      q: "A flat plate has an RCS of 1 m^2 in a particular direction. What is its RCS in dBsm?",
      a: "10 log10(1) = 0 dBsm."
    },
    practice: [
      { q: "A target has RCS 0.01 m^2. What is it in dBsm?", a: "-20 dBsm." },
      { q: "Why does a flat plate reflect strongly at normal incidence?", a: "All the reflected energy returns in the direction of the source, so the plate's specular echo is large." }
    ]
  },
  90: {
    intro: "A guided wave travels along a structure such as a dielectric slab or a pair of coupled lines. Its modes have their own speed and loss, and dispersion means that speed changes with frequency.",
    sections: [
      { h: "Surface-wave modes", p: [
        "A surface wave travels along a boundary and decays away from it. It exists only when the surrounding medium has a lower permittivity than the guiding region."
      ] },
      { h: "Dispersion", p: [
        "Each mode has its own propagation constant beta(omega). The group velocity is the slope of that curve, and it sets how fast a pulse travels."
      ], eq: "v_g = d omega / d beta" }
    ],
    example: {
      q: "A mode has beta = 100 rad/m at 2 GHz and beta = 110 rad/m at 2.2 GHz. Estimate its group velocity.",
      a: "v_g = (2 pi x 2.2e9 - 2 pi x 2e9) / (110 - 100) = 1.26e9 / 10 = 1.26e8 m/s."
    },
    practice: [
      { q: "A mode has beta = 50 rad/m at 1 GHz and 52 rad/m at 1.05 GHz. What is the group velocity?", a: "(2 pi x 0.05e9) / 2 = 1.57e8 m/s." },
      { q: "What does dispersion do to a pulse?", a: "Different frequencies travel at different speeds, so the pulse spreads in time." }
    ]
  },
  91: {
    intro: "Material properties change with frequency. Causality ties the loss to the dispersion, so a material's permittivity cannot be chosen independently at each frequency.",
    sections: [
      { h: "Complex permittivity", p: [
        "Permittivity is complex. The real part stores energy and the imaginary part dissipates it. The loss tangent is their ratio."
      ], eq: "eps = eps' - j eps''" },
      { h: "Kramers-Kronig", p: [
        "For a causal material, the real and imaginary parts of the response are related by an integral. Measuring one over a wide band lets you check the other."
      ] }
    ],
    example: {
      q: "A material has eps' = 4 and eps'' = 0.008. What is its loss tangent?",
      a: "tan(delta) = 0.008 / 4 = 0.002."
    },
    practice: [
      { q: "A material has tan(delta) = 0.01 and eps' = 9. What is eps''?", a: "0.09." },
      { q: "Why can't a designer choose permittivity freely at each frequency?", a: "Causality requires the real and imaginary parts to be linked, so a wrong loss at one frequency implies a wrong dispersion elsewhere." }
    ]
  },
  92: {
    intro: "Electromagnetic optimization adjusts a structure's shape or material to improve a performance measure. Gradients from an adjoint solve make large problems practical.",
    sections: [
      { h: "Adjoint method", p: [
        "An adjoint simulation gives the gradient of a performance measure with respect to every design variable from only two solves. Gradient methods then move the design toward better performance."
      ] },
      { h: "Robust design", p: [
        "Robust design optimizes the expected performance under variation, not just the nominal one. The result tolerates manufacturing errors."
      ] }
    ],
    example: {
      q: "A design has 500 variables. How many simulations does a direct finite-difference gradient need, compared with the adjoint method?",
      a: "Finite differences need about 501 solves (one nominal and one per variable). The adjoint needs about 2."
    },
    practice: [
      { q: "Why does topology optimization change the shape of the structure?", a: "It lets material be added or removed in every cell, so the optimizer can find shapes that a designer would not draw." },
      { q: "What is robust optimization?", a: "Optimizing performance over a range of variations, so the design still meets its target when parts differ from the nominal values." }
    ]
  },
  93: {
    intro: "A compact model describes a transistor's behavior with equations that a circuit simulator can solve quickly. BSIM is the standard family for CMOS.",
    sections: [
      { h: "Small-signal and large-signal models", p: [
        "A large-signal model describes the device over its full range. A small-signal model is its linearization around one bias point and is used for gain, matching, and noise."
      ] },
      { h: "Parameter extraction", p: [
        "Model parameters are fitted to measured current and capacitance data. A model is only as good as the data it was fitted to, so extraction is repeated across bias, temperature, and geometry."
      ] }
    ],
    example: {
      q: "A device's transconductance is measured as 40 mS at one bias. A small-signal model predicts 42 mS. What is the error?",
      a: "(42 - 40) / 40 = 5%."
    },
    practice: [
      { q: "A model predicts 1.0 mA and the measurement is 0.95 mA. What is the error?", a: "5.3%." },
      { q: "Why extract parameters over several bias points?", a: "A model fitted at one bias can fail elsewhere, so data across the operating range is needed for accuracy." }
    ]
  },
  94: {
    intro: "Noise in a two-port is described by correlated sources, not single numbers. The noise figure depends on the source impedance, and its optimum usually differs from the maximum gain match.",
    sections: [
      { h: "Noise parameters", p: [
        "The four noise parameters Fmin, Rn, and the optimum source impedance Gamma_opt describe a device's noise for any source. Noise figure at any source is computed from them."
      ], eq: "F = F_min + (4 Rn / Z0) |Gamma_s - Gamma_opt|^2 / ((1 - |Gamma_s|^2) |1 + Gamma_opt|^2)" },
      { h: "Noise match versus power match", p: [
        "The source impedance for minimum noise is generally not the conjugate of the input impedance. An LNA therefore accepts a little gain loss to reach low noise."
      ] }
    ],
    example: {
      q: "A device has F_min = 1.0 (0 dB) at the optimum source. What is its noise figure at a source with |Gamma_s - Gamma_opt| giving a 0.5 dB penalty?",
      a: "The noise figure rises by 0.5 dB, to 0.5 dB."
    },
    practice: [
      { q: "Why is a power-matched LNA not always the lowest-noise design?", a: "The power-match impedance differs from the noise-optimum impedance, so matching for power raises the noise figure." },
      { q: "What is Fmin?", a: "The lowest noise factor the device can reach, at the optimum source impedance." }
    ]
  },
  95: {
    intro: "A circuit that oscillates unintentionally can damage its neighbors and fail its tests. Stability analysis finds those conditions before fabrication.",
    sections: [
      { h: "Stability circles", p: [
        "Stability circles on the Smith chart show source and load impedances that make the device unstable. The design must keep the source and load outside these regions."
      ] },
      { h: "Loop gain", p: [
        "An oscillation starts when the loop gain reaches one with zero phase. Checking the loop gain at each frequency finds it before the circuit is built."
      ], eq: "T(s) = 1 at angle(T) = 0" }
    ],
    example: {
      q: "A feedback loop has gain 1.2 at 0 degrees phase. Will it oscillate?",
      a: "Yes. The loop gain exceeds one with zero phase, so it oscillates."
    },
    practice: [
      { q: "A loop has gain 0.8 at 0 degrees. Is it stable there?", a: "Yes, the gain is below one at zero phase." },
      { q: "What is injection locking?", a: "A strong external signal pulls an oscillator to lock at the injected frequency." }
    ]
  }
});
