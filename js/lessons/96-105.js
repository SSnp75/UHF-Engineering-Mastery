// Full lessons for chapters 96-105 (RFIC layout and parasitics, PDKs, yield, reliability, substrate coupling, MIPI RFFE, JESD204, register control, calibration FSMs, RF SoC co-design).
// Each lesson: intro, sections, example (question and worked answer), practice (question and answer).
(window.TOPIC_LESSONS = window.TOPIC_LESSONS || {});
Object.assign(window.TOPIC_LESSONS, {
  96: {
    intro: "A schematic is not the circuit. Layout adds parasitic resistance, capacitance, and inductance that move the frequency and gain. Extraction measures these effects so they can be simulated.",
    sections: [
      { h: "Layout-dependent parasitics", p: [
        "Wire length, spacing, and transistor fingers all change parasitic capacitance. Two layouts of the same schematic can differ by several dB of gain or a shift in resonance."
      ] },
      { h: "On-chip inductors and transformers", p: [
        "A spiral inductor's self-resonance depends on its turns and the substrate. Its Q is limited by series resistance and substrate loss. A transformer adds coupling, which a designer sets with the spacing and turns ratio."
      ], eq: "Q = omega L / R_series (ignoring substrate loss)" }
    ],
    example: {
      q: "A spiral inductor has L = 2 nH and series resistance 1 ohm at 2.4 GHz. What is its Q, ignoring substrate loss?",
      a: "Q = 2 pi x 2.4e9 x 2e-9 / 1 = 30.2."
    },
    practice: [
      { q: "The same inductor has 2 ohms of series resistance. What is Q?", a: "15.1." },
      { q: "Why does layout change gain?", a: "Parasitic capacitance and resistance add to the intended components, which changes the impedance and so the gain." }
    ]
  },
  97: {
    intro: "A process design kit (PDK) is the foundry's package of device models, passive models, and design rules. Designs are checked against the PDK before tape-out.",
    sections: [
      { h: "Design rules", p: [
        "Design rules set minimum widths, spacings, and enclosure distances. A layout that breaks a rule may not be manufacturable, even if its simulation is correct."
      ] },
      { h: "Post-layout verification", p: [
        "Post-layout verification extracts the parasitics from the finished layout and runs the simulation again. It checks design rules and layout-versus-schematic match before release."
      ] }
    ],
    example: {
      q: "A metal line must be at least 0.2 um wide and the design uses 0.15 um. How many microns short is it?",
      a: "0.05 um short, so the layout fails the rule."
    },
    practice: [
      { q: "A design uses 0.25 um spacing where the rule is 0.2 um. Does it pass?", a: "Yes." },
      { q: "Why run post-layout simulation?", a: "The extracted parasitics can shift performance enough to fail the specification even when the pre-layout simulation passed." }
    ]
  },
  98: {
    intro: "Every chip differs from the next because of process variation. Yield is the fraction of chips that meet specification across that variation.",
    sections: [
      { h: "Monte Carlo analysis", p: [
        "Monte Carlo simulation samples device parameters from their statistical distributions, runs the circuit many times, and counts the fraction that pass. That fraction estimates yield."
      ], eq: "yield = passing samples / total samples" },
      { h: "Corners", p: [
        "Corner analysis simulates the extreme process, voltage, and temperature combinations. It is faster than Monte Carlo, but it does not give a yield number."
      ] }
    ],
    example: {
      q: "In 10,000 Monte Carlo runs, 9,650 meet the specification. What is the yield?",
      a: "96.5%."
    },
    practice: [
      { q: "A design passes 470 of 500 runs. What is the yield?", a: "94%." },
      { q: "What does a corner analysis not give?", a: "A yield estimate, because it checks only the extreme points, not the distribution between them." }
    ]
  },
  99: {
    intro: "Circuits wear out. Current density, heat, and electric fields cause metal and transistor degradation over years. Lifetime models set the operating limits.",
    sections: [
      { h: "Electromigration", p: [
        "Current density moves metal atoms over time, which eventually opens a wire. Black's equation gives the median time to failure, which falls as current density and temperature rise."
      ], eq: "MTTF = A J^-n exp(Ea / kT)" },
      { h: "Hot carriers and bias-temperature instability", p: [
        "Hot carriers and bias-temperature instability shift a transistor's threshold over time. Designs keep voltages and temperatures within the limits from accelerated tests."
      ] }
    ],
    example: {
      q: "Doubling current density, with n = 2, changes MTTF by what factor?",
      a: "MTTF falls by a factor of 2^2 = 4."
    },
    practice: [
      { q: "A wire's current density increases by 50% with n = 2. What is the change in MTTF?", a: "MTTF falls to 1/2.25 = 0.44 of its original value." },
      { q: "Why does temperature shorten lifetime?", a: "Higher temperature speeds atomic diffusion and the chemical reactions behind degradation." }
    ]
  },
  100: {
    intro: "Digital circuits on the same chip inject noise into the substrate and the power rails. That noise reaches sensitive RF circuits and degrades their noise and spurs.",
    sections: [
      { h: "Substrate coupling", p: [
        "Switching digital logic injects current into the silicon. That current spreads through the substrate and reaches nearby RF blocks."
      ] },
      { h: "Isolation", p: [
        "Guard rings, deep n-wells, and trenches block substrate paths. Separating the power domains reduces the noise that reaches the RF supply."
      ] }
    ],
    example: {
      q: "A digital supply has 20 mV of noise at 100 MHz. The RF block has 40 dB of supply rejection at that frequency. What noise reaches it?",
      a: "20 mV / 100 = 0.2 mV."
    },
    practice: [
      { q: "A supply has 50 mV of noise and the RF block has 30 dB of rejection. What reaches the block?", a: "1.6 mV (50 / 31.6)." },
      { q: "What does a guard ring do?", a: "It collects the injected current, so it does not spread through the substrate to the RF block." }
    ]
  },
  101: {
    intro: "MIPI RFFE is a two-wire bus that sets the state of RF front-end parts, such as power amplifiers, switches, and tuners. It replaces many parallel control lines.",
    sections: [
      { h: "Bus structure", p: [
        "A master device drives the bus, and slave devices respond to their assigned addresses. Each slave has registers that set its state."
      ] },
      { h: "Timing", p: [
        "Each register write takes a fixed number of clock cycles. The total time for a full front-end change sets how fast a band can switch."
      ], eq: "t_write = N_bits / f_SCLK" }
    ],
    example: {
      q: "A write frame has 24 bits on a 26 MHz clock. How long does it take?",
      a: "24 / 26e6 = 0.92 us."
    },
    practice: [
      { q: "A 40-bit frame runs at 26 MHz. What is the time?", a: "1.54 us." },
      { q: "Why does a front end use a serial bus instead of parallel lines?", a: "It needs fewer pins and wires, which lowers cost and board area." }
    ]
  },
  102: {
    intro: "JESD204 is a high-speed serial link between a converter and an FPGA. It carries sample data in frames and keeps the converter and logic aligned.",
    sections: [
      { h: "Lane rate", p: [
        "Lane rate is the sample rate times the bits per sample, times the encoding overhead, divided by the number of lanes."
      ], eq: "lane rate = (f_s x N x 10/8 encoding) / L" },
      { h: "Deterministic latency", p: [
        "SYSREF is a reference signal that makes the link's latency fixed and known. Without it, the latency can change at each power-up."
      ] }
    ],
    example: {
      q: "An ADC samples at 1 GS/s with 16 bits per sample over 4 lanes, using 8b/10b encoding. What is the lane rate?",
      a: "1e9 x 16 x 1.25 / 4 = 5 Gb/s per lane."
    },
    practice: [
      { q: "A 500 MS/s converter with 14 bits over 2 lanes, using 8b/10b. What is the lane rate?", a: "500e6 x 14 x 1.25 / 2 = 4.375 Gb/s per lane." },
      { q: "Why does JESD204 need SYSREF?", a: "It aligns the frame boundaries across devices, which makes the latency deterministic." }
    ]
  },
  103: {
    intro: "An RF transceiver has many settings, all written through a register map. Software that writes the map in the wrong order can leave the device in an invalid state.",
    sections: [
      { h: "Register map", p: [
        "The register map lists each address, the fields in it, and each field's function and reset value. A consistent map lets drivers be written and checked."
      ] },
      { h: "Sequencing", p: [
        "Some settings depend on others. A sequence writes the prerequisite registers first and verifies each step with a read-back."
      ] }
    ],
    example: {
      q: "A register holds 16 bits, with a 4-bit field at bits 7:4. What is the mask for that field?",
      a: "0x00F0."
    },
    practice: [
      { q: "What is the mask for a 3-bit field at bits 10:8?", a: "0x0700." },
      { q: "Why read back a register after writing it?", a: "It confirms that the write took effect and that the device accepted the value." }
    ]
  },
  104: {
    intro: "Calibration corrects an RF chain's errors, such as gain, phase, and DC offset. A state machine runs the steps in order and recovers when a step fails.",
    sections: [
      { h: "State machine", p: [
        "Each calibration state has a clear entry condition, an action, and an exit condition. Errors route to a recovery state rather than halting the chip."
      ] },
      { h: "Stored results", p: [
        "Calibration values stored in memory avoid repeating slow steps at each power-up. A temperature change can trigger recalibration when the stored values drift too far."
      ] }
    ],
    example: {
      q: "A DC offset calibration gives 12 mV. The stored value was 8 mV from the last power-up. What is the change?",
      a: "4 mV."
    },
    practice: [
      { q: "A calibration times out after 2 ms, and the limit is 1 ms. What should the state machine do?", a: "Enter a recovery state, retry the step, and report an error if it keeps failing." },
      { q: "When should recalibration run?", a: "When temperature or supply has drifted past the limit that the stored calibration tolerates." }
    ]
  },
  105: {
    intro: "An RF SoC combines a processor, digital blocks, and RF hardware on one chip. Each function is split between hardware and software to meet timing, power, and cost goals.",
    sections: [
      { h: "Partitioning", p: [
        "Fast, fixed functions go to hardware. Flexible, slow, or complex functions go to software. A real-time control loop with a deadline is a common hardware candidate."
      ] },
      { h: "Drivers", p: [
        "A driver layer hides register details from the application. Interrupts and DMA move data without tying up the processor."
      ] }
    ],
    example: {
      q: "A control loop must update every 100 us. The processor takes 80 us to run it. Is there margin?",
      a: "Yes. 20 us is free, so the loop fits with 20% margin."
    },
    practice: [
      { q: "A loop of 150 us must run every 100 us. Does it fit?", a: "No. It must move to hardware or be simplified." },
      { q: "Why use DMA for sample transfer?", a: "It moves data to memory without occupying the processor for each word." }
    ]
  }
});
