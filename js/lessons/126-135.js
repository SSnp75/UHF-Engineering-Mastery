// Full lessons for chapters 126-135 (biomedical EM, formal verification, mixed-signal verification, hardware-in-the-loop, digital twins, fault injection, reliability, system identification, physics-informed ML, multidisciplinary optimization).
// Each lesson: intro, sections, example (question and worked answer), practice (question and answer).
(window.TOPIC_LESSONS = window.TOPIC_LESSONS || {});
Object.assign(window.TOPIC_LESSONS, {
  126: {
    intro: "Biomedical electromagnetic models predict how tissue and implanted or worn devices interact with RF fields. They support exposure assessment and device interference testing.",
    sections: [
      { h: "Body models", p: [
        "Anatomical models give tissue properties at each location. A simulation on such a model gives the local field and absorbed power inside the body."
      ] },
      { h: "Medical device EMC", p: [
        "A medical device must work near RF sources and must not disturb them. Tests check immunity to fields at specified levels and the emissions the device produces."
      ] }
    ],
    example: {
      q: "A test requires immunity to a 3 V/m field. The device fails at 2 V/m. What is the margin?",
      a: "It fails below the required level, so it does not pass (negative margin of 1 V/m)."
    },
    practice: [
      { q: "A device passes at 10 V/m. The requirement is 3 V/m. What is the margin in dB?", a: "20 log10(10/3) = 10.5 dB." },
      { q: "Why model the body in simulation?", a: "Its tissues change the field and absorption, so a model can predict exposure where direct measurement is impractical." }
    ]
  },
  127: {
    intro: "Formal verification proves that a design satisfies a property for every input, rather than only for the tests written. It is most useful for control logic, such as state machines.",
    sections: [
      { h: "Assertions", p: [
        "An assertion states a property that must hold at every clock cycle. SystemVerilog assertions check these properties in simulation or formally."
      ] },
      { h: "State-machine checking", p: [
        "A formal tool explores every reachable state of a finite-state machine. It can prove that illegal states are unreachable and that the machine always returns to idle."
      ] }
    ],
    example: {
      q: "A state machine has 6 states and 3 inputs. How many input combinations must a state-by-state exhaustive test cover per state?",
      a: "2^3 = 8 combinations per state, so 48 state and input pairs in total."
    },
    practice: [
      { q: "A machine has 10 states and 4 one-bit inputs. How many state-input pairs exist?", a: "160." },
      { q: "Why is formal verification stronger than random tests?", a: "A formal proof covers all reachable states, while random tests sample only some of them." }
    ]
  },
  128: {
    intro: "Mixed-signal verification checks a design that contains analog and digital blocks together. Behavioral models let the digital testbench run fast enough to cover many cases.",
    sections: [
      { h: "Behavioral models", p: [
        "An analog block is replaced by a simplified model that captures its gain, delay, and nonlinearity. Real-number modeling in SystemVerilog lets the digital simulator handle analog values."
      ] },
      { h: "Co-simulation", p: [
        "Analog and digital simulators run together and exchange values at each time step. This checks the interface, which is where most mixed-signal bugs occur."
      ] }
    ],
    example: {
      q: "A behavioral amplifier model has 20 dB gain. The input is 1 mV. What is the output?",
      a: "10 mV."
    },
    practice: [
      { q: "An amplifier model has 6 dB gain and the input is 2 mV. What is the output?", a: "About 4 mV." },
      { q: "Why check the analog-digital interface?", a: "Timing, levels, and thresholds at the boundary cause most mixed-signal failures." }
    ]
  },
  129: {
    intro: "Hardware-in-the-loop (HIL) testing connects a real device to a simulated environment. The device sees realistic inputs in real time, and the test shows how it behaves in the system.",
    sections: [
      { h: "Closed-loop test", p: [
        "A simulator produces the device's inputs and reads its outputs. The loop must run in real time, so the simulator's delay must be shorter than the device's response requirement."
      ] },
      { h: "Calibration and environment", p: [
        "Calibration data must still hold at the operating temperature and humidity. Environmental tests check that calibration and performance remain within specification."
      ] }
    ],
    example: {
      q: "A device must respond within 10 ms. The simulator adds 3 ms of latency. What time is left for the device?",
      a: "7 ms."
    },
    practice: [
      { q: "A device must respond in 5 ms and the simulator adds 6 ms. Can the loop work?", a: "No. The simulator alone exceeds the requirement." },
      { q: "Why test calibration across temperature?", a: "Calibration values shift with temperature, so a value measured at room temperature may be wrong in the field." }
    ]
  },
  130: {
    intro: "A digital twin is a model of one specific physical system, kept current with its measurements. It is used to predict, diagnose, and test changes without touching the real hardware.",
    sections: [
      { h: "Model correlation", p: [
        "Correlation compares the twin's predictions with measurements. A good twin agrees within a stated error across the operating range."
      ], eq: "error = |predicted - measured| / |measured|" },
      { h: "Validation", p: [
        "Validation tests the twin on conditions it was not built from. Good performance there shows the twin will hold up in use."
      ] }
    ],
    example: {
      q: "A twin predicts 4.2 dB of loss and the measured loss is 4.0 dB. What is the relative error?",
      a: "0.2 / 4.0 = 5%."
    },
    practice: [
      { q: "A twin predicts 10.5 V and the measured value is 10.0 V. What is the error?", a: "5%." },
      { q: "Why validate on data not used to build the twin?", a: "A model that fits its training data can still fail on new conditions, and only held-out data reveals that." }
    ]
  },
  131: {
    intro: "Fault injection introduces a known fault and checks whether the system detects and recovers from it. It shows whether safety features actually work.",
    sections: [
      { h: "Injecting faults", p: [
        "Faults include stuck bits, shifted bias, open or shorted lines, and corrupted data. Each injected fault should have an expected response."
      ] },
      { h: "Regression", p: [
        "After each design change, the fault tests are rerun. Any test that changes its result shows a regression."
      ] }
    ],
    example: {
      q: "A test suite has 200 fault cases and 194 are detected. What is the detection rate?",
      a: "97%."
    },
    practice: [
      { q: "Injected faults are 50, and 45 are detected. What is the rate?", a: "90%." },
      { q: "Why rerun faults after a change?", a: "A change can break detection or recovery that worked before, and only a rerun catches it." }
    ]
  },
  132: {
    intro: "Mission-critical systems must work for years in harsh conditions. Reliability analysis estimates failure rates, and design choices reduce them.",
    sections: [
      { h: "Failure rate and MTBF", p: [
        "A constant failure rate gives an exponential lifetime. The mean time between failures (MTBF) is the inverse of the failure rate."
      ], eq: "MTBF = 1 / lambda" },
      { h: "Series systems", p: [
        "In a series system, any failure stops the system, so the failure rates add."
      ], eq: "lambda_system = sum(lambda_i)" }
    ],
    example: {
      q: "Three parts have failure rates of 100, 200, and 300 FIT (failures per 10^9 hours). What is the system failure rate and MTBF?",
      a: "600 FIT, so MTBF = 10^9 / 600 = 1.67 million hours."
    },
    practice: [
      { q: "A system has two parts at 500 FIT each, in series. What is the MTBF?", a: "10^9 / 1000 = 1 million hours." },
      { q: "Why do series failure rates add?", a: "Any part failure fails the whole system, so the chances of failure accumulate." }
    ]
  },
  133: {
    intro: "System identification builds a model from measured inputs and outputs. Nonlinear systems need models that capture distortion, memory, and bias dependence.",
    sections: [
      { h: "Behavioral models", p: [
        "A behavioral model reproduces a device's input-output behavior without its physical details. Memory polynomials are common for power amplifiers, because they include both nonlinearity and memory."
      ] },
      { h: "Fitting", p: [
        "The model's coefficients are chosen to minimize the error between its prediction and the measurement."
      ], eq: "minimize sum( |y_meas - y_model|^2 )" }
    ],
    example: {
      q: "A fitted model has a 0.2 dB rms error on 1000 points. What is the sum of squared errors in dB^2?",
      a: "1000 x 0.04 = 40 dB^2."
    },
    practice: [
      { q: "A model has 0.5 dB rms error over 200 points. What is the sum of squared errors?", a: "50 dB^2." },
      { q: "Why must a behavioral model include memory?", a: "A device's response at one time depends on its earlier inputs, and a memoryless model misses that dependence." }
    ]
  },
  134: {
    intro: "Physics-informed machine learning adds the governing equations to a learning model. The model learns from data while staying consistent with the physics.",
    sections: [
      { h: "Physics-informed loss", p: [
        "The training loss includes a term that penalizes violations of the governing equations, alongside the data error. The model is then pushed toward physically consistent solutions."
      ], eq: "loss = data error + lambda x physics residual" },
      { h: "Uncertainty", p: [
        "A model that reports uncertainty tells a designer where its predictions are less reliable. Gaussian processes give this directly."
      ] }
    ],
    example: {
      q: "The data error is 0.04 and the physics residual is 0.01 with weight 2. What is the total loss?",
      a: "0.04 + 2 x 0.01 = 0.06."
    },
    practice: [
      { q: "Data error is 0.1 and the residual is 0.05 with weight 1. What is the loss?", a: "0.15." },
      { q: "Why does a physics term help when data is scarce?", a: "The equations constrain the model in regions with no data, so its predictions stay physically reasonable there." }
    ]
  },
  135: {
    intro: "Multidisciplinary optimization balances many goals at once: gain, noise, power, size, and cost. Robust optimization keeps the design within limits across variation and measurement error.",
    sections: [
      { h: "Multi-objective trade-offs", p: [
        "A Pareto front is the set of designs where no goal can improve without another getting worse. A designer chooses a point on the front based on priorities."
      ] },
      { h: "Bayesian optimization", p: [
        "Bayesian optimization builds a probability model of the objective from a few evaluations. It chooses the next evaluation where improvement is most likely, which reduces the number of expensive simulations."
      ] }
    ],
    example: {
      q: "Design A has 20 dB gain and 30 mW power. Design B has 18 dB gain and 20 mW power. Is A dominated by B?",
      a: "No. A has more gain and B has less power, so neither dominates the other."
    },
    practice: [
      { q: "Design C has 22 dB gain and 25 mW. Does it dominate A (20 dB, 30 mW)?", a: "Yes. C has more gain and less power, so it is at least as good in both and better in one." },
      { q: "Why record every input for a reproducible optimization?", a: "The result depends on the starting point, random seeds, and evaluation order, so others need those inputs to repeat it." }
    ]
  }
});

