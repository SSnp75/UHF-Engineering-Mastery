// Full lessons for chapters 76-85 (interference, spectrum planning, ADC/DAC, clocking, hardware security, thermal, DFT, post-silicon, metrology, research).
// Each lesson: intro, sections, example (question and worked answer), practice (question and answer).
(window.TOPIC_LESSONS = window.TOPIC_LESSONS || {});
Object.assign(window.TOPIC_LESSONS, {
  76: {
    intro: "Interference is the main limit on many UHF systems. A receiver can fail from a weak interferer close in frequency or from a strong one far away.",
    sections: [
      { h: "Interference budget", p: [
        "An interference budget adds each source's contribution to the noise floor. Every source is given a share of the allowed total, so the system meets its sensitivity."
      ] },
      { h: "Blocking and reciprocal mixing", p: [
        "A strong out-of-band interferer can drive a receiver into compression, which lowers its gain. Reciprocal mixing happens when a nearby interferer's phase noise mixes with the local oscillator and lands in the band."
      ] }
    ],
    example: {
      q: "A receiver's noise floor is -100 dBm. An interferer raises it by 3 dB. What is the new floor?",
      a: "-100 + 3 = -97 dBm."
    },
    practice: [
      { q: "The noise floor is -100 dBm and must stay within 1 dB of its original level. How much noise power is allowed from all interferers combined?", a: "About 26% of the noise power, since 10^0.1 - 1 = 0.26." },
      { q: "What is reciprocal mixing?", a: "A strong interferer's phase noise mixes with the local oscillator and moves into the wanted band." }
    ]
  },
  77: {
    intro: "Frequency planning assigns channels so that neighboring transmitters do not interfere, and so that cells reuse frequencies without collision.",
    sections: [
      { h: "Frequency reuse", p: [
        "A cellular system with cluster size N reuses each channel in cells that are at least N cells apart. Larger clusters reduce co-channel interference and reduce capacity per cell."
      ], eq: "capacity per cell ~ total channels / N" },
      { h: "Guard bands and masks", p: [
        "Guard bands are unused spectrum between channels. Emission masks set how much power may leak outside the channel."
      ] }
    ],
    example: {
      q: "A system has 84 channels and a cluster size of 7. How many channels does each cell use?",
      a: "84 / 7 = 12 channels per cell."
    },
    practice: [
      { q: "A system has 120 channels and a cluster size of 4. How many channels per cell?", a: "30." },
      { q: "Why does a larger cluster reduce interference?", a: "Reused channels are farther apart, so co-channel cells are weaker at the receiver." }
    ]
  },
  78: {
    intro: "An analog-to-digital converter (ADC) turns an analog signal into samples. Its resolution, sampling jitter, and linearity set how well a wideband RF signal can be captured.",
    sections: [
      { h: "Jitter-limited SNR", p: [
        "Clock jitter adds noise that grows with the input frequency. The SNR limit from jitter depends on the rms jitter and the signal frequency."
      ], eq: "SNR_jitter (dB) = -20 log10(2 pi f_in t_rms)" },
      { h: "Effective number of bits", p: [
        "ENOB is the resolution an ideal converter would need to give the same SNR as the real one. It captures noise and distortion together."
      ], eq: "ENOB = (SINAD - 1.76) / 6.02" }
    ],
    example: {
      q: "A converter samples a 1 GHz input with 100 fs rms jitter. What is the jitter-limited SNR?",
      a: "-20 log10(2 pi x 1e9 x 1e-13) = -20 log10(6.28e-4) = 64 dB."
    },
    practice: [
      { q: "A converter has SINAD 62 dB. What is its ENOB?", a: "(62 - 1.76) / 6.02 = 10.0 bits." },
      { q: "Why does jitter matter more at higher input frequencies?", a: "A fixed timing error is a larger phase error at a higher frequency, so the SNR limit falls." }
    ]
  },
  79: {
    intro: "Every RF system depends on clocks. Reference oscillators, PLLs, and distribution set the frequency accuracy, the phase noise, and the timing between channels.",
    sections: [
      { h: "Phase noise and jitter", p: [
        "Phase noise is the frequency-domain view of timing error. Jitter is the time-domain integral of phase noise over a band. The two are related, so a designer can convert between them."
      ], eq: "t_rms = sqrt(2 integral L(f) df) / (2 pi f0)" },
      { h: "Multichannel coherence", p: [
        "Phase-coherent receivers and transmitters share one reference so that their phases stay fixed relative to each other. Beamforming and direction finding need this."
      ] }
    ],
    example: {
      q: "A 1 GHz carrier has 10 ps rms jitter. What is the equivalent rms phase error?",
      a: "2 pi x 1e9 x 1e-11 = 0.063 rad, or 3.6 degrees."
    },
    practice: [
      { q: "The same jitter at 2.4 GHz gives what phase error?", a: "0.151 rad, or 8.6 degrees." },
      { q: "Why must phase-coherent channels share a reference?", a: "Independent oscillators drift apart in phase, so beam directions and phase measurements drift." }
    ]
  },
  80: {
    intro: "Hardware security protects a radio's identity, keys, and control. Physical properties of the radio can also identify it, which supports authentication.",
    sections: [
      { h: "RF fingerprinting", p: [
        "Small imperfections in a transmitter's analog hardware, such as frequency offset and IQ imbalance, form a signature. A receiver can match a signal to a device by measuring the signature."
      ] },
      { h: "Root of trust and side channels", p: [
        "A hardware root of trust holds keys that software cannot read. Side-channel attacks recover secrets from timing, power, or emissions, so designs include countermeasures and tests."
      ] }
    ],
    example: {
      q: "A transmitter has a 2 ppm frequency offset at 2.4 GHz. What is the offset in hertz?",
      a: "2e-6 x 2.4e9 = 4.8 kHz."
    },
    practice: [
      { q: "A transmitter has a 10 ppm offset at 900 MHz. What is the offset?", a: "9 kHz." },
      { q: "Why is a physical fingerprint useful for authentication?", a: "It is hard to copy because it comes from manufacturing variation, so it adds a check that software keys alone do not provide." }
    ]
  },
  81: {
    intro: "Heat limits the power and lifetime of RF parts. Thermal design computes the junction temperature from power and the thermal path to the environment.",
    sections: [
      { h: "Thermal resistance", p: [
        "Thermal resistance is the temperature rise per watt along a heat path. Series resistances add, from junction to case, case to heat sink, and heat sink to ambient."
      ], eq: "T_j = T_a + P (theta_jc + theta_cs + theta_sa)" },
      { h: "Self-heating", p: [
        "A power amplifier heats itself, and its gain and bias shift with temperature. The electrothermal loop must be checked at the highest power."
      ] }
    ],
    example: {
      q: "A PA dissipates 6 W with theta_jc = 2 C/W, theta_cs = 0.5 C/W, and theta_sa = 5 C/W. Ambient is 40 C. What is the junction temperature?",
      a: "T_j = 40 + 6 x 7.5 = 85 C."
    },
    practice: [
      { q: "A part dissipates 3 W with theta_jc = 4 C/W and ambient 50 C. What is T_j with no other resistance?", a: "50 + 12 = 62 C." },
      { q: "What is self-heating?", a: "The device warms from its own dissipation, which changes its electrical behavior in turn." }
    ]
  },
  82: {
    intro: "Testing every RF chip with a full bench setup is too slow and expensive. Built-in test (BIST) and design for test move measurements onto the chip.",
    sections: [
      { h: "Loopback", p: [
        "Loopback sends the transmitter output back into the receiver on the same chip. Testing the chain this way checks most of its function without external signals."
      ] },
      { h: "Test coverage", p: [
        "Test coverage is the fraction of faults or specification points the test catches. Higher coverage costs more test time, so designers balance the two."
      ], eq: "coverage = detected faults / total faults" }
    ],
    example: {
      q: "A test set finds 950 of 1000 injected faults. What is the coverage?",
      a: "95%."
    },
    practice: [
      { q: "A test finds 380 faults of 400. What is the coverage?", a: "95%." },
      { q: "Why does loopback reduce test cost?", a: "It removes the need for external signal sources and high-performance instruments for many tests." }
    ]
  },
  83: {
    intro: "Post-silicon validation checks new chips on the bench and compares them with the design model. Gaps between silicon and model drive the next design revision.",
    sections: [
      { h: "Bring-up", p: [
        "Bring-up begins with power-on and basic functions, then moves to RF performance on the wafer and on boards. Each step confirms the step before it."
      ] },
      { h: "Correlation", p: [
        "Design-to-silicon correlation compares measured and simulated results across process corners. Differences point to parasitics, models, or process shifts."
      ] }
    ],
    example: {
      q: "Simulated gain is 20.0 dB and measured gain is 18.5 dB. What is the correlation error?",
      a: "1.5 dB."
    },
    practice: [
      { q: "Measured output power is 1.2 dB below simulation across 10 parts. What should the designer check first?", a: "The model's parasitics and the fixture de-embedding, because a consistent offset often comes from them." },
      { q: "What is a silicon erratum?", a: "A documented defect in silicon with a known workaround." }
    ]
  },
  84: {
    intro: "Metrology gives measurements that can be traced to national standards, with a known uncertainty. Fixture de-embedding and on-wafer calibration are the methods that make on-chip measurements accurate.",
    sections: [
      { h: "Traceability", p: [
        "A measurement is traceable when it links through an unbroken chain of calibrations to a national standard, and each link carries its own uncertainty."
      ] },
      { h: "De-embedding", p: [
        "A test fixture adds its own loss and reflection. De-embedding removes the fixture using measured or modeled fixture networks, so the device's own response remains."
      ], eq: "S_DUT = de-embed(S_measured, S_fixture)" }
    ],
    example: {
      q: "A fixture adds 0.5 dB of loss and the measurement reads 6.0 dB. What is the device loss after de-embedding?",
      a: "About 5.5 dB, if the fixture loss is simply removed. Real de-embedding uses full two-port data."
    },
    practice: [
      { q: "What does an uncertainty budget list?", a: "Each error source, its size, and its contribution to the total uncertainty." },
      { q: "Why do on-wafer measurements need their own calibration?", a: "Probes and their pads add loss and reflection that the standard coaxial calibration does not capture." }
    ]
  },
  85: {
    intro: "Research-level optimization uses system models, statistics, and learning to explore designs faster than hand analysis. Reproducibility means others can repeat the results.",
    sections: [
      { h: "Surrogate models", p: [
        "A surrogate model is a fast approximation of a slow simulation. It is trained on sample runs and then used to search the design space."
      ] },
      { h: "Reproducibility", p: [
        "A reproducible experiment records code, data, parameters, and random seeds. Without these, another group cannot confirm the result."
      ] }
    ],
    example: {
      q: "A full simulation takes 10 minutes. A surrogate takes 0.1 seconds. How many surrogate evaluations fit in the time of 100 simulations?",
      a: "100 simulations take 1000 minutes = 60,000 seconds, so 600,000 surrogate evaluations."
    },
    practice: [
      { q: "Why must a surrogate be checked against full simulation?", a: "The surrogate is only accurate in the region where it was trained, so outside that region its predictions can be wrong." },
      { q: "What should a reproducible experiment record?", a: "Code version, data, parameters, and random seeds." }
    ]
  }
});
