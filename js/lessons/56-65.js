// Full lessons for chapters 56-65 (propagation, channel sounding, antenna and OTA measurement, miniaturization, near field, MEMS, acoustic devices, multiplexers, materials).
// Each lesson: intro, sections, example (question and worked answer), practice (question and answer).
(window.TOPIC_LESSONS = window.TOPIC_LESSONS || {});
Object.assign(window.TOPIC_LESSONS, {
  56: {
    intro: "Propagation models predict path loss, fading, and spread for a given site. Engineers choose deterministic models (ray tracing) for known geometry and statistical models for planning across many sites.",
    sections: [
      { h: "Log-distance path loss", p: [
        "Measured loss in most environments grows with distance raised to a path-loss exponent n. Free-space loss has n = 2. Cities and buildings often give n between 3 and 4."
      ], eq: "PL(d) = PL(d0) + 10 n log10(d / d0)" },
      { h: "Fading and shadowing", p: [
        "Small-scale fading comes from multipath interference and changes over a fraction of a wavelength. Shadowing comes from obstacles and varies over tens of meters. Models use a random term for each."
      ] }
    ],
    example: {
      q: "At 900 MHz, the path loss at 1 m is 31.5 dB. Estimate the loss at 100 m with n = 3.5.",
      a: "PL = 31.5 + 35 x log10(100) = 31.5 + 35 = 66.5 dB."
    },
    practice: [
      { q: "Estimate the loss at 50 m with n = 2.7 (same reference).", a: "31.5 + 27 x log10(50) = 31.5 + 45.9 = 77.4 dB." },
      { q: "Why does a model need both fading and shadowing terms?", a: "Fading varies within a wavelength, and shadowing varies over tens of meters. Each affects link design at a different scale." }
    ]
  },
  57: {
    intro: "Channel sounding measures how a radio channel responds in time, frequency, space, and polarization. Its summary numbers, delay spread and Doppler spread, set the design of the modem and equalizer.",
    sections: [
      { h: "Delay spread", p: [
        "The RMS delay spread is the spread of path delays weighted by path power. Larger spread means more frequency selectivity."
      ], eq: "tau_rms = sqrt( sum(P tau^2)/sum(P) - (sum(P tau)/sum(P))^2 )" },
      { h: "Coherence bandwidth and time", p: [
        "Coherence bandwidth is roughly the inverse of the delay spread, and coherence time is roughly the inverse of the maximum Doppler shift. The Doppler shift is v f / c."
      ], eq: "B_c ~ 1 / (5 tau_rms),   f_D = v f / c,   T_c ~ 0.42 / f_D" }
    ],
    example: {
      q: "Two equal-power paths arrive at 0 and 1 microseconds. What is the RMS delay spread?",
      a: "Mean = 0.5 us, second moment = 0.5 us^2, variance = 0.25 us^2, so tau_rms = 0.5 us."
    },
    practice: [
      { q: "A channel has tau_rms = 100 ns. What is its coherence bandwidth?", a: "About 2 MHz." },
      { q: "A vehicle moves at 30 m/s at 900 MHz. What is the Doppler shift and coherence time?", a: "f_D = 30 x 9e8 / 3e8 = 90 Hz, T_c about 4.7 ms." }
    ]
  },
  58: {
    intro: "Antenna measurement must give the gain, pattern, and efficiency with a known uncertainty. Gain comparison with a calibrated reference is the most common method.",
    sections: [
      { h: "Gain by comparison", p: [
        "Place a calibrated reference antenna and the device under test (DUT) in the same position. The DUT gain equals the reference gain plus the difference in received power, measured with the same setup."
      ], eq: "G_DUT = G_ref + (P_DUT - P_ref)" },
      { h: "Far-field distance", p: [
        "A measurement is in the far field when the distance exceeds about twice the square of the largest dimension divided by the wavelength."
      ], eq: "R_ff = 2 D^2 / lambda" }
    ],
    example: {
      q: "A reference antenna has 10 dBi gain. The DUT reads 3 dB higher. What is the DUT gain?",
      a: "10 + 3 = 13 dBi."
    },
    practice: [
      { q: "What is the far-field distance for a 1 m antenna at 900 MHz?", a: "2 x 1^2 / 0.333 = 6 m." },
      { q: "Why must the reference and DUT be measured in the same position?", a: "Any change in position changes the path, cables, and reflections, so the power difference would include errors that are not gain." }
    ]
  },
  59: {
    intro: "Over-the-air (OTA) testing measures a device's radiated performance, because its antenna, body, and enclosure all change the result. The main metrics are radiated power and radiated sensitivity.",
    sections: [
      { h: "Total radiated power", p: [
        "TRP is the total power the device radiates, found by integrating the measured EIRP over the sphere. In practice, a set of measurement points approximates the integral, and the average is taken in linear units, not dB."
      ], eq: "TRP = (1 / N) sum( EIRP_i ) in linear units" },
      { h: "Sensitivity", p: [
        "TRS is the input power, averaged over the sphere, needed to reach a target error rate. TIS is the isotropic equivalent of that level. A lower value means better receive performance."
      ] }
    ],
    example: {
      q: "Two measured EIRP points are 10 dBm and 0 dBm. What is the average in linear units, expressed in dBm?",
      a: "(10 mW + 1 mW) / 2 = 5.5 mW, which is 7.4 dBm."
    },
    practice: [
      { q: "A device is measured at 20 dBm and 10 dBm, equal weight. What is the average in dBm?", a: "(100 mW + 10 mW) / 2 = 55 mW, which is 17.4 dBm." },
      { q: "Why average in linear units?", a: "dB values cannot be added or averaged directly. Averaging dB values gives the wrong total power." }
    ]
  },
  60: {
    intro: "An electrically small antenna is much smaller than a wavelength. The Chu limit sets the smallest Q such an antenna can have, and Q limits bandwidth.",
    sections: [
      { h: "Chu limit", p: [
        "For a sphere of radius a that encloses the antenna, the lowest achievable Q depends on ka, where k is the wave number. Smaller antennas need higher Q, which means narrower bandwidth."
      ], eq: "Q_min = 1 / (ka)^3 + 1 / (ka),   ka = 2 pi a / lambda" },
      { h: "Practical miniaturization", p: [
        "Meanders, high-permittivity loading, and adaptive matching reduce size. Each one adds loss or narrows the band, so a designer trades size against efficiency and bandwidth."
      ] }
    ],
    example: {
      q: "Estimate Q_min for an antenna whose enclosing radius is 0.1 wavelength.",
      a: "ka = 0.628. Q_min = 1 / 0.248 + 1 / 0.628 = 4.04 + 1.59 = 5.6."
    },
    practice: [
      { q: "Estimate Q_min for a radius of 0.05 wavelength.", a: "ka = 0.314, Q_min = 32.3 + 3.2 = 35.5." },
      { q: "Why does a smaller antenna have a narrower bandwidth?", a: "The minimum Q rises as the size shrinks, and bandwidth is roughly inversely proportional to Q." }
    ]
  },
  61: {
    intro: "Near-field engineering covers the region close to an antenna, where field patterns are not yet stable. Measurements there need care, and the near-to-far-field transform converts them to a far-field pattern.",
    sections: [
      { h: "Field regions", p: [
        "The reactive near field lies within about one-sixth of a wavelength of the antenna. Between that and the far field is the radiating near field, where the pattern changes with distance."
      ], eq: "reactive boundary ~ lambda / (2 pi)" },
      { h: "Near-to-far-field transform", p: [
        "Measuring the field over a plane or sphere and applying a transform gives the far-field pattern. This avoids the large distance a far-field range needs."
      ] }
    ],
    example: {
      q: "Where does the reactive near field end at 900 MHz?",
      a: "lambda = 33.3 cm, so the boundary is about 33.3 / (2 pi) = 5.3 cm."
    },
    practice: [
      { q: "Where does the reactive near field end at 2.4 GHz?", a: "About 2.0 cm." },
      { q: "Why is a near-field scan useful when the range is small?", a: "It measures the field close to the antenna, and a transform gives the far-field pattern without a long test distance." }
    ]
  },
  62: {
    intro: "An RF MEMS switch moves a membrane by an electrostatic force. Its pull-in voltage sets how much actuation voltage it needs.",
    sections: [
      { h: "Pull-in voltage", p: [
        "A parallel-plate actuator collapses when the electrostatic force overcomes the spring. The pull-in voltage depends on the spring constant, gap, and area."
      ], eq: "V_pi = sqrt( 8 k g^3 / (27 eps0 A) )" },
      { h: "Contact and reliability", p: [
        "A MEMS switch has contact resistance that adds loss, and its contacts wear, stick, or charge. Reliability tests count cycles and check resistance drift."
      ] }
    ],
    example: {
      q: "A switch has k = 20 N/m, gap g = 2 um, and area A = 100 um x 100 um. Find V_pi.",
      a: "g^3 = 8e-18 m^3, A = 1e-8 m^2. V_pi = sqrt(8 x 20 x 8e-18 / (27 x 8.85e-12 x 1e-8)) = 23 V."
    },
    practice: [
      { q: "Find V_pi for g = 1 um with the same k and A.", a: "sqrt(8 x 20 x 1e-18 / 2.39e-18) = 8.2 V." },
      { q: "Why does a smaller gap lower the pull-in voltage?", a: "The electrostatic force grows as the gap shrinks, so the actuator collapses at a lower voltage." }
    ]
  },
  63: {
    intro: "Surface acoustic wave (SAW) and bulk acoustic wave (BAW) devices convert electrical signals to mechanical waves in piezoelectric material. Their resonant frequency depends on the wave speed and the dimension.",
    sections: [
      { h: "BAW thickness resonance", p: [
        "A BAW film resonates when its thickness is half an acoustic wavelength. Thin films therefore set the frequency, which is why BAW filters reach UHF and above."
      ], eq: "f = v / (2 t)" },
      { h: "Loss and filter synthesis", p: [
        "Acoustic loss in the material and electrodes sets the resonator Q. Filters are built by combining resonators in ladder or lattice form, with each series and shunt resonator tuned to a different frequency."
      ] }
    ],
    example: {
      q: "An AlN film has longitudinal wave speed 11,000 m/s and thickness 2.75 um. What is its resonant frequency?",
      a: "f = 11000 / (2 x 2.75e-6) = 2.0 GHz."
    },
    practice: [
      { q: "What film thickness gives 2.4 GHz in the same material?", a: "t = 11000 / (2 x 2.4e9) = 2.3 um." },
      { q: "Why does a BAW filter need separate series and shunt resonators?", a: "A ladder filter places its series resonators in the signal path and its shunt resonators to ground, and their different tuning sets the passband." }
    ]
  },
  64: {
    intro: "A duplexer lets transmit and receive share one antenna. Its isolation keeps the strong transmit signal out of the sensitive receiver.",
    sections: [
      { h: "Isolation", p: [
        "Isolation is the attenuation from the transmit port to the receive port. The leakage level at the receiver is the transmit power minus the isolation."
      ], eq: "leakage (dBm) = P_tx (dBm) - isolation (dB)" },
      { h: "Insertion loss and passband", p: [
        "Each channel of a multiplexer adds insertion loss in its own band. Lower loss improves the output power and the noise figure of the receiver."
      ] }
    ],
    example: {
      q: "A transmitter delivers 40 dBm and the duplexer isolation is 50 dB. What leaks into the receiver?",
      a: "40 - 50 = -10 dBm."
    },
    practice: [
      { q: "A 20 W transmitter (43 dBm) has 60 dB isolation. What leaks into the receiver?", a: "-17 dBm." },
      { q: "Why does a receiver need more isolation when the transmit power is higher?", a: "The leakage rises one-for-one with transmit power, so the same isolation gives more leakage." }
    ]
  },
  65: {
    intro: "Dielectric materials set the loss and wavelength of a circuit. Their loss tangent and permittivity must be known at the operating frequency.",
    sections: [
      { h: "Loss tangent and Q", p: [
        "The loss tangent is the ratio of imaginary to real permittivity. The dielectric Q is its inverse, which sets the loss in resonators."
      ], eq: "tan(delta) = eps'' / eps',   Q_d = 1 / tan(delta)" },
      { h: "Dielectric attenuation", p: [
        "A transmission line's dielectric attenuation in dB per meter grows with the square root of permittivity and with the loss tangent, and falls with wavelength."
      ], eq: "alpha_d (dB/m) = 27.3 sqrt(er) tan(delta) / lambda0" }
    ],
    example: {
      q: "A material has tan(delta) = 0.002 and er = 4. What is the Q and the attenuation at a 0.1 m free-space wavelength?",
      a: "Q = 500. alpha_d = 27.3 x 2 x 0.002 / 0.1 = 1.1 dB/m."
    },
    practice: [
      { q: "A material has er = 2.2, tan(delta) = 0.0009, and lambda0 = 0.3 m. What is its attenuation?", a: "0.12 dB/m." },
      { q: "Why is a low loss tangent important for a filter?", a: "Dielectric loss lowers the resonator Q, which widens the passband and increases the insertion loss." }
    ]
  }
});
