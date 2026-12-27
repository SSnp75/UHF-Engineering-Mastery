// Full lessons for Level 2, chapters 14-30 (transmission lines, passives, S-parameters, matching, filters, antennas).
// Each lesson: intro, sections, example (question and worked answer), practice (question and answer).
(window.TOPIC_LESSONS = window.TOPIC_LESSONS || {});
Object.assign(window.TOPIC_LESSONS, {
  14: {
    intro: "A transmission line is a pair of conductors that guides a wave. Its voltage and current change along its length, so it cannot be treated as a single node.",
    sections: [
      { h: "Characteristic impedance", p: [
        "For a lossless line with inductance L and capacitance C per unit length, the characteristic impedance Z0 is the ratio of voltage to current for a wave traveling one way. It depends only on the geometry and dielectric, not on the line length.",
        "The wave speed is set by the same L and C, so the velocity factor of a cable is a direct result of its construction."
      ], eq: "Z0 = sqrt( L / C ),   v = 1 / sqrt( L C )" },
      { h: "Loss", p: [
        "Real lines have resistance R and conductance G per unit length. The propagation constant gamma = alpha + j beta describes attenuation (alpha) and phase change (beta) per meter."
      ], eq: "Z0 = sqrt( (R + j w L) / (G + j w C) ),   gamma = sqrt( (R + j w L)(G + j w C) )" }
    ],
    example: {
      q: "A coaxial line has L = 250 nH/m and C = 100 pF/m. Find Z0 and the wave speed.",
      a: "Z0 = sqrt(2.5e-7 / 1e-10) = 50 ohms. v = 1 / sqrt(2.5e-7 x 1e-10) = 2.0 x 10^8 m/s, a velocity factor of 0.67."
    },
    practice: [
      { q: "A line has L = 0.3 uH/m and C = 120 pF/m. What is Z0?", a: "sqrt(3e-7 / 1.2e-10) = 50 ohms." },
      { q: "What is the velocity factor of the line in the previous question?", a: "v = 1 / sqrt(3e-7 x 1.2e-10) = 1.67 x 10^8 m/s, so the velocity factor is 1.67 / 3.0 = 0.56." }
    ]
  },
  15: {
    intro: "When a load does not equal the line's characteristic impedance, part of the wave reflects. The reflection coefficient, standing-wave ratio, and return loss all describe that mismatch.",
    sections: [
      { h: "Reflection coefficient", p: [
        "The reflection coefficient gamma is the reflected voltage divided by the incident voltage at the load. A matched load (ZL = Z0) gives gamma = 0."
      ], eq: "Gamma = (ZL - Z0) / (ZL + Z0)" },
      { h: "VSWR and return loss", p: [
        "VSWR is the ratio of the maximum to minimum voltage on the line. Return loss is the number of dB the reflected wave is below the incident wave.",
        "A quarter-wave transformer of impedance Z1 transforms a load ZL to an input impedance Z1^2 / ZL."
      ], eq: "VSWR = (1 + |Gamma|) / (1 - |Gamma|),   RL_dB = -20 log10 |Gamma|,   Zin = Z1^2 / ZL" }
    ],
    example: {
      q: "A 100 ohm load sits on a 50 ohm line. Find the reflection coefficient, VSWR, and return loss.",
      a: "Gamma = 50 / 150 = 0.333. VSWR = 1.333 / 0.667 = 2.0. RL = -20 log10(0.333) = 9.5 dB."
    },
    practice: [
      { q: "A 25 ohm load sits on a 50 ohm line. What is the mismatch loss?", a: "Gamma = -25/75 = -0.333. Mismatch loss = -10 log10(1 - 0.111) = 0.51 dB." },
      { q: "A 50 ohm quarter-wave section with Z1 = 35 ohms is terminated in 100 ohms. What is Zin?", a: "Zin = 35^2 / 100 = 12.25 ohms." }
    ]
  },
  16: {
    intro: "The Smith chart plots normalized impedance on the reflection coefficient plane. It turns matching problems into circle and arc geometry.",
    sections: [
      { h: "Normalization", p: [
        "Divide an impedance by Z0 to get a normalized value z. The chart is the set of all z in the right half-plane, mapped to reflection coefficient points inside a unit circle."
      ], eq: "z = Z / Z0,   Gamma = (z - 1) / (z + 1)" },
      { h: "Using the chart", p: [
        "Moving clockwise along a constant-radius circle by a distance d corresponds to moving d wavelengths toward the generator. Adding a series reactance moves the point along a constant-resistance circle; adding a shunt susceptance moves it along a constant-conductance circle."
      ] }
    ],
    example: {
      q: "Find the reflection coefficient for z = 0.5 + j0.5.",
      a: "Gamma = (-0.5 + j0.5) / (1.5 + j0.5) = -0.2 + j0.4. |Gamma| = 0.45, VSWR = 2.6."
    },
    practice: [
      { q: "Find Gamma for z = 2 (a 100 ohm load on a 50 ohm line).", a: "Gamma = (2 - 1) / (2 + 1) = 0.333." },
      { q: "Find the VSWR for |Gamma| = 0.5.", a: "VSWR = 1.5 / 0.5 = 3.0." }
    ]
  },
  17: {
    intro: "Coaxial cable is the most common RF interface. Its impedance depends only on the ratio of outer to inner diameter and on the dielectric.",
    sections: [
      { h: "Characteristic impedance", p: [
        "Coaxial impedance is set by the diameter ratio D/d and the relative permittivity of the dielectric. Air-filled 50 ohm line has D/d near 2.3; a solid polymer dielectric lowers the impedance for the same ratio."
      ], eq: "Z0 = (60 / sqrt(er)) ln(D / d)" },
      { h: "Loss and connectors", p: [
        "Cable loss rises with frequency and length. Connectors such as SMA and N have fixed impedance but add repeatability error if they are loose or dirty."
      ] }
    ],
    example: {
      q: "What D/d ratio gives 50 ohms in air?",
      a: "ln(D/d) = 50 / 60 = 0.833, so D/d = 2.30."
    },
    practice: [
      { q: "What is Z0 for a PTFE line (er = 2.1) with D/d = 3.5?", a: "60 / sqrt(2.1) x ln(3.5) = 41.4 x 1.253 = 51.9 ohms." },
      { q: "Why does a connector need torque control?", a: "Torque sets the contact pressure. Too little pressure raises contact resistance and reflection, and too much can damage the threads or the dielectric." }
    ]
  },
  18: {
    intro: "Most UHF circuits are built on printed circuit boards using microstrip or stripline. Their impedance depends on the trace width, board thickness, and dielectric constant.",
    sections: [
      { h: "Microstrip", p: [
        "A microstrip is a trace over a ground plane. Its effective permittivity lies between the air and board values because part of the field is in air."
      ], eq: "er_eff = (er + 1)/2 + (er - 1)/2 x 1 / sqrt(1 + 12 h / w)" },
      { h: "Impedance estimate", p: [
        "For a width ratio w/h of 1 or more, a closed-form estimate gives the impedance. Use a field solver for final designs, because fabrication tolerance changes the result."
      ], eq: "Z0 = 120 pi / ( sqrt(er_eff) [ w/h + 1.393 + 0.667 ln(w/h + 1.444) ] )" }
    ],
    example: {
      q: "Estimate Z0 for a microstrip with w/h = 2 on FR-4 (er = 4.4).",
      a: "er_eff = 3.34, so Z0 = 377 / (1.83 x 4.22) = 49 ohms."
    },
    practice: [
      { q: "Estimate Z0 for w/h = 3 on FR-4.", a: "er_eff = 3.46, Z0 = 377 / (1.86 x 5.39) = 37.6 ohms." },
      { q: "Why must a board designer specify the dielectric thickness?", a: "Impedance depends on the ratio w/h, so a thickness change moves the impedance even with the same trace width." }
    ]
  },
  19: {
    intro: "A hollow metal guide carries a wave only above a cutoff frequency. Below cutoff, the field decays and no power propagates.",
    sections: [
      { h: "Cutoff", p: [
        "A rectangular guide with width a supports the dominant TE10 mode above a cutoff frequency set by a. The guide is a high-pass filter for the dominant mode."
      ], eq: "fc = c / (2 a)  for TE10" },
      { h: "Cavities", p: [
        "A closed metal box with dimensions a, b, and d resonates at frequencies set by its mode numbers. Cavity resonators have very high Q, and they appear as filters in microwave systems."
      ] }
    ],
    example: {
      q: "A rectangular guide has a = 2.286 cm. What is the TE10 cutoff?",
      a: "fc = 3.0 x 10^8 / (2 x 0.02286) = 6.56 GHz."
    },
    practice: [
      { q: "What is the TE10 cutoff for a = 10 cm?", a: "1.5 GHz." },
      { q: "Why is a waveguide used above a few GHz and not for UHF?", a: "At UHF the guide would be larger than a wavelength and would need to be very large to reach the cutoff. Coaxial and planar lines are smaller and practical at UHF." }
    ]
  },
  20: {
    intro: "S-parameters describe a network by the waves entering and leaving each port. They are measured directly with a vector network analyzer and they are the standard way to specify RF parts.",
    sections: [
      { h: "Definitions", p: [
        "S11 is the reflection at port 1 with port 2 matched. S21 is the transmission from port 1 to port 2. Each is a complex ratio of waves, referenced to Z0."
      ], eq: "S11 = b1 / a1 (with a2 = 0),   S21 = b2 / a1 (with a2 = 0)" },
      { h: "Properties", p: [
        "A reciprocal network has S12 = S21. A passive network has |S11|^2 + |S21|^2 <= 1 for a two-port, so no output can exceed the input."
      ] }
    ],
    example: {
      q: "A two-port has |S11| = 0.5 at 50 ohms. What is the return loss?",
      a: "RL = -20 log10(0.5) = 6.0 dB, and VSWR = 3.0."
    },
    practice: [
      { q: "A two-port has |S21| = 0.5. What is the insertion loss?", a: "-20 log10(0.5) = 6.0 dB." },
      { q: "Can a passive two-port have |S21| greater than 1?", a: "No. Passive networks cannot deliver more power out than in, so |S21| must be less than or equal to 1." }
    ]
  },
  21: {
    intro: "A network can be described by impedances, admittances, or ABCD values. Each form makes a different operation easy, so engineers move between them.",
    sections: [
      { h: "Cascading with ABCD", p: [
        "ABCD matrices multiply when networks are connected in series. A series impedance Z has ABCD = [1, Z; 0, 1], and a shunt admittance Y has ABCD = [1, 0; Y, 1]."
      ], eq: "[A B; C D]_total = [A B; C D]_1 x [A B; C D]_2" },
      { h: "Conversions", p: [
        "Impedance and admittance parameters are inverses of each other. Converting to or from S-parameters needs the reference impedance Z0."
      ] }
    ],
    example: {
      q: "Two series impedances Z1 = 10 ohms and Z2 = j20 ohms are cascaded. What is the B term of the total ABCD?",
      a: "B = Z1 + Z2 = 10 + j20 ohms."
    },
    practice: [
      { q: "Two shunt admittances Y1 = j0.01 S and Y2 = j0.02 S are cascaded. What is the C term?", a: "C = Y1 + Y2 = j0.03 S." },
      { q: "Which form makes cascading easiest?", a: "ABCD, because the matrices multiply directly." }
    ]
  },
  22: {
    intro: "An attenuator reduces power by a known amount while keeping the port impedance at Z0. Resistor networks do this with predictable loss.",
    sections: [
      { h: "T attenuator", p: [
        "A T attenuator uses two series resistors and one shunt resistor. For a matched design with ratio k = 10^(A/20), where A is the attenuation in dB, the resistor values follow from k and Z0."
      ], eq: "R1 = Z0 (k - 1) / (k + 1),   R2 = 2 Z0 k / (k^2 - 1)" },
      { h: "Power rating", p: [
        "Attenuators dissipate the power they remove. The resistors must be rated for that power, and the rating falls with temperature."
      ] }
    ],
    example: {
      q: "Find the T-attenuator resistors for 10 dB in a 50 ohm system.",
      a: "k = 3.16. R1 = 50 x 2.16 / 4.16 = 26 ohms. R2 = 2 x 50 x 3.16 / 9 = 35 ohms."
    },
    practice: [
      { q: "Find R1 and R2 for 6 dB in a 50 ohm system.", a: "k = 2.0. R1 = 50 x 1.0 / 3.0 = 16.7 ohms. R2 = 100 x 2.0 / 3.0 = 66.7 ohms (using k^2 - 1 = 3.0)." },
      { q: "A 1 W signal goes through a 10 dB attenuator. How much power is dissipated in the attenuator?", a: "Output is 0.1 W, so 0.9 W is dissipated." }
    ]
  },
  23: {
    intro: "A lumped L-network matches two different resistances with two reactive parts. It is the simplest matching network.",
    sections: [
      { h: "Design rule", p: [
        "Let RH be the larger resistance and RL the smaller. Define Q = sqrt(RH/RL - 1). The series reactance on the low-resistance side is Q RL, and the shunt reactance on the high-resistance side is RH / Q.",
        "Bandwidth shrinks as Q rises, so an L-network with a high transformation ratio is narrowband."
      ], eq: "Q = sqrt( RH / RL - 1 ),   X_series = Q RL,   X_shunt = RH / Q" }
    ],
    example: {
      q: "Match a 200 ohm load to a 50 ohm source with an L-network.",
      a: "Q = sqrt(4 - 1) = 1.73. Series reactance on the 50 ohm side = 1.73 x 50 = 86.6 ohms. Shunt reactance on the 200 ohm side = 200 / 1.73 = 115.5 ohms."
    },
    practice: [
      { q: "Match a 12.5 ohm load to a 50 ohm source. What is Q?", a: "Q = sqrt(50/12.5 - 1) = sqrt(3) = 1.73." },
      { q: "What is the matching bandwidth trend when Q doubles?", a: "Bandwidth roughly halves, because bandwidth scales with 1 / Q." }
    ]
  },
  24: {
    intro: "Transmission-line sections can match impedance over a band. A quarter-wave section is the simplest distributed match.",
    sections: [
      { h: "Quarter-wave transformer", p: [
        "A quarter-wave line of impedance Z1 matches two resistances Z0 and ZL at one frequency when Z1 equals the geometric mean of the two. The match degrades away from the design frequency."
      ], eq: "Z1 = sqrt( Z0 ZL )" },
      { h: "Stubs", p: [
        "A stub is a short-circuited or open-circuited line that adds a controllable susceptance at a chosen point along the main line. Single-stub and double-stub matches place it at a distance and length calculated from the Smith chart."
      ] }
    ],
    example: {
      q: "Match 50 ohms to 200 ohms with a quarter-wave section.",
      a: "Z1 = sqrt(50 x 200) = 100 ohms."
    },
    practice: [
      { q: "Match 50 ohms to 12.5 ohms with a quarter-wave section.", a: "Z1 = sqrt(50 x 12.5) = 25 ohms." },
      { q: "A quarter-wave match is designed for 2 GHz. At 2.2 GHz, what happens?", a: "The section is no longer a quarter wave, so the match degrades. Bandwidth grows with more sections." }
    ]
  },
  25: {
    intro: "A real resistor, capacitor, or inductor is not ideal at UHF. Lead inductance, plate resistance, and winding capacitance change its behavior.",
    sections: [
      { h: "Self-resonance", p: [
        "A capacitor with lead inductance ESL resonates with its capacitance. Above that frequency it looks inductive, so it no longer works as a bypass."
      ], eq: "f_SR = 1 / (2 pi sqrt( ESL x C ))" },
      { h: "Transformers and baluns", p: [
        "A balun converts a balanced signal to an unbalanced one, or the reverse. Directional couplers sample a fixed fraction of the power in one direction."
      ] }
    ],
    example: {
      q: "A 10 pF capacitor has 1 nH of lead inductance. What is its self-resonant frequency?",
      a: "f = 1 / (2 pi sqrt(1e-9 x 1e-11)) = 1.6 GHz."
    },
    practice: [
      { q: "A 100 pF capacitor has 1 nH ESL. What is its self-resonant frequency?", a: "5.0 GHz." },
      { q: "Above its self-resonant frequency, does a capacitor still bypass noise?", a: "No. It looks inductive there, so its impedance rises with frequency." }
    ]
  },
  26: {
    intro: "A filter is designed in two steps: a normalized lowpass prototype, then scaling to the required frequency and impedance.",
    sections: [
      { h: "Prototype", p: [
        "Tables give normalized element values g1, g2, and so on, for Butterworth (maximally flat) and Chebyshev (equal ripple) responses. Chebyshev filters have a steeper skirt for the same order, but ripple in the passband."
      ] },
      { h: "Scaling", p: [
        "A lowpass prototype with cutoff wc and reference impedance Z0 has shunt capacitors C = g / (Z0 wc) and series inductors L = g Z0 / wc."
      ], eq: "C_k = g_k / (Z0 w_c),   L_k = g_k Z0 / w_c" }
    ],
    example: {
      q: "Scale a 3-pole Butterworth prototype (g1 = 1, g2 = 2, g3 = 1) to a 1 GHz cutoff in 50 ohms. Find C1 and L2.",
      a: "w_c = 6.28 x 10^9. C1 = 1 / (50 x 6.28e9) = 3.2 pF. L2 = 2 x 50 / 6.28e9 = 15.9 nH."
    },
    practice: [
      { q: "For a 3-pole Chebyshev prototype with 0.5 dB ripple, g1 = 1.596. What is C1 at 1 GHz in 50 ohms?", a: "1.596 / (50 x 6.28e9) = 5.1 pF." },
      { q: "Why does a Chebyshev filter have passband ripple?", a: "Its response is designed to oscillate between two levels in the passband, which trades ripple for a steeper transition." }
    ]
  },
  27: {
    intro: "Filters at UHF are built from coupled resonators or distributed line sections. Bandwidth, insertion loss, and tuning decide which structure fits.",
    sections: [
      { h: "Fractional bandwidth", p: [
        "A filter is specified by its fractional bandwidth: the passband width divided by the center frequency."
      ], eq: "FBW = BW / f0" },
      { h: "Tuning", p: [
        "A built filter is measured with a network analyzer and tuned by adjusting each resonator until the response matches the design. Tuning screws change the coupling and frequency of each resonator."
      ] }
    ],
    example: {
      q: "A filter centered at 1 GHz has a 50 MHz passband. What is its fractional bandwidth?",
      a: "FBW = 50 / 1000 = 5%."
    },
    practice: [
      { q: "What is the fractional bandwidth of a 20 MHz passband at 2.4 GHz?", a: "20 / 2400 = 0.83%." },
      { q: "Why is a 0.8% filter harder to build than a 10% filter?", a: "A narrow band needs high-Q resonators and tight tolerances, and small errors shift the passband relative to its width." }
    ]
  },
  28: {
    intro: "An antenna converts guided power to radiated power. Its pattern, gain, and efficiency describe how it does that.",
    sections: [
      { h: "Directivity, efficiency, and gain", p: [
        "Directivity describes how strongly an antenna concentrates power in its strongest direction, compared with an isotropic radiator. Efficiency is the fraction of input power that is radiated. Gain is directivity times efficiency."
      ], eq: "G = eta x D   (in dB: G_dBi = D_dBi + 10 log10 eta)" },
      { h: "Reciprocity", p: [
        "An antenna has the same pattern when transmitting and receiving. This lets a single measurement serve for both uses."
      ] }
    ],
    example: {
      q: "An antenna has 8 dBi directivity and 80% efficiency. What is its gain?",
      a: "G = 8 + 10 log10(0.8) = 8 - 0.97 = 7.0 dBi."
    },
    practice: [
      { q: "An antenna with 3 dBi directivity has 50% efficiency. What is its gain?", a: "3 - 3 = 0 dBi." },
      { q: "Does a high-gain antenna always give more range?", a: "Only in its beam direction. Gain is concentrated, so the link must point the beam at the other antenna." }
    ]
  },
  29: {
    intro: "Dipoles and monopoles are the reference antennas for UHF. Their length sets their resonant frequency.",
    sections: [
      { h: "Half-wave dipole", p: [
        "A half-wave dipole is about half a wavelength long. Its impedance is near 73 ohms at resonance, and its directivity is 2.15 dBi."
      ], eq: "L is about lambda / 2" },
      { h: "Monopole", p: [
        "A quarter-wave monopole over a ground plane is half the dipole length. The ground plane acts as the other half, so the radiated pattern is similar."
      ], eq: "L is about lambda / 4" }
    ],
    example: {
      q: "How long is a half-wave dipole at 900 MHz?",
      a: "lambda = 33.3 cm, so L is about 16.7 cm (the actual length is slightly shorter because of end effects)."
    },
    practice: [
      { q: "How long is a quarter-wave monopole at 433 MHz?", a: "lambda = 69.3 cm, so L is about 17.3 cm." },
      { q: "Why is the real dipole shorter than lambda / 2?", a: "End effects and the wire diameter lower the electrical length, so the resonant length is slightly less than the free-space half wavelength." }
    ]
  },
  30: {
    intro: "A patch antenna is a flat metal plate over a ground plane. Several patches in an array steer the beam by controlling phase.",
    sections: [
      { h: "Patch length", p: [
        "The patch length is about half the wavelength in the dielectric. Fringing fields make the electrical length slightly larger, so a real design uses a small correction."
      ], eq: "L is about lambda0 / (2 sqrt(er))" },
      { h: "Two-element arrays", p: [
        "Two identical elements spaced half a wavelength apart and fed in phase give about 3 dB more gain than one element, in the broadside direction. Changing the phase between them tilts the beam."
      ] }
    ],
    example: {
      q: "Estimate the patch length for a 2.4 GHz design on a dielectric with er = 4.4.",
      a: "lambda0 = 12.5 cm, so L is about 12.5 / (2 x 2.10) = 3.0 cm."
    },
    practice: [
      { q: "Estimate the patch length for a 900 MHz design on er = 4.4.", a: "lambda0 = 33.3 cm, L is about 7.9 cm." },
      { q: "How much more gain does a two-element array give than a single element?", a: "About 3 dB, if both elements have equal amplitude and are fed in phase." }
    ]
  }
});
