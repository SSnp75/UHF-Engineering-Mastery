// Descriptions and reading materials for chapters 96-105.
// Each chapter: desc (summary), reading (sources), items (one description per subtopic,
// in the same order as ROADMAP.chapters[].items). Reading entries with no u link to a Google Books search.
(window.TOPIC_DETAILS = window.TOPIC_DETAILS || {});
Object.assign(window.TOPIC_DETAILS, {
  96: {
    desc: "Layout choices that add parasitic resistance, capacitance, and inductance to RFIC circuits, and the on-chip passives and extraction methods that model them.",
    reading: [
      { t: "Lee, The Design of CMOS Radio-Frequency Integrated Circuits" },
      { t: "Razavi, RF Microelectronics" }
    ],
    items: [
      "How device geometry, spacing, and wiring change the parasitics of the same schematic.",
      "Designing transformers on chip for matching, coupling, and balun functions.",
      "Modeling spiral inductors, including their series resistance, substrate loss, and self-resonance.",
      "Extracting a netlist of parasitics from the layout using electromagnetic solvers."
    ]
  },
  97: {
    desc: "The foundry process kit that defines devices, rules, and models, and the sign-off checks that confirm a layout will work as simulated.",
    reading: [
      { t: "Lee, The Design of CMOS Radio-Frequency Integrated Circuits" },
      { t: "Razavi, RF Microelectronics" }
    ],
    items: [
      "The layout rules a foundry requires for spacing, widths, and density.",
      "The device models and passive models supplied in the process kit.",
      "Checking the extracted layout against the schematic and the rules before tape-out."
    ]
  },
  98: {
    desc: "Designing RFICs to work across process, voltage, and temperature variation and to reach a target yield.",
    reading: [
      { t: "Lee, The Design of CMOS Radio-Frequency Integrated Circuits" },
      { t: "Razavi, RF Microelectronics" }
    ],
    items: [
      "How process, supply, and temperature shifts change the performance of a circuit.",
      "Randomly sampling device variation to estimate yield and spread of performance.",
      "Adjusting sizes and bias to meet targets with the highest yield across variation."
    ]
  },
  99: {
    desc: "Long-term wear-out of metal and transistors under current, heat, and bias, and the lifetime models used to set design limits.",
    reading: [
      { t: "JEDEC standards", u: "https://www.jedec.org" },
      { t: "Tehranipoor and Koushanfar, Hardware Security" }
    ],
    items: [
      "Metal wires that move atoms under high current density and eventually open or short.",
      "Transistor degradation from charge carriers that become trapped in the gate oxide.",
      "Threshold shift in transistors under sustained gate bias and high temperature.",
      "Gate-oxide breakdown that develops over time under electric field stress.",
      "Estimating time to failure from accelerated tests and physical models."
    ]
  },
  100: {
    desc: "Noise that travels through the silicon substrate and the power network, and the layout and isolation methods that limit it.",
    reading: [
      { t: "Lee, The Design of CMOS Radio-Frequency Integrated Circuits" },
      { t: "Razavi, RF Microelectronics" }
    ],
    items: [
      "Noise from digital blocks that couples through the substrate into sensitive RF circuits.",
      "Keeping supply and ground references clean so that noise does not modulate RF stages.",
      "Modeling the on-chip power and ground network to find noise paths and resonances.",
      "Guard rings, deep wells, and trenches that block substrate noise."
    ]
  },
  101: {
    desc: "The MIPI RFFE bus that configures RF front-end parts, such as power amplifiers, switches, and tuners, over a two-wire serial interface.",
    reading: [
      { t: "MIPI Alliance specifications", u: "https://www.mipi.org" },
      { t: "Razavi, RF Microelectronics" }
    ],
    items: [
      "The two-wire serial bus, its master and slave devices, and how they share it.",
      "How each slave register is addressed and how the bus selects it.",
      "How a master writes to or reads from a slave register, including timing.",
      "Signals that start an RF event, such as a band change, synchronized to a trigger.",
      "Switching several front-end parts to a new state at the same time.",
      "Setting the bias, gain, and mode of a power amplifier.",
      "Setting the gain and bypass mode of a low-noise amplifier.",
      "Selecting antenna paths through a switch under bus control.",
      "Changing the matching network of an antenna tuner to follow the antenna.",
      "How long each transaction takes, which sets how fast the front end can change state.",
      "Checking that the bus and devices respond correctly under protocol tests.",
      "Writing the drivers and firmware that run the front end in a real device."
    ]
  },
  102: {
    desc: "The JESD204 serial interface that links high-speed converters to FPGAs, with framing, lane alignment, and deterministic latency.",
    reading: [
      { t: "JEDEC standards", u: "https://www.jedec.org" },
      { t: "Xilinx and AMD JESD204 application notes", u: "https://www.amd.com" }
    ],
    items: [
      "The layered structure of the JESD204 protocol, including its physical, link, and transport layers.",
      "Connecting an ADC output to an FPGA over high-speed lanes.",
      "Sending DAC data from an FPGA to the converter over the same kind of link.",
      "The transport layer that maps samples into link frames.",
      "How samples are grouped and packed into frames and multiframes.",
      "Aligning the lanes so that data from all lanes is read in the same order.",
      "The serial line rate and encoding that carry the data.",
      "The reference signal that aligns frame boundaries across converters.",
      "Keeping latency fixed and known from one power-up to the next.",
      "Synchronizing several converters so their samples share a time reference.",
      "The subclass modes that define how SYSREF and clocks are used.",
      "The startup sequence that brings the link to a stable state.",
      "Detecting and reporting errors in the link, such as lane or code errors.",
      "Implementing the receiver and transmitter logic inside the FPGA.",
      "Keeping the high-speed lanes clean enough to meet the bit-error rate target.",
      "Finding and fixing problems in the converter interface using status registers and test patterns."
    ]
  },
  103: {
    desc: "How an RF transceiver exposes its settings through a register map, and how software reads and writes them safely.",
    reading: [
      { t: "Patterson and Hennessy, Computer Organization and Design" },
      { t: "MIPI Alliance specifications", u: "https://www.mipi.org" }
    ],
    items: [
      "Organizing the registers into a documented map with addresses and fields.",
      "Separating the fast data path from the slower configuration path.",
      "Changing settings in the right order so that the device stays in a valid state.",
      "Reading registers back to confirm that a write took effect.",
      "Restricting which software may change sensitive settings."
    ]
  },
  104: {
    desc: "Finite-state machines that run calibration, from startup through steady operation, with error recovery and stored results.",
    reading: [
      { t: "Razavi, RF Microelectronics" },
      { t: "Patterson and Hennessy, Computer Organization and Design" }
    ],
    items: [
      "Ordering the calibration steps so each one depends only on the results of earlier steps.",
      "The states a calibration moves through and the conditions that trigger each change.",
      "Recovering when a step times out or returns an error.",
      "Saving calibration results so they can be reloaded without repeating them.",
      "Rerunning a calibration when temperature has drifted past a set limit."
    ]
  },
  105: {
    desc: "Dividing RF SoC functions between hardware and software, and building the drivers, firmware, and real-time control that tie them together.",
    reading: [
      { t: "Patterson and Hennessy, Computer Organization and Design" },
      { t: "Razavi, RF Microelectronics" }
    ],
    items: [
      "Deciding which functions run in dedicated hardware and which run in software.",
      "Layering the software that talks to the RF hardware, from low-level register access up to the application.",
      "Bringing up a new board with the first boot, peripheral, and RF checks.",
      "Moving data between memory and the RF interface without stalling the processor.",
      "Meeting timing deadlines for loops that adjust the RF hardware in real time."
    ]
  }
});
