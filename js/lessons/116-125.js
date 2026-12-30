// Full lessons for chapters 116-125 (propagation model standards, coverage statistics, antenna bandwidth limits, characteristic modes, mutual coupling, array scan impedance, body effects, adaptive tuning, SAR, exposure).
// Each lesson: intro, sections, example (question and worked answer), practice (question and answer).
(window.TOPIC_LESSONS = window.TOPIC_LESSONS || {});
Object.assign(window.TOPIC_LESSONS, {
  116: {
    intro: "Propagation models used for planning and regulation are standardized so that different groups get the same answer for the same path. Engineers must know each model's range of validity.",
    sections: [
      { h: "Standard point-to-area models", p: [
        "ITU-R P.1546 predicts field strength over land for a transmitter and a broad receiving area, across a wide frequency range. It uses the path length, antenna height, and distance-based curves."
      ] },
      { h: "Validation", p: [
        "A model is validated by comparing its predictions with measurements, using the mean error and its spread. A model should not be used outside the conditions in which it was validated."
      ], eq: "mean error = mean(predicted - measured)" }
    ],
    example: {
      q: "A model predicts 60 dB of path loss, and the measured loss is 57 dB, averaged over a route. What is the mean error?",
      a: "Predicted minus measured = 60 - 57 = +3 dB, so the model is pessimistic by 3 dB."
    },
    practice: [
      { q: "A model predicts 50 dB, and measurements average 53 dB. What is the mean error?", a: "-3 dB, so the model is optimistic." },
      { q: "Why should a model not be used outside its validated range?", a: "Its curves were fitted to specific frequencies, distances, and environments, so predictions elsewhere can be wrong by a large margin." }
    ]
  },
  117: {
    intro: "Coverage planning predicts whether a service works at a place, not only the average loss. Randomness from shadowing and path-loss uncertainty sets the fraction of locations that get service.",
    sections: [
      { h: "Coverage probability", p: [
        "If shadowing is log-normal with standard deviation sigma, the chance that a location gets a signal above a threshold depends on the margin relative to the median signal."
      ], eq: "P(coverage) = 1 - Q( margin / sigma )" },
      { h: "Availability", p: [
        "Link availability is the fraction of time the link meets its requirement. Fading and interference both reduce it."
      ] }
    ],
    example: {
      q: "The median signal is 6 dB above threshold, and the shadowing standard deviation is 6 dB. What fraction of locations has coverage?",
      a: "1 - Q(1) = 1 - 0.159 = 0.84, so about 84%."
    },
    practice: [
      { q: "The margin is 0 dB. What is the coverage probability?", a: "50%." },
      { q: "What does a larger shadowing spread do to coverage at the same median?", a: "It lowers the coverage fraction, because more locations fall below the threshold." }
    ]
  },
  118: {
    intro: "Bandwidth limits are physical. For a given size, an antenna can only reach a certain bandwidth, and a matching network can only transform impedance across a limited band.",
    sections: [
      { h: "Chu-Harrington limit", p: [
        "Antenna Q and size set the best bandwidth achievable. Smaller antennas have higher Q and narrower bandwidth, as chapter 60 showed."
      ] },
      { h: "Bode-Fano limit", p: [
        "A matching network between a load and a source has a bandwidth limit that depends on the load's reactance and its Q, through the Bode-Fano integral."
      ], eq: "integral of ln(1/|Gamma|) d omega <= pi / (RC)  (for an RC load)" }
    ],
    example: {
      q: "A load has R = 50 ohms and C = 2 pF. What is the Bode-Fano integral bound on ln(1/|Gamma|)?",
      a: "pi / (RC) = 3.14 / (50 x 2e-12) = 3.14e10 rad/s."
    },
    practice: [
      { q: "The same load with C = 4 pF has what bound?", a: "1.57e10 rad/s, which is half." },
      { q: "What happens to matchable bandwidth as the load capacitance rises?", a: "It falls, because the bound is inversely proportional to the capacitance." }
    ]
  },
  119: {
    intro: "Characteristic mode analysis finds the natural current patterns of a conducting body. Those patterns show where to place a feed, and which modes radiate efficiently.",
    sections: [
      { h: "Characteristic modes", p: [
        "Each mode has a characteristic eigenvalue. Modes with small eigenvalues radiate well, and the mode's current pattern shows where it is strong."
      ], eq: "X_n = eigenvalue of the impedance matrix" },
      { h: "Using modes for design", p: [
        "A feed placed where a useful mode has strong current excites that mode. A designer then shapes the body to tune the mode frequency and bandwidth."
      ] }
    ],
    example: {
      q: "A mode has eigenvalue X = 0 at 1.8 GHz. What does that mean?",
      a: "The mode is resonant at 1.8 GHz, so it radiates efficiently there."
    },
    practice: [
      { q: "A mode has eigenvalue 1 at 2 GHz. Is it resonant?", a: "Not exactly. A large eigenvalue means it does not resonate well at that frequency." },
      { q: "Why place a feed in a region of strong current?", a: "The mode is excited most strongly there, which couples the feed efficiently to it." }
    ]
  },
  120: {
    intro: "Elements in an array couple. The coupling changes each element's impedance and pattern, so a practical array needs a model or calibration that includes that coupling.",
    sections: [
      { h: "Coupling matrix", p: [
        "The impedance matrix relates the voltage at each element to the current at every element. Its off-diagonal terms are the mutual impedances."
      ], eq: "V = Z I" },
      { h: "Calibration", p: [
        "Measured active patterns include coupling. Calibration corrects the feed weights so that the array's beam matches the design."
      ] }
    ],
    example: {
      q: "Two elements have self-impedance 50 ohms and mutual impedance 5 ohms. What is the input voltage for a 1 A current into element 1 with element 2 open?",
      a: "V1 = 50 x 1 + 5 x 0 = 50 V, and V2 = 5 V."
    },
    practice: [
      { q: "The same elements have 5 ohms mutual impedance, and element 2 carries 0.5 A with element 1 at 1 A. What is V1?", a: "50 + 2.5 = 52.5 V." },
      { q: "Why do mutual impedances matter for beam steering?", a: "They change each element's effective impedance and phase, which shifts the beam from its designed direction." }
    ]
  },
  121: {
    intro: "In a phased array, each element sees an impedance that changes with beam direction. Scan impedance can become very high or very low at some angles, which blocks radiation.",
    sections: [
      { h: "Active reflection", p: [
        "The active reflection coefficient is the reflection an element sees when the whole array is driven. It changes with scan angle and frequency."
      ] },
      { h: "Scan blindness", p: [
        "At certain scan angles, the active reflection approaches one. The array then radiates very little power in that direction, and the beam has a gap."
      ] }
    ],
    example: {
      q: "An element's active reflection is 0.9 at a scan angle. What fraction of power is reflected?",
      a: "0.81, or 81% of the incident power."
    },
    practice: [
      { q: "A reflection of 0.5 occurs at another angle. What fraction is reflected?", a: "25%." },
      { q: "What is beam squint?", a: "The change of beam angle with frequency in a wideband array, caused by the phase shift at each element." }
    ]
  },
  122: {
    intro: "A phone or handset is not an isolated antenna. A hand, head, or enclosure changes the impedance, pattern, and efficiency, and the effect is strongest at the lower bands.",
    sections: [
      { h: "Body loading", p: [
        "A body near the antenna absorbs power and detunes the antenna. The efficiency drop can be several dB when the device is held."
      ] },
      { h: "Proximity detuning", p: [
        "Approaching the device changes the antenna's resonance. Adaptive matching or tuning restores the match."
      ] }
    ],
    example: {
      q: "A device's efficiency is 60% in free space and 40% with a hand near it. What is the loss in dB?",
      a: "10 log10(0.4 / 0.6) = -1.8 dB."
    },
    practice: [
      { q: "Efficiency falls from 50% to 25%. What is the loss in dB?", a: "-3.0 dB." },
      { q: "Why does an enclosure change antenna performance?", a: "Metal parts and the board redirect currents and change the antenna's effective ground, which shifts its match and pattern." }
    ]
  },
  123: {
    intro: "Tunable and reconfigurable antennas change their match or band to follow the environment or the required service. Each control adds loss, and the designer balances control against efficiency.",
    sections: [
      { h: "Adaptive tuning", p: [
        "A tunable matching network, often with varactors or switches, adjusts the antenna match. The control signal is chosen from a sensor or a measurement of reflected power."
      ] },
      { h: "Reconfigurable bands", p: [
        "A switched element can change the electrical length of the antenna, which moves its resonance to another band."
      ] }
    ],
    example: {
      q: "A tuner adds 0.5 dB of loss and the antenna efficiency before tuning is 70%. What is the efficiency after tuning?",
      a: "70% x 10^(-0.05) = 62.4%."
    },
    practice: [
      { q: "A tuner adds 1 dB of loss to an antenna at 80% efficiency. What is the efficiency?", a: "63.5%." },
      { q: "Why tune rather than design for the worst case?", a: "A tuned antenna keeps a good match across conditions, while a fixed match is good only in its design condition." }
    ]
  },
  124: {
    intro: "Specific absorption rate (SAR) measures the power absorbed per unit mass of tissue. Limits are set so that the heat from RF exposure stays within safe bounds.",
    sections: [
      { h: "SAR definition", p: [
        "SAR is the rate of energy absorbed per kilogram of tissue. It depends on the local field, the tissue's conductivity, and its density."
      ], eq: "SAR = sigma |E|^2 / rho" },
      { h: "Numerical SAR", p: [
        "A simulation of a human model computes the local field and SAR. Peak spatial SAR, averaged over a small mass, is the quantity usually compared with the limit."
      ] }
    ],
    example: {
      q: "Tissue has conductivity 1 S/m, density 1000 kg/m^3, and local rms field 10 V/m. What is the SAR?",
      a: "SAR = 1 x 100 / 1000 = 0.1 W/kg."
    },
    practice: [
      { q: "The same tissue has a local field of 20 V/m. What is the SAR?", a: "0.4 W/kg." },
      { q: "Why average SAR over a mass?", a: "Limits apply to a set mass of tissue, so the value must be averaged over that mass rather than taken at a single point." }
    ]
  },
  125: {
    intro: "Exposure assessment asks whether a device or base station keeps people within limits. The method depends on distance, frequency, and whether the exposure is local or whole-body.",
    sections: [
      { h: "Power density", p: [
        "At distances in the far field, the power density falls with the square of distance. It is compared with a limit that depends on frequency."
      ], eq: "S = EIRP / (4 pi R^2)" },
      { h: "Compliance", p: [
        "A device is compliant when its measured or computed exposure is below the limit, including the measurement uncertainty."
      ] }
    ],
    example: {
      q: "A transmitter has 1 W EIRP. What is the power density at 2 m?",
      a: "S = 1 / (4 pi x 4) = 0.0199 W/m^2, or about 2 uW/cm^2 (1 W/m^2 = 100 uW/cm^2)."
    },
    practice: [
      { q: "A transmitter has 10 W EIRP. What is the density at 5 m?", a: "10 / (4 pi x 25) = 0.032 W/m^2." },
      { q: "Why add measurement uncertainty to a compliance check?", a: "A measured value near the limit may actually exceed it, and the uncertainty shows how much margin is needed." }
    ]
  }
});

