// Descriptions and reading materials for chapters 126-135.
// Each chapter: desc (summary), reading (sources), items (one description per subtopic,
// in the same order as ROADMAP.chapters[].items). Reading entries with no u link to a Google Books search.
(window.TOPIC_DETAILS = window.TOPIC_DETAILS || {});
Object.assign(window.TOPIC_DETAILS, {
  126: {
    desc: "Electromagnetic models of the human body, used to predict exposure and to check that medical devices do not interfere with, or get disturbed by, RF.",
    reading: [
      { t: "IEEE C95.1, IEEE Standard for Safety Levels with Respect to Human Exposure to Radio Frequency Electromagnetic Fields", u: "https://standards.ieee.org" },
      { t: "Hall and Hao, Antennas and Propagation for Body-Centric Wireless Communications" }
    ],
    items: [
      "Anatomically detailed models of tissue used in full-wave simulations.",
      "Testing that a medical device operates without interference and does not disturb other devices."
    ]
  },
  127: {
    desc: "Proving that digital RF control logic behaves correctly for all states, using assertions and formal state-machine analysis rather than only test vectors.",
    reading: [
      { t: "IEEE 1800 SystemVerilog standard", u: "https://standards.ieee.org" },
      { t: "Spear and Tumbush, SystemVerilog for Verification" }
    ],
    items: [
      "Properties written in the design that must hold at every clock cycle, checked during simulation or formally.",
      "Exhaustive proof that a finite-state machine reaches only legal states and eventually completes."
    ]
  },
  128: {
    desc: "Testing mixed analog and digital RF systems with reusable testbenches, behavioral models, and co-simulation.",
    reading: [
      { t: "Accellera UVM standard", u: "https://www.accellera.org" },
      { t: "Spear and Tumbush, SystemVerilog for Verification" }
    ],
    items: [
      "A reusable testbench architecture for constrained-random verification of digital blocks.",
      "Simplified models of analog blocks that run fast enough for system-level tests.",
      "Describing analog behavior in the Verilog-AMS hardware description language.",
      "Using real-valued variables in SystemVerilog to model analog signals.",
      "Running analog and digital simulators together so that the interface is verified."
    ]
  },
  129: {
    desc: "Testing a real RF board or chip against a simulated system in a closed loop, including calibration and environmental checks.",
    reading: [
      { t: "Pozar, Microwave Engineering" },
      { t: "Hardware-in-the-loop test resources, National Instruments", u: "https://www.ni.com" }
    ],
    items: [
      "Connecting the device to a simulated environment that produces realistic inputs in real time.",
      "Checking that calibration data stays valid under the conditions it was measured in.",
      "Testing performance across temperature, humidity, and vibration."
    ]
  },
  130: {
    desc: "A digital twin is a model that mirrors a specific physical RF system and is checked against its measurements.",
    reading: [
      { t: "Grieves and Vickers, Digital Twin: Mitigating Unpredictable, Undesirable Emergent Behavior in Complex Systems" },
      { t: "NIST digital twin resources", u: "https://www.nist.gov" }
    ],
    items: [
      "Comparing the twin's behavior with the physical system to confirm that the model is accurate.",
      "Testing whether the twin remains accurate for conditions beyond those used to build it.",
      "Measuring how closely simulation and measurement agree, using defined error metrics."
    ]
  },
  131: {
    desc: "Injecting faults into an RF system on purpose to test its detection and recovery, and predicting which faults matter most.",
    reading: [
      { t: "Ebeling, An Introduction to Reliability and Maintainability Engineering" },
      { t: "Spear and Tumbush, SystemVerilog for Verification" }
    ],
    items: [
      "Deliberately causing a fault, such as a stuck bit, a drifted bias, or a broken link, to see the system's response.",
      "Estimating in advance which faults are most likely to cause failure.",
      "Rerunning a set of tests after each change to catch regressions."
    ]
  },
  132: {
    desc: "Designing UHF systems for mission-critical use, with reliability targets, environmental qualification, and failure-rate analysis.",
    reading: [
      { t: "Ebeling, An Introduction to Reliability and Maintainability Engineering" },
      { t: "JEDEC standards", u: "https://www.jedec.org" }
    ],
    items: [
      "Choosing design parameters to meet a reliability target at minimum cost.",
      "Testing that the system survives temperature, vibration, humidity, and other stresses.",
      "Predicting the failure rate of each part and of the whole system."
    ]
  },
  133: {
    desc: "Building models of a real RF device or system from measured inputs and outputs, including nonlinear behavior.",
    reading: [
      { t: "Ljung, System Identification: Theory for the User" },
      { t: "Schoukens and Ljung, Nonlinear System Identification: A User-Oriented Road Map" }
    ],
    items: [
      "Estimating the model of a nonlinear system from its inputs and outputs.",
      "Building a compact model that reproduces the behavior of a device for simulation."
    ]
  },
  134: {
    desc: "Machine learning models that respect the physics of electromagnetic systems, and that report how certain their predictions are.",
    reading: [
      { t: "Raissi, Perdikaris, and Karniadakis, Physics-Informed Neural Networks (J. Computational Physics, 2019)", u: "https://www.sciencedirect.com/journal/journal-of-computational-physics" },
      { t: "Rasmussen and Williams, Gaussian Processes for Machine Learning", u: "https://gaussianprocess.org/gpml/" }
    ],
    items: [
      "Neural networks trained with the governing equations included in the loss function.",
      "Fast learned models that approximate a slow electromagnetic solver over a design space.",
      "Estimating how much the model's predictions can vary given uncertain inputs."
    ]
  },
  135: {
    desc: "Optimizing an RF design against several competing goals at once, under uncertainty, while keeping every result reproducible.",
    reading: [
      { t: "Snoek, Larochelle, and Adams, Practical Bayesian Optimization of Machine Learning Algorithms (NeurIPS, 2012)" },
      { t: "Deb, Multi-Objective Optimization using Evolutionary Algorithms" }
    ],
    items: [
      "Choosing each next design to simulate based on a probabilistic model of the objective.",
      "Finding the trade-off set of designs that balance several goals such as gain, power, and size.",
      "Optimizing designs that remain acceptable under manufacturing and environmental variation.",
      "Mapping how performance changes across a wide range of design choices.",
      "Searching the design space with automated tools rather than by hand.",
      "Comparing simulated and measured results to confirm that the optimized design works.",
      "Recording code, data, and settings so that results can be reproduced by others."
    ]
  }
});
