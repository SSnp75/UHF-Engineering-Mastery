// Full lessons for Level 1, chapters 1-13.
// Each lesson: intro, sections (heading, paragraphs, optional equations), example (question, worked answer),
// and practice (question, answer). Numbers in worked answers are rounded to the stated precision.
(window.TOPIC_LESSONS = window.TOPIC_LESSONS || {});
Object.assign(window.TOPIC_LESSONS, {
  1: {
    intro: "UHF covers 300 MHz to 3 GHz. Its wavelengths, from 1 m down to 10 cm, are short enough that wires, boards, and antennas behave as distributed structures, not as ideal points.",
    sections: [
      { h: "Wavelength and frequency", p: [
        "In free space, every frequency has a wavelength. Wavelength sets the size of antennas (a half-wave dipole is about half a wavelength long) and the length at which transmission-line effects matter.",
        "A common rule: once a circuit is a noticeable fraction of a wavelength, model it with transmission lines and fields, not with lumped components."
      ], eq: "lambda = c / f,   c = 3.0 x 10^8 m/s (free space)" },
      { h: "Block diagram of a radio", p: [
        "A transmitter converts data to a modulated RF carrier and amplifies it. A receiver amplifies a weak signal, filters it, converts it down, and recovers the data. Most modern systems convert to digital samples early and do the rest in software."
      ] }
    ],
    example: {
      q: "What is the wavelength at 900 MHz?",
      a: "lambda = 3.0 x 10^8 / 9.0 x 10^8 = 0.333 m, about 33 cm."
    },
    practice: [
      { q: "What is the wavelength at 433 MHz?", a: "3.0 x 10^8 / 4.33 x 10^8 = 0.69 m." },
      { q: "Why does a 2 GHz circuit behave differently from a 20 MHz circuit of the same size?", a: "At 2 GHz the wavelength is 15 cm, so a 5 cm trace is a third of a wavelength and must be treated as a transmission line. At 20 MHz the wavelength is 15 m, and the same trace is electrically negligible." }
    ]
  },
  2: {
    intro: "RF engineers describe sinusoids with complex numbers (phasors) and describe networks with matrices. These two tools cover most of the arithmetic in this course.",
    sections: [
      { h: "Phasors", p: [
        "A sinusoid v(t) = V cos(wt + phi) is written as the complex number V e^(j phi), with the time dependence e^(jwt) left implicit. Adding and multiplying phasors replaces trigonometry.",
        "Engineers use j for the imaginary unit because i is taken by current."
      ], eq: "v(t) = Re{ V e^(j phi) e^(j w t) },   w = 2 pi f" },
      { h: "Impedance of reactive parts", p: [
        "A capacitor has impedance Z = 1/(jwC), so its reactance is negative. An inductor has Z = jwL. At UHF, a small capacitor can have a reactance of tens of ohms, so these values matter."
      ], eq: "Z_C = 1 / (j w C),   Z_L = j w L" }
    ],
    example: {
      q: "Find the impedance of a 10 pF capacitor at 900 MHz.",
      a: "w = 2 pi x 9.0 x 10^8 = 5.65 x 10^9 rad/s. X_C = 1 / (5.65 x 10^9 x 1.0 x 10^-11) = 17.7 ohms, so Z = -j17.7 ohms."
    },
    practice: [
      { q: "Find the impedance of a 3.3 nH inductor at 1 GHz.", a: "w = 6.28 x 10^9. X_L = 6.28 x 10^9 x 3.3 x 10^-9 = 20.7 ohms, so Z = +j20.7 ohms." },
      { q: "A 5 ohm resistor is in series with a 10 pF capacitor at 900 MHz. What is the total impedance?", a: "Z = 5 - j17.7 ohms." }
    ]
  },
  3: {
    intro: "Thermal noise sets the floor below which no receiver can detect a signal. Every receiver calculation starts from kT.",
    sections: [
      { h: "Thermal noise power", p: [
        "Any resistor at temperature T produces noise power in a bandwidth B. At room temperature (290 K) the noise power density is about -174 dBm per hertz, and that number is the starting point for sensitivity calculations.",
        "Noise power grows with bandwidth, so a receiver with a wider channel has a higher noise floor."
      ], eq: "N = k T B,   k = 1.38 x 10^-23 J/K.   At 290 K: kT = -174 dBm/Hz" },
      { h: "Signal-to-noise ratio", p: [
        "Signal-to-noise ratio (SNR) is the ratio of signal power to noise power. Usually expressed in dB. A receiver needs a minimum SNR, set by the modulation and the required error rate, to decode a signal."
      ], eq: "SNR_dB = 10 log10( S / N )" }
    ],
    example: {
      q: "What is the thermal noise power in a 1 MHz bandwidth at 290 K?",
      a: "-174 dBm/Hz + 10 log10(1 x 10^6) = -174 + 60 = -114 dBm."
    },
    practice: [
      { q: "What is the thermal noise power in a 20 MHz channel at 290 K?", a: "-174 + 73 = -101 dBm." },
      { q: "A signal is -95 dBm and the noise in its channel is -101 dBm. What is the SNR?", a: "6 dB." }
    ]
  },
  4: {
    intro: "Most RF calculations reduce a source and load into a simple equivalent circuit. Thevenin's theorem makes that reduction possible for any linear network.",
    sections: [
      { h: "Thevenin equivalent", p: [
        "Any linear network, seen from two terminals, looks the same as an open-circuit voltage in series with a single impedance. That is the Thevenin equivalent."
      ] },
      { h: "Maximum power transfer", p: [
        "A source delivers the most power to a load when the load impedance equals the complex conjugate of the source impedance. For a purely resistive source, that means the load equals the source resistance. The power then is half the power the source would deliver into a short, and is the basis of impedance matching."
      ], eq: "P_max = V_s^2 / (4 R_s)   (V_s = open-circuit voltage, R_s = source resistance)" }
    ],
    example: {
      q: "A 1 V source with 50 ohm resistance drives a 50 ohm load. How much power reaches the load?",
      a: "P = 1^2 / (4 x 50) = 5 mW. Check: current = 1 / 100 = 10 mA, and (0.01 A)^2 x 50 ohms = 5 mW."
    },
    practice: [
      { q: "A 2 V source with 50 ohm resistance drives a matched load. What is the load power?", a: "P = 4 / 200 = 20 mW." },
      { q: "A 1 V source with 50 ohm resistance drives a 100 ohm load. What is the power in the load?", a: "I = 1 / 150 = 6.67 mA, P = I^2 x 100 = 4.44 mW." }
    ]
  },
  5: {
    intro: "A resonator stores energy in alternating electric and magnetic fields. Its resonant frequency and Q set the frequency it selects and how sharply.",
    sections: [
      { h: "Resonant frequency", p: [
        "An LC circuit resonates where the capacitive and inductive reactances are equal in magnitude and cancel."
      ], eq: "f0 = 1 / (2 pi sqrt(L C))" },
      { h: "Quality factor and bandwidth", p: [
        "Q is the stored energy divided by the energy lost per radian. A high Q resonator has a narrow bandwidth. The 3 dB bandwidth is approximately f0 divided by Q.",
        "The loaded Q includes the external load and is always lower than the unloaded Q."
      ], eq: "Q = f0 / BW_3dB" }
    ],
    example: {
      q: "A resonator at 1 GHz has Q = 50. What is its 3 dB bandwidth?",
      a: "BW = 1.0 GHz / 50 = 20 MHz."
    },
    practice: [
      { q: "What is the resonant frequency of L = 4.7 nH and C = 10 pF?", a: "f0 = 1 / (2 pi sqrt(4.7e-9 x 1e-11)) = 734 MHz." },
      { q: "A 734 MHz resonator has a 3 dB bandwidth of 15 MHz. What is its Q?", a: "Q = 734 / 15 = 49." }
    ]
  },
  6: {
    intro: "RF engineers quote power in dBm and gain or loss in dB because multiplying many ratios becomes adding numbers.",
    sections: [
      { h: "dBm and dB", p: [
        "dBm is power relative to 1 mW. dB is a ratio. 0 dBm is 1 mW, +30 dBm is 1 W, and -30 dBm is 1 microwatt. A 3 dB change doubles or halves power. A 6 dB change doubles or halves voltage across the same impedance.",
        "dBc expresses a level relative to a carrier, used for spurs and harmonics."
      ], eq: "P_dBm = 10 log10( P_mW ),   V-ratio in dB = 20 log10( V1 / V2 )" },
      { h: "Cascaded gain", p: [
        "Gains and losses in a chain add in dB. Multiply the linear ratios only if you need the absolute level."
      ] }
    ],
    example: {
      q: "What is 0.5 W in dBm?",
      a: "10 log10(500 mW) = 27 dBm."
    },
    practice: [
      { q: "What is 3 W in dBm?", a: "10 log10(3000) = 34.8 dBm." },
      { q: "A signal of +10 dBm passes an amplifier with +15 dB gain and then a filter with 2 dB loss. What is the output level?", a: "10 + 15 - 2 = +23 dBm." }
    ]
  },
  7: {
    intro: "Static fields are the limit of Maxwell's equations when nothing changes in time. They explain capacitors, insulation, and magnets in circuits.",
    sections: [
      { h: "Gauss's law", p: [
        "The electric flux through a closed surface equals the enclosed charge divided by the permittivity. It explains why the field in a parallel-plate capacitor is uniform."
      ], eq: "Closed integral of E.dS = Q_enclosed / epsilon" },
      { h: "Electric field between plates", p: [
        "For a parallel-plate capacitor with a small gap, the field is the voltage divided by the spacing. This sets the breakdown limit of dielectrics in high-power RF parts."
      ], eq: "E = V / d" }
    ],
    example: {
      q: "What is the electric field across a 0.5 mm gap with 50 V applied?",
      a: "E = 50 / 0.0005 = 100 kV/m."
    },
    practice: [
      { q: "What is the field across a 1 mm gap with 10 V applied?", a: "10 kV/m." },
      { q: "Why do high-power RF transistors need larger spacings than low-power ones?", a: "Larger voltage swings create larger fields, and a larger gap keeps the field below the breakdown strength of the dielectric." }
    ]
  },
  8: {
    intro: "Maxwell's equations are the four laws that connect electric fields, magnetic fields, charges, and currents. Every RF analysis rests on them.",
    sections: [
      { h: "The four equations", p: [
        "Gauss's law relates electric field to charge. Gauss's law for magnetism says magnetic field lines have no ends. Faraday's law says a changing magnetic field makes an electric field. Ampere's law with Maxwell's correction says currents and changing electric fields make magnetic fields."
      ], eq: "curl E = -dB/dt,   curl H = J + dD/dt" },
      { h: "Displacement current", p: [
        "The term dD/dt is the displacement current. It is what lets waves propagate through empty space, where no conduction current flows."
      ] },
      { h: "Time-harmonic form", p: [
        "For sinusoidal fields, d/dt becomes jw. Material loss then appears as a complex permittivity, which is why later chapters use complex values for dielectrics."
      ], eq: "curl H = (sigma + j w epsilon) E" }
    ],
    example: {
      q: "At 1 GHz, what is the magnitude of w epsilon0?",
      a: "w = 6.28 x 10^9 rad/s. w epsilon0 = 6.28 x 10^9 x 8.85 x 10^-12 = 0.0556 S/m."
    },
    practice: [
      { q: "At what frequency does w epsilon0 equal 0.1 S/m?", a: "f = 0.1 / (2 pi x 8.85e-12) = 1.8 GHz." },
      { q: "Why is displacement current needed for a radio wave in vacuum?", a: "In vacuum there is no conduction current, so the magnetic field must be produced by the changing electric field, and that is the displacement term." }
    ]
  },
  9: {
    intro: "A wave in a medium is described by its speed, impedance, and how fast it fades. Skin depth determines how much current flows near the surface of a conductor.",
    sections: [
      { h: "Skin depth", p: [
        "Current in a conductor crowds into a thin layer at the surface. The depth where the current falls to 1/e of its surface value is the skin depth. Conductor loss at UHF comes from this thin layer, so surface roughness matters."
      ], eq: "delta = 1 / sqrt( pi f mu sigma )" },
      { h: "Wave impedance", p: [
        "The ratio of electric to magnetic field in a plane wave is the wave impedance. In free space it is about 377 ohms."
      ], eq: "eta_0 = sqrt( mu0 / eps0 ) = 377 ohms" }
    ],
    example: {
      q: "What is the skin depth of copper at 1 GHz? Take sigma = 5.8 x 10^7 S/m.",
      a: "delta = 1 / sqrt( pi x 1e9 x 4pi x 1e-7 x 5.8e7 ) = 2.1 micrometers."
    },
    practice: [
      { q: "What is the skin depth of copper at 100 MHz?", a: "2.1 um x sqrt(10) = 6.6 micrometers." },
      { q: "Why does a silver-plated surface lower loss at UHF?", a: "Silver has a higher conductivity than copper, which gives a smaller skin depth and lower resistance in the surface layer." }
    ]
  },
  10: {
    intro: "When a wave meets a boundary between two media, part of it reflects and part transmits. The amounts depend on the impedance mismatch and the angle.",
    sections: [
      { h: "Refraction", p: [
        "At a boundary, the tangential phase is continuous, which gives Snell's law. A wave entering a denser medium bends toward the normal."
      ], eq: "n1 sin(theta1) = n2 sin(theta2)" },
      { h: "Standing waves", p: [
        "When a wave reflects from a load, incident and reflected waves add and cancel along the line, forming standing waves. Peaks and nulls repeat every half wavelength, which is how a slotted line measures reflection."
      ] }
    ],
    example: {
      q: "A wave goes from air (n = 1) into glass (n = 1.5) at 30 degrees. What is the refracted angle?",
      a: "sin(theta2) = 1 x 0.5 / 1.5 = 0.333, so theta2 = 19.5 degrees."
    },
    practice: [
      { q: "What is the Brewster angle for air to glass (n = 1.5)?", a: "tan(theta) = 1.5, theta = 56.3 degrees." },
      { q: "What is the spacing between voltage peaks of a standing wave at 3 GHz?", a: "Half a wavelength: 10 cm / 2 = 5 cm." }
    ]
  },
  11: {
    intro: "Modulation places information on a carrier by changing its amplitude, frequency, or phase. Every modulation creates sidebands.",
    sections: [
      { h: "Amplitude modulation", p: [
        "AM multiplies the carrier by a slowly varying signal. The result has the carrier and two sidebands, one above and one below it by the modulating frequency."
      ], eq: "s(t) = A [1 + m cos(w_m t)] cos(w_c t)" },
      { h: "Sidebands", p: [
        "The sidebands sit at fc plus and minus fm. Occupied bandwidth of a signal is set by how far its sidebands spread, which is why spectrum is a shared, scarce resource."
      ] }
    ],
    example: {
      q: "A 900 MHz carrier is amplitude-modulated at 1 kHz. Where are the sidebands?",
      a: "900 MHz - 1 kHz = 899.999 MHz and 900 MHz + 1 kHz = 900.001 MHz."
    },
    practice: [
      { q: "The same carrier is modulated at 5 MHz. Where are the sidebands?", a: "895 MHz and 905 MHz." },
      { q: "What is the occupied bandwidth of a double-sideband AM signal modulated at 5 MHz?", a: "10 MHz (two sidebands, each 5 MHz from the carrier)." }
    ]
  },
  12: {
    intro: "A measured waveform can be shown as a function of time or of frequency. The fast Fourier transform (FFT) converts sampled data between the two.",
    sections: [
      { h: "Frequency resolution", p: [
        "An FFT of N samples taken at rate fs gives frequency bins spaced by fs / N. Longer records give finer resolution but take longer to capture."
      ], eq: "delta_f = f_s / N" },
      { h: "Time and frequency together", p: [
        "A narrow pulse is wide in frequency, and a long tone is narrow. Spectrum analyzers show the frequency view; oscilloscopes show the time view."
      ] }
    ],
    example: {
      q: "What is the frequency resolution of a 1024-point FFT at 100 MS/s?",
      a: "delta_f = 100 x 10^6 / 1024 = 97.7 kHz."
    },
    practice: [
      { q: "What is the resolution of a 4096-point FFT at 200 MS/s?", a: "200e6 / 4096 = 48.8 kHz." },
      { q: "How many samples are needed for a 1 kHz resolution at 100 MS/s?", a: "N = 100e6 / 1e3 = 100,000 samples." }
    ]
  },
  13: {
    intro: "Accurate RF measurement needs the right instrument and clean connections. Most errors come from the instrument, the cable, or the connector, not from the device under test.",
    sections: [
      { h: "Power meters and spectrum analyzers", p: [
        "A power meter with a thermal or diode sensor gives the true average power. A spectrum analyzer shows power versus frequency, with its own noise floor and frequency response that must be known."
      ] },
      { h: "Why oscilloscopes are limited", p: [
        "A typical oscilloscope has limited bandwidth, probe loading, and ground-lead inductance. Above a few hundred MHz, a 50 ohm connection and a calibrated instrument are needed."
      ] },
      { h: "Connectors and grounding", p: [
        "A loose or dirty connector changes the impedance and adds loss and reflection. Torque connectors to their specification, and keep ground paths short."
      ] }
    ],
    example: {
      q: "A power meter reads -30 dBm. What is the power in microwatts?",
      a: "-30 dBm = 10^(-3) mW = 1 microwatt."
    },
    practice: [
      { q: "What is -20 dBm in microwatts?", a: "10 microwatts." },
      { q: "Why must a spectrum analyzer's noise floor be known before measuring a low-level signal?", a: "The displayed noise floor adds to the signal, and a signal near the floor cannot be read accurately without knowing that floor." }
    ]
  }
});
