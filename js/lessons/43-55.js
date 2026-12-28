// Full lessons for chapters 43-55 (Level 4: wireless systems; Level 5: RFIC and production; Level 6: semiconductor physics, CEM, precision measurement).
// Each lesson: intro, sections, example (question and worked answer), practice (question and answer).
(window.TOPIC_LESSONS = window.TOPIC_LESSONS || {});
Object.assign(window.TOPIC_LESSONS, {
  43: {
    intro: "Digital modulation maps groups of bits onto points in the complex plane. More points per symbol carry more bits, but they need a cleaner signal to decode.",
    sections: [
      { h: "Bits per symbol", p: [
        "A modulation with M points carries log2(M) bits per symbol. QPSK has 4 points (2 bits), and 16-QAM has 16 points (4 bits)."
      ], eq: "bit rate = symbol rate x log2(M)" },
      { h: "Occupied bandwidth and EVM", p: [
        "A filtered symbol stream with roll-off alpha occupies about (1 + alpha) times the symbol rate. Error vector magnitude (EVM) measures how far received points land from their ideal positions, as a percentage of the reference amplitude."
      ], eq: "BW ~ (1 + alpha) R_s,   EVM% = 100 x rms(error) / rms(reference)" }
    ],
    example: {
      q: "A 16-QAM signal runs at 10 Msymbols/s with roll-off 0.25. What are its bit rate and bandwidth?",
      a: "Bit rate = 10 x 4 = 40 Mb/s. Bandwidth = 1.25 x 10 = 12.5 MHz."
    },
    practice: [
      { q: "A QPSK signal runs at 5 Msymbols/s with roll-off 0.35. What is its bandwidth?", a: "1.35 x 5 = 6.75 MHz." },
      { q: "An EVM of 3% equals how many dB?", a: "20 log10(0.03) = -30.5 dB." }
    ]
  },
  44: {
    intro: "A link budget adds the gains and losses of a radio path to decide whether the receiver gets enough signal. Path loss is the largest term.",
    sections: [
      { h: "Free-space path loss", p: [
        "In free space, loss grows with distance and frequency. A standard practical form, with distance in km and frequency in MHz, is useful for quick estimates."
      ], eq: "FSPL (dB) = 20 log10(d_km) + 20 log10(f_MHz) + 32.44" },
      { h: "Link budget", p: [
        "Received power equals transmit power plus antenna gains minus path loss and cable losses. The fade margin is the received power minus the receiver sensitivity."
      ], eq: "P_rx = P_tx + G_tx + G_rx - FSPL - L_other" }
    ],
    example: {
      q: "What is the free-space path loss over 1 km at 900 MHz, and the received power for 20 dBm transmit power, 2 dBi gains, and no other losses?",
      a: "FSPL = 0 + 59.1 + 32.4 = 91.5 dB. P_rx = 20 + 2 + 2 - 91.5 = -67.5 dBm."
    },
    practice: [
      { q: "What is the path loss over 5 km at 2.4 GHz?", a: "13.98 + 67.6 + 32.44 = 114.0 dB." },
      { q: "A receiver with -95 dBm sensitivity gets -67.5 dBm. What is the fade margin?", a: "27.5 dB." }
    ]
  },
  45: {
    intro: "A receiver architecture decides where frequency conversion and filtering happen. The choice trades image rejection, DC offset, and integration.",
    sections: [
      { h: "Superheterodyne", p: [
        "A superheterodyne receiver mixes the RF to a fixed intermediate frequency (IF). The IF filter gives high selectivity. The image frequency, on the opposite side of the LO, must be rejected before mixing."
      ], eq: "f_IF = |f_RF - f_LO|,   f_image = f_LO + f_IF (for a low-side LO)" },
      { h: "Direct conversion and low-IF", p: [
        "A direct-conversion receiver mixes straight to baseband. It avoids an IF filter, but it suffers from DC offset and I/Q mismatch. A low-IF receiver mixes to a small IF, which moves the DC problem away from the signal."
      ] }
    ],
    example: {
      q: "A receiver tunes to 900 MHz with a 70 MHz IF and a 970 MHz LO. What is the image frequency?",
      a: "The image is 970 + 70 = 1040 MHz."
    },
    practice: [
      { q: "A 1070 MHz LO receives 900 MHz. What is the IF and the image?", a: "IF = 170 MHz, image = 1070 + 170 = 1240 MHz." },
      { q: "Why does a direct-conversion receiver suffer from DC offset?", a: "Self-mixing of the LO leakage, and mismatches in the mixer, produce a DC term at baseband, which sits on top of the signal." }
    ]
  },
  46: {
    intro: "Software-defined radio (SDR) moves filtering and demodulation into code after the analog-to-digital converter. The converter resolution and sample rate set what is possible.",
    sections: [
      { h: "Dynamic range from resolution", p: [
        "An ideal converter's signal-to-quantization-noise ratio grows by about 6 dB per bit."
      ], eq: "SQNR (dB) = 6.02 N + 1.76" },
      { h: "Sample rate and bandwidth", p: [
        "A converter with sample rate fs captures signals up to fs / 2 without aliasing. Real converters use anti-alias filters, so the usable band is narrower."
      ], eq: "f_max ~ f_s / 2" }
    ],
    example: {
      q: "What is the ideal SQNR of a 12-bit converter?",
      a: "6.02 x 12 + 1.76 = 74 dB."
    },
    practice: [
      { q: "What is the ideal SQNR of a 14-bit converter?", a: "86 dB." },
      { q: "A converter samples at 122.88 MS/s. What is the highest usable input frequency in theory?", a: "61.44 MHz." }
    ]
  },
  47: {
    intro: "Wireless tests check whether a transmitter stays in its spectral mask and modulates accurately, and whether a receiver decodes weak signals.",
    sections: [
      { h: "Adjacent-channel leakage", p: [
        "Adjacent-channel leakage ratio (ACLR) compares the power in a neighboring channel to the power in the wanted channel. It limits how much one transmitter disturbs its neighbors."
      ], eq: "ACLR (dB) = P_channel - P_adjacent" },
      { h: "Receiver tests", p: [
        "Receiver sensitivity is the lowest input level that meets a target error rate. Selectivity is the ability to receive the wanted signal while a strong adjacent-channel interferer is present."
      ] }
    ],
    example: {
      q: "The wanted channel measures 0 dBm and the adjacent channel -45 dBm. What is the ACLR?",
      a: "ACLR = 0 - (-45) = 45 dB."
    },
    practice: [
      { q: "The adjacent channel measures -35 dBm with the same 0 dBm wanted power. What is the ACLR?", a: "35 dB." },
      { q: "Why must the test setup be calibrated before measuring ACLR?", a: "Cable and attenuator losses are added to both levels, and an error in one of them changes the ACLR directly." }
    ]
  },
  48: {
    intro: "Digital filters remove unwanted bands and reduce the sample rate before the data goes to the baseband. Decimation must be preceded by filtering to avoid aliasing.",
    sections: [
      { h: "FIR filters", p: [
        "A finite-impulse-response (FIR) filter with N taps has a linear phase, so its group delay is the same at all frequencies."
      ], eq: "group delay = (N - 1) / 2 samples" },
      { h: "Decimation", p: [
        "Decimating by M keeps every M-th sample. The new sample rate is fs / M, and only signals below fs / (2M) survive without aliasing, so the filter must remove everything above that frequency first."
      ], eq: "f_s,new = f_s / M" }
    ],
    example: {
      q: "A signal at 100 MS/s is decimated by 4. What is the new sample rate, and what is the highest band that avoids aliasing?",
      a: "25 MS/s. The band must stay below 12.5 MHz, so the filter must cut everything above 12.5 MHz."
    },
    practice: [
      { q: "A 31-tap FIR filter runs at 100 MS/s. What is its delay?", a: "15 samples, or 150 ns." },
      { q: "A 64 MS/s signal is decimated by 8. What is the new sample rate?", a: "8 MS/s." }
    ]
  },
  49: {
    intro: "CMOS transistors are inexpensive and highly integrated, but they have lower gain and higher parasitic loss than compound-semiconductor devices. The figure of merit fT shows how fast a device is.",
    sections: [
      { h: "Transition frequency", p: [
        "fT is the frequency where the current gain falls to one. It is set by transconductance and gate capacitance."
      ], eq: "fT = gm / (2 pi C_gg)" },
      { h: "On-chip passives", p: [
        "On-chip inductors have lower Q than off-chip parts, and substrate loss limits them. Designers choose sizes and shapes to balance Q against area."
      ] }
    ],
    example: {
      q: "A CMOS device has gm = 50 mS and gate capacitance 100 fF. What is fT?",
      a: "fT = 0.05 / (2 pi x 1e-13) = 80 GHz."
    },
    practice: [
      { q: "A device has gm = 20 mS and gate capacitance 50 fF. What is fT?", a: "63.7 GHz." },
      { q: "Why does substrate loss reduce the Q of an on-chip inductor?", a: "Currents induced in the conductive substrate dissipate energy, which adds loss and lowers the Q." }
    ]
  },
  50: {
    intro: "GaAs and GaN devices produce high RF power per unit area. Their power density sets the chip size, and the heat that comes with it sets the reliability limit.",
    sections: [
      { h: "Power density", p: [
        "Output power per millimeter of gate width is a key figure of merit. Designers divide the total power by the power density to estimate the gate width needed."
      ], eq: "gate width (mm) = P_out (W) / power density (W/mm)" },
      { h: "Temperature rise", p: [
        "The junction temperature rises by the dissipated power times the thermal resistance. Keeping the junction cool is the main reliability task for a power MMIC."
      ] }
    ],
    example: {
      q: "A GaN MMIC must deliver 10 W at 4 W/mm. What gate width is needed?",
      a: "10 / 4 = 2.5 mm."
    },
    practice: [
      { q: "A design needs 20 W at 5 W/mm. What gate width is needed?", a: "4 mm." },
      { q: "Why is power density limited on a GaN chip?", a: "Higher density raises junction temperature, which lowers reliability and shortens life." }
    ]
  },
  51: {
    intro: "A printed circuit board is part of the RF circuit. Its stackup, return paths, and transitions determine how signals and grounds behave at UHF.",
    sections: [
      { h: "Return current", p: [
        "A signal returns along the nearest low-impedance path, which is usually directly under a microstrip. A break in the ground plane forces the return current to detour, which adds inductance and radiates."
      ] },
      { h: "Vias", p: [
        "A via adds inductance in series with the line. A rough rule is about 1 nH per millimeter of via or trace length, which is enough for a first estimate of its reactance."
      ], eq: "X_L = 2 pi f L" }
    ],
    example: {
      q: "A via is about 1.6 mm long. Estimate its reactance at 1 GHz.",
      a: "L is about 1.6 nH, so X_L = 2 pi x 1e9 x 1.6e-9 = 10 ohms."
    },
    practice: [
      { q: "A via is 0.5 mm long. What is its reactance at 1 GHz?", a: "About 3.1 ohms." },
      { q: "Why is a ground break under a microstrip a problem?", a: "The return current must detour around it, which adds inductance and raises radiation and coupling." }
    ]
  },
  52: {
    intro: "Production test checks every part against limits. Those limits must allow for measurement uncertainty, or good parts fail and bad parts pass.",
    sections: [
      { h: "Test limits and guard bands", p: [
        "A test limit is set inside the specification by the measurement uncertainty. The gap between the test limit and the specification is the guard band."
      ], eq: "test limit = spec - uncertainty" },
      { h: "Yield and cost", p: [
        "Tighter limits reduce escapes (bad parts shipped) but lose good parts (yield loss). Test time and cost set how many measurements a part can receive."
      ] }
    ],
    example: {
      q: "A gain spec is +/-0.5 dB and the test uncertainty is +/-0.2 dB. What are the test limits?",
      a: "+/-0.3 dB."
    },
    practice: [
      { q: "A spec is +/-1.0 dB and the uncertainty is +/-0.4 dB. What are the test limits?", a: "+/-0.6 dB." },
      { q: "What is an escape?", a: "A part that is actually out of specification but passes the test." }
    ]
  },
  53: {
    intro: "Semiconductor devices work because of how electrons and holes occupy energy bands and move under electric fields. These are the physics behind every RF transistor.",
    sections: [
      { h: "Carrier concentration", p: [
        "In thermal equilibrium the product of electron and hole concentrations equals the square of the intrinsic concentration, whatever the doping."
      ], eq: "n p = n_i^2" },
      { h: "Drift velocity", p: [
        "At low fields, carriers move at a speed proportional to the field. The mobility sets the slope, and high fields saturate the speed."
      ], eq: "v = mu E" }
    ],
    example: {
      q: "A silicon region has n = 1e15 cm^-3 and n_i = 1e10 cm^-3. What is p?",
      a: "p = (1e10)^2 / 1e15 = 1e5 cm^-3."
    },
    practice: [
      { q: "With n = 1e16 cm^-3, what is p?", a: "1e4 cm^-3." },
      { q: "An electron with mobility 1400 cm^2/Vs sits in 10 kV/cm. What is its drift velocity?", a: "1400 x 10000 = 1.4e7 cm/s, before saturation." }
    ]
  },
  54: {
    intro: "Computational electromagnetics solves Maxwell's equations on a computer. The method you pick, and its mesh, decide accuracy and run time.",
    sections: [
      { h: "Method of moments", p: [
        "The method of moments reduces a surface problem to a set of unknown currents on a mesh. Mesh size is commonly set to about a tenth of a wavelength."
      ], eq: "mesh size ~ lambda / 10" },
      { h: "FDTD stability", p: [
        "Finite-difference time-domain (FDTD) steps fields forward in time on a grid. In three dimensions the time step must be below a limit set by the cell size, or the solution becomes unstable."
      ], eq: "dt <= dx / (c sqrt(3))" }
    ],
    example: {
      q: "What is the mesh size for a 1 GHz problem?",
      a: "lambda = 30 cm, so lambda / 10 = 3 cm."
    },
    practice: [
      { q: "What is the FDTD time-step limit for a 1 mm cell?", a: "dt <= 1e-3 / (3e8 x 1.732) = 1.9 ps." },
      { q: "What mesh is needed at 3 GHz?", a: "lambda = 10 cm, so about 1 cm." }
    ]
  },
  55: {
    intro: "Precision measurement depends on knowing every error term and combining them correctly. Calibration removes the largest systematic errors.",
    sections: [
      { h: "Error terms", p: [
        "A full two-port calibration removes directivity, source match, load match, and frequency-response errors. Each standard in the calibration kit corrects a specific subset."
      ] },
      { h: "Combining uncertainties", p: [
        "Independent uncertainties combine as the root sum of squares. Each contribution is a standard uncertainty, so the result is a combined standard uncertainty."
      ], eq: "u_total = sqrt( u1^2 + u2^2 + ... + un^2 )" }
    ],
    example: {
      q: "Three independent uncertainties are 0.1 dB, 0.2 dB, and 0.05 dB. What is the combined uncertainty?",
      a: "sqrt(0.01 + 0.04 + 0.0025) = 0.23 dB."
    },
    practice: [
      { q: "Uncertainties of 0.3 dB and 0.4 dB combine to what?", a: "0.5 dB." },
      { q: "Name two error terms a full two-port calibration removes.", a: "Any two of: directivity, source match, load match, reflection tracking, transmission tracking." }
    ]
  }
});
