// Full lessons for Level 3, chapters 31-42 (active devices, amplifiers, mixers, oscillators, PLLs, linearity, noise, bias).
// Each lesson: intro, sections, example (question and worked answer), practice (question and answer).
(window.TOPIC_LESSONS = window.TOPIC_LESSONS || {});
Object.assign(window.TOPIC_LESSONS, {
  31: {
    intro: "Transistors and diodes are the active parts of every UHF circuit. Their small-signal behavior, set by bias, determines gain and noise.",
    sections: [
      { h: "Bipolar transistor transconductance", p: [
        "A bipolar transistor's transconductance gm depends only on its collector current and the thermal voltage. Doubling the bias current doubles gm, which raises gain up to the limit set by parasitics."
      ], eq: "gm = Ic / V_T,   V_T = kT/q = 26 mV at 300 K" },
      { h: "FET and diode behavior", p: [
        "A field-effect transistor's gm depends on the square root of its bias current and on device width. A varactor diode's junction capacitance falls as reverse voltage rises, which is the basis of voltage tuning."
      ], eq: "C_j = C_j0 / sqrt(1 + V_R / phi)" }
    ],
    example: {
      q: "A bipolar transistor is biased at 2 mA. What is gm?",
      a: "gm = 0.002 / 0.026 = 77 mS."
    },
    practice: [
      { q: "What is gm at 0.5 mA?", a: "0.0005 / 0.026 = 19.2 mS." },
      { q: "Why does a varactor's capacitance fall as reverse voltage rises?", a: "A larger reverse voltage widens the depletion region at the junction, which lowers the junction capacitance." }
    ]
  },
  32: {
    intro: "A small-signal amplifier raises a weak signal with little distortion. Its gain, match, and stability are set by bias and the matching networks around the device.",
    sections: [
      { h: "Gain", p: [
        "A common-emitter or common-source stage gives a voltage gain of roughly gm times the load resistance. The sign is negative for the common-emitter and common-source configurations, which invert the signal."
      ], eq: "|Av| is about gm x R_L" },
      { h: "Stability", p: [
        "An amplifier is unconditionally stable when the stability factor K exceeds 1 and |Delta| is less than 1. A conditionally stable amplifier can oscillate with some source or load impedance, so its design must include a stability check across the band."
      ], eq: "K = (1 - |S11|^2 - |S22|^2 + |Delta|^2) / (2 |S12 S21|)" }
    ],
    example: {
      q: "A stage has gm = 77 mS and a 100 ohm load. What is its voltage gain?",
      a: "|Av| = 0.077 x 100 = 7.7, or 17.7 dB, with the inverting sign."
    },
    practice: [
      { q: "A stage has gm = 40 mS and a 200 ohm load. What is the gain in dB?", a: "|Av| = 8, which is 18.1 dB." },
      { q: "What does K > 1 with |Delta| < 1 tell a designer?", a: "The amplifier is unconditionally stable across all passive source and load impedances." }
    ]
  },
  33: {
    intro: "The first stage of a receiver sets its noise figure. A low-noise amplifier (LNA) adds the least possible noise while still delivering enough gain.",
    sections: [
      { h: "Noise factor and noise figure", p: [
        "Noise factor F is the ratio of input SNR to output SNR. Noise figure is F in dB. An equivalent noise temperature Te describes the same added noise.",
        "The noise-optimum source impedance is usually different from the impedance that gives maximum gain, so an LNA trades gain against noise by choosing its match."
      ], eq: "F = 1 + Te / 290 K,   NF_dB = 10 log10(F)" },
      { h: "Linearity versus noise", p: [
        "Raising the bias current generally lowers noise and raises linearity, but it also raises power use. The LNA design is a trade-off among these three quantities."
      ] }
    ],
    example: {
      q: "An LNA has a 1.5 dB noise figure. What is its equivalent noise temperature?",
      a: "F = 10^(0.15) = 1.413. Te = (1.413 - 1) x 290 = 120 K."
    },
    practice: [
      { q: "What is the equivalent noise temperature of a 0.8 dB noise figure?", a: "F = 1.202, Te = 0.202 x 290 = 58.7 K." },
      { q: "Why is the minimum-noise match not the maximum-gain match?", a: "The noise optimum depends on the device's noise correlation, which is not the same as the conjugate match that gives maximum power gain." }
    ]
  },
  34: {
    intro: "A power amplifier delivers watts of output. Its class sets how much of the DC power becomes RF output, and how linear the output is.",
    sections: [
      { h: "Efficiency by class", p: [
        "Class A conducts for the full cycle and reaches at most 50 percent efficiency. Class B conducts for half the cycle and reaches about 78.5 percent. Class AB sits between them. Classes D, E, and F switch the device more sharply to reach higher efficiency at the cost of harder design."
      ], eq: "eta = P_out / P_DC" },
      { h: "Load line", p: [
        "The load line is the path the device voltage and current trace under the load. Its slope is set by the load resistance, and the swing is limited by the supply voltage and the knee of the device."
      ] }
    ],
    example: {
      q: "A power amplifier delivers 1 W of output and draws 4 W from the supply. What is its efficiency and dissipation?",
      a: "eta = 25%. Dissipation = 4 - 1 = 3 W."
    },
    practice: [
      { q: "What DC power does a class B stage need for 10 W of output at its ideal efficiency?", a: "10 / 0.785 = 12.7 W." },
      { q: "Why is a class A amplifier used when linearity matters more than efficiency?", a: "It stays in its linear region for the whole cycle, so distortion is lowest, but half its DC power is wasted as heat." }
    ]
  },
  35: {
    intro: "A mixer multiplies an RF signal by a local oscillator (LO) signal. The output contains the sum and difference frequencies, and the difference is the intermediate frequency (IF).",
    sections: [
      { h: "Frequencies", p: [
        "The IF is the absolute difference between the RF and the LO. Each input frequency also has an image on the other side of the LO, and the image must be rejected or it lands in the IF band."
      ], eq: "f_IF = |f_RF - f_LO|,   f_image = 2 f_LO - f_RF" },
      { h: "Conversion loss and spurs", p: [
        "Conversion loss is the ratio of RF input power to IF output power. Other mixing products, from harmonics of the LO and RF, create spurs in the output."
      ] }
    ],
    example: {
      q: "An RF input is 900 MHz and the LO is 1000 MHz. What is the IF and where is the image?",
      a: "IF = 100 MHz. The image is at 2 x 1000 - 900 = 1100 MHz."
    },
    practice: [
      { q: "An RF input is 2.4 GHz and the LO is 2.0 GHz. What are the IF and image?", a: "IF = 400 MHz, image = 2.0 x 2 - 2.4 = 1.6 GHz." },
      { q: "Why does a receiver use a high-side LO sometimes?", a: "It moves the image frequency away from the desired band, and the image can be filtered more easily." }
    ]
  },
  36: {
    intro: "An oscillator is an amplifier with positive feedback that sustains a sinusoid. The frequency is set by a resonator in the feedback path.",
    sections: [
      { h: "Barkhausen criteria", p: [
        "Oscillation requires a loop gain of at least one and a total phase of zero around the loop. At startup the loop gain is above one, and the amplitude grows until gain compression lowers it to one."
      ], eq: "|A beta| = 1,   angle(A beta) = 0" },
      { h: "Colpitts frequency", p: [
        "In a Colpitts oscillator, the two capacitors in series with the tank form an effective capacitance that sets the frequency with the inductor."
      ], eq: "C_eq = C1 C2 / (C1 + C2),   f = 1 / (2 pi sqrt(L C_eq))" }
    ],
    example: {
      q: "A Colpitts oscillator has L = 10 nH and C1 = C2 = 10 pF. What is its frequency?",
      a: "C_eq = 5 pF, f = 1 / (2 pi sqrt(10e-9 x 5e-12)) = 712 MHz."
    },
    practice: [
      { q: "A Colpitts oscillator has L = 4.7 nH and C1 = C2 = 22 pF. What is its frequency?", a: "C_eq = 11 pF, f = 700 MHz." },
      { q: "Why does a high-Q resonator give a more stable oscillator?", a: "Its phase changes faster with frequency, so small disturbances in the loop shift the frequency less." }
    ]
  },
  37: {
    intro: "A voltage-controlled oscillator (VCO) changes its frequency with a control voltage. It is the core of every PLL and synthesizer.",
    sections: [
      { h: "Tuning gain", p: [
        "The tuning gain Kvco is the change in output frequency per volt of control voltage. A high Kvco makes the loop sensitive to noise on the control line."
      ], eq: "K_vco = delta f / delta V" },
      { h: "Phase noise", p: [
        "Leeson's model describes phase noise near the carrier. Phase noise falls with offset frequency at about 20 dB per decade in the 1/f^2 region, and it improves with higher resonator Q and higher signal power."
      ] }
    ],
    example: {
      q: "A VCO has phase noise of -110 dBc/Hz at 100 kHz offset. Estimate the noise at 1 MHz offset.",
      a: "In the 1/f^2 region noise falls 20 dB per decade, so -110 - 20 = -130 dBc/Hz."
    },
    practice: [
      { q: "A VCO has Kvco = 100 MHz/V and tunes from 0.5 V to 2.5 V. What is its tuning range?", a: "2.0 V x 100 MHz/V = 200 MHz." },
      { q: "Why does high Kvco make a PLL noisier?", a: "Noise on the control voltage shifts the output frequency by Kvco times the noise voltage, so a higher gain passes more noise." }
    ]
  },
  38: {
    intro: "A phase-locked loop (PLL) compares the phase of a reference with the phase of its output divided by N, and it steers the VCO until the two match.",
    sections: [
      { h: "Loop operation", p: [
        "The phase detector produces an error voltage. The loop filter smooths it and drives the VCO. At lock, the output frequency equals N times the reference."
      ], eq: "f_out = N x f_ref" },
      { h: "Loop bandwidth and stability", p: [
        "The loop bandwidth sets how fast the loop follows changes and how much VCO noise it suppresses. A phase margin of about 45 to 60 degrees gives a well-damped response."
      ] }
    ],
    example: {
      q: "A PLL has a 20 MHz reference. What divide ratio N gives 2.4 GHz?",
      a: "N = 2400 / 20 = 120."
    },
    practice: [
      { q: "A PLL has a 10 MHz reference and N = 90. What is the output and the channel step?", a: "900 MHz output, and the step is the reference, 10 MHz." },
      { q: "Why does a PLL with a wide loop bandwidth suppress VCO noise?", a: "Inside the loop bandwidth, the reference controls the output phase, so the VCO's own noise is suppressed there. Outside it, the VCO's noise is not corrected." }
    ]
  },
  39: {
    intro: "A frequency synthesizer produces many closely spaced channels from one reference. Integer-N steps equal the reference frequency; fractional-N allows finer steps.",
    sections: [
      { h: "Fractional-N step", p: [
        "A fractional-N synthesizer changes its divide ratio between integers, so the average divide can be fractional. The channel step is the reference divided by the modulus of the fractional accumulator."
      ], eq: "f_step = f_ref / M" },
      { h: "Reference spurs", p: [
        "Periodic error in the phase detector creates spurs at the reference frequency and its harmonics. Fractional-N designs need extra correction to keep spurs low."
      ] }
    ],
    example: {
      q: "A reference is 26 MHz and the fractional modulus is 2^20. What is the step?",
      a: "f_step = 26e6 / 1048576 = 24.8 Hz."
    },
    practice: [
      { q: "A reference is 10 MHz with a modulus of 1000. What is the step?", a: "10 kHz." },
      { q: "Why does a fractional-N synthesizer produce more spurs than an integer-N one?", a: "Changing the divide ratio creates periodic phase error, which appears as spurs unless the design cancels it." }
    ]
  },
  40: {
    intro: "Amplifiers and mixers are nonlinear. Compression, intermodulation, and harmonics are the three main signs, and each has a standard figure of merit.",
    sections: [
      { h: "P1dB", p: [
        "The 1 dB compression point is the input power where the gain drops by 1 dB. It sets the largest signal a stage can amplify without significant distortion."
      ] },
      { h: "Third-order intercept", p: [
        "Two tones produce third-order intermodulation products. The output intercept point OIP3 is the extrapolated output power where the fundamental and third-order products would be equal. A rough rule is that P1dB is about 9.6 dB below IIP3."
      ], eq: "OIP3 = P_out + (P_out - P_IM3) / 2,   P1dB approx IIP3 - 9.6 dB" }
    ],
    example: {
      q: "A stage has 15 dB gain and an output of +5 dBm for each tone. Its third-order product at the output is -50 dBm. What is its OIP3?",
      a: "OIP3 = 5 + (5 - (-50)) / 2 = 5 + 27.5 = 32.5 dBm."
    },
    practice: [
      { q: "What is P1dB for an input IIP3 of 0 dBm?", a: "About -9.6 dBm." },
      { q: "Why is a two-tone test used instead of a single tone?", a: "A single tone cannot produce intermodulation products, so only two tones reveal the third-order distortion." }
    ]
  },
  41: {
    intro: "Each stage in a receiver adds noise, and the first stage usually dominates. Friis's formula shows how the stages combine.",
    sections: [
      { h: "Friis formula", p: [
        "The total noise factor of a cascade depends most on the first stage. Later stages matter less when the first stage has high gain."
      ], eq: "F_total = F1 + (F2 - 1) / G1 + (F3 - 1) / (G1 G2) + ..." },
      { h: "Lossy elements first", p: [
        "A lossy element ahead of the LNA adds its full loss to the noise figure. A cable or filter before the LNA should be kept short and low loss."
      ] }
    ],
    example: {
      q: "An LNA (noise factor 1.413, gain 15 dB, or 31.6) is followed by a mixer with noise factor 10. What is the cascade noise figure?",
      a: "F = 1.413 + (10 - 1) / 31.6 = 1.70, which is 2.3 dB."
    },
    practice: [
      { q: "A 3 dB attenuator (noise factor 2, gain 0.5) precedes the LNA above. What is the cascade noise figure?", a: "F = 2 + (1.413 - 1) / 0.5 = 2.83, which is 4.5 dB." },
      { q: "Why does adding gain to the first stage help the later stages?", a: "Later-stage noise is divided by the gain ahead of it, so high first-stage gain makes their contribution small." }
    ]
  },
  42: {
    intro: "An RF stage must keep its bias steady while the device heats up. Thermal feedback, if it is not controlled, can destroy the device.",
    sections: [
      { h: "Temperature rise", p: [
        "A device's junction temperature rises by its dissipated power times its thermal resistance from junction to ambient."
      ], eq: "delta T = P_diss x theta_JA" },
      { h: "Thermal runaway", p: [
        "In a bipolar stage, collector current rises with temperature, which raises dissipation and temperature again. Emitter degeneration and temperature-compensated bias break this loop."
      ] }
    ],
    example: {
      q: "A device dissipates 2 W with a thermal resistance of 40 C/W. What is its temperature rise?",
      a: "delta T = 2 x 40 = 80 C above ambient."
    },
    practice: [
      { q: "A device dissipates 5 W with a thermal resistance of 10 C/W. What is the rise?", a: "50 C." },
      { q: "How does emitter degeneration stop thermal runaway?", a: "The resistor in the emitter lowers the bias voltage when current rises, so the current cannot keep climbing." }
    ]
  }
});

