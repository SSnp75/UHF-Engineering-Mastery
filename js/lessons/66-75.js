// Full lessons for chapters 66-75 (packaging, switches, passive intermodulation, wireless power, RFID, GNSS, radar, DTV, PMR, satellite).
// Each lesson: intro, sections, example (question and worked answer), practice (question and answer).
(window.TOPIC_LESSONS = window.TOPIC_LESSONS || {});
Object.assign(window.TOPIC_LESSONS, {
  66: {
    intro: "At UHF, the package is part of the circuit. Bond wires, bumps, and interposers add inductance and capacitance that shift the match and the bandwidth.",
    sections: [
      { h: "Bond wire inductance", p: [
        "A bond wire acts as a small inductor. A common estimate is about 1 nH per millimeter of wire length, which becomes a significant reactance at UHF."
      ], eq: "X_L = 2 pi f L" },
      { h: "Thermal path", p: [
        "Heat leaves the die through the package and its interface to the board. A thermal resistance chain sets the junction temperature for a given power."
      ], eq: "T_j = T_a + P x (theta_jc + theta_cs + theta_sa)" }
    ],
    example: {
      q: "A 2 mm bond wire is used at 2.4 GHz. Estimate its reactance.",
      a: "L is about 2 nH, so X_L = 2 pi x 2.4e9 x 2e-9 = 30 ohms."
    },
    practice: [
      { q: "A die dissipates 4 W with a junction-to-ambient resistance of 15 C/W at 25 C ambient. What is the junction temperature?", a: "25 + 4 x 15 = 85 C." },
      { q: "Why do short bond wires matter at UHF?", a: "Each extra nanohenry adds reactance that grows with frequency, which detunes the match." }
    ]
  },
  67: {
    intro: "An RF switch connects one path or another. Its insertion loss, isolation, and linearity determine whether it can be used in a transmit or receive chain.",
    sections: [
      { h: "On and off states", p: [
        "A switch is characterized by insertion loss in the on state and isolation in the off state. Both are measured with S-parameters."
      ] },
      { h: "Harmonics and intermodulation", p: [
        "Switches conduct large signals nonlinearly, which creates harmonics and intermodulation. The switch's power handling sets the largest signal it can pass before distortion or damage."
      ] }
    ],
    example: {
      q: "A switch has 0.5 dB insertion loss and 40 dB isolation. A +30 dBm signal enters the on port. What is the output?",
      a: "30 - 0.5 = +29.5 dBm. The off port leakage is 30 - 40 = -10 dBm."
    },
    practice: [
      { q: "A switch has 1 dB loss and 45 dB isolation. What is the output of a +20 dBm input in the on state?", a: "+19 dBm." },
      { q: "Why does a switch need bias networks?", a: "The bias sets the switch state, and the network must keep RF out of the control line while passing the control signal." }
    ]
  },
  68: {
    intro: "Passive intermodulation (PIM) is distortion from passive parts, such as loose connectors. Two strong carriers can create a product that falls into a receiver band and blocks it.",
    sections: [
      { h: "Intermodulation products", p: [
        "Two carriers at f1 and f2 create third-order products at 2 f1 - f2 and 2 f2 - f1. These are the products that fall into the band of a nearby receiver."
      ], eq: "f_IM3 = 2 f1 - f2  and  2 f2 - f1" },
      { h: "Sources", p: [
        "PIM rises with loose or corroded connectors, dissimilar metals, ferromagnetic parts, and mechanical stress. Production testing checks each part against a PIM limit."
      ] }
    ],
    example: {
      q: "Carriers at 1930 MHz and 1990 MHz create which third-order product, and where does it fall?",
      a: "2 x 1930 - 1990 = 1870 MHz, and 2 x 1990 - 1930 = 2050 MHz."
    },
    practice: [
      { q: "Carriers at 880 MHz and 900 MHz create which third-order product?", a: "2 x 880 - 900 = 860 MHz, and 2 x 900 - 880 = 920 MHz." },
      { q: "Why does tightening a connector reduce PIM?", a: "Higher contact pressure lowers the contact resistance and the nonlinear behavior at the junction." }
    ]
  },
  69: {
    intro: "Wireless power transfer and energy harvesting collect RF energy and convert it to DC. The power is usually microwatts to milliwatts, so efficiency and matching matter most.",
    sections: [
      { h: "Rectifier efficiency", p: [
        "A rectifier converts RF to DC with an efficiency that depends on input power. Efficiency is low at very small inputs because the diode voltage drop dominates."
      ], eq: "eta_RF-DC = P_DC / P_RF_in" },
      { h: "Harvested power", p: [
        "Received power follows the link budget. The harvested DC power is the received RF power times the rectifier efficiency."
      ] }
    ],
    example: {
      q: "A rectenna receives -10 dBm (100 uW) at 50% efficiency. What DC power is available?",
      a: "P_DC = 50 uW."
    },
    practice: [
      { q: "A rectenna receives 1 mW at 30% efficiency. What is the DC output?", a: "0.3 mW." },
      { q: "Why is efficiency low at small input powers?", a: "The diode's forward voltage drop does not scale with the input, so a small RF swing cannot turn the diode fully on." }
    ]
  },
  70: {
    intro: "Passive UHF RFID tags have no battery. The reader powers the tag and reads its reply by backscatter, changing the reflection of the carrier.",
    sections: [
      { h: "Backscatter", p: [
        "A tag changes its antenna impedance between two states. The reader sees the difference as a modulation of its own carrier. The tag never radiates a new signal."
      ] },
      { h: "Link budget", p: [
        "The forward link (reader to tag) must deliver enough power to power the chip. The reverse link (tag to reader) must deliver enough modulated reflection to decode. The weaker of the two sets the read range."
      ], eq: "P_tag = P_reader + G_reader + G_tag - FSPL" }
    ],
    example: {
      q: "A reader transmits 30 dBm with 6 dBi gain. A tag has 2 dBi gain and the path loss is 50 dB. What power reaches the tag?",
      a: "30 + 6 + 2 - 50 = -12 dBm."
    },
    practice: [
      { q: "A tag needs -15 dBm to power up. Does a -12 dBm input work?", a: "Yes, with a 3 dB margin." },
      { q: "Why does a tag need collision handling?", a: "Many tags reply to the same reader command, and the replies must be separated so each tag can be read." }
    ]
  },
  71: {
    intro: "A GNSS receiver detects weak satellite signals far below the noise floor, using long codes to recover them. Its timing and position depend on acquisition and tracking.",
    sections: [
      { h: "Processing gain", p: [
        "Correlating against a long code spreads the signal energy and gives processing gain. A code of length N chips gives gain of about 10 log10(N) when integrated over the code."
      ], eq: "G_p (dB) = 10 log10(N)" },
      { h: "Tracking loops", p: [
        "A delay-locked loop tracks code phase, and a phase-locked loop tracks the carrier. Together they keep the receiver locked to each satellite."
      ] }
    ],
    example: {
      q: "A correlator integrates over 1023 chips. What is the processing gain?",
      a: "10 log10(1023) = 30.1 dB."
    },
    practice: [
      { q: "A code has 4092 chips. What is the processing gain?", a: "36.1 dB." },
      { q: "Why does a GNSS receiver need acquisition before tracking?", a: "Tracking loops only work once they are close to the right code phase and Doppler, so acquisition searches for the first lock." }
    ]
  },
  72: {
    intro: "Radar sends a waveform and measures the echo. Range comes from delay, velocity from Doppler shift, and detection depends on signal power and clutter.",
    sections: [
      { h: "Range and velocity", p: [
        "Range is half the round-trip delay times the speed of light. Radial velocity from the Doppler shift is half the shift times the wavelength."
      ], eq: "R = c t / 2,   v = f_D lambda / 2" },
      { h: "Radar equation", p: [
        "Received echo power falls with the fourth power of range, because the wave spreads out on the way out and back."
      ], eq: "P_r = P_t G^2 lambda^2 sigma / ((4 pi)^3 R^4)" }
    ],
    example: {
      q: "An echo returns after 2 microseconds. What is the target range?",
      a: "R = 3e8 x 2e-6 / 2 = 300 m."
    },
    practice: [
      { q: "A Doppler shift of 400 Hz occurs at 3 GHz. What is the radial velocity?", a: "v = 400 x 0.1 / 2 = 20 m/s." },
      { q: "How does doubling the range change the echo power?", a: "It falls by a factor of 16, because the power varies with 1 / R^4." }
    ]
  },
  73: {
    intro: "Digital television broadcasts use OFDM over a wide UHF channel. Coverage depends on transmitter power, antenna height, and the terrain between transmitter and home.",
    sections: [
      { h: "OFDM symbol and guard interval", p: [
        "OFDM splits the channel into many subcarriers. A guard interval longer than the echo delay prevents multipath from corrupting the symbol."
      ], eq: "guard interval > maximum echo delay" },
      { h: "Single-frequency networks", p: [
        "Several transmitters on one channel work if their signals arrive within the guard interval. Echoes from farther transmitters then add to the signal instead of cancelling it."
      ] }
    ],
    example: {
      q: "A network has echoes up to 40 us late. What is the minimum guard interval?",
      a: "Longer than 40 us. Path difference alone is 40 us x 3e8 = 12 km."
    },
    practice: [
      { q: "Transmitters are 20 km apart. What delay does the far one add?", a: "20 km / 3e8 = 67 us." },
      { q: "Why does a single-frequency network need timing alignment?", a: "Signals from different transmitters must arrive within the guard interval, so the transmitters must be synchronized." }
    ]
  },
  74: {
    intro: "Professional mobile radio covers analog and digital systems for dispatch and public safety. Trunking and repeaters extend range and share channels among many users.",
    sections: [
      { h: "Repeaters", p: [
        "A repeater receives on one frequency and transmits on another, which extends range from a high site. The two frequencies are separated by a duplex offset."
      ] },
      { h: "Trunking", p: [
        "A trunked system assigns channels dynamically from a pool. Users share the pool, so the same number of channels serves more users than conventional channels."
      ] }
    ],
    example: {
      q: "A repeater receives at 450.000 MHz and transmits at 460.000 MHz. What is the duplex offset?",
      a: "10 MHz."
    },
    practice: [
      { q: "A system has 10 trunked channels and 200 users with 5% busy. How many channels are busy on average?", a: "0.05 x 200 = 10 channel-equivalents of demand, so the system is at capacity." },
      { q: "Why is a repeater placed on a high site?", a: "Height increases line of sight, which extends coverage for the same transmit power." }
    ]
  },
  75: {
    intro: "A satellite link covers tens of thousands of kilometers, and the link budget must include the satellite's antenna, transponder, and Doppler shift from its motion.",
    sections: [
      { h: "Link budget", p: [
        "The downlink carrier-to-noise ratio is the satellite EIRP plus the ground receiver gain, minus the path loss, minus the noise power in the receiver bandwidth."
      ], eq: "C/N = EIRP + G/T - FSPL - k - 10 log10(B)" },
      { h: "Doppler", p: [
        "A moving satellite shifts the received frequency. Ground stations correct the shift, or the receiver tracks it."
      ], eq: "f_D = (v_r / c) f" }
    ],
    example: {
      q: "A satellite is at 40,000 km for a 1.5 GHz link. What is the free-space path loss?",
      a: "FSPL = 20 log10(40000) + 20 log10(1500) + 32.44 = 92.0 + 63.5 + 32.4 = 187.9 dB."
    },
    practice: [
      { q: "A satellite moves toward a ground station at 7 km/s and transmits at 1.5 GHz. What is the Doppler shift?", a: "7000 / 3e8 x 1.5e9 = 35 kHz." },
      { q: "Why does a satellite receiver need radiation-tolerant parts?", a: "Radiation in orbit damages semiconductors and changes their behavior, so parts must be qualified to withstand it." }
    ]
  }
});
