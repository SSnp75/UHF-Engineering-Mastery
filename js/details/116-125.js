// Descriptions and reading materials for chapters 116-125.
// Each chapter: desc (summary), reading (sources), items (one description per subtopic,
// in the same order as ROADMAP.chapters[].items). Reading entries with no u link to a Google Books search.
(window.TOPIC_DETAILS = window.TOPIC_DETAILS || {});
Object.assign(window.TOPIC_DETAILS, {
  116: {
    desc: "Standard propagation models that regulators and network planners use, and how to check a model against measured data.",
    reading: [
      { t: "ITU-R P.1546, point-to-area terrestrial propagation prediction", u: "https://www.itu.int/rec/R-REC-P.1546" },
      { t: "Rappaport, Wireless Communications: Principles and Practice" }
    ],
    items: [
      "The ITU-R P.1546 method for predicting field strength over land across a range of frequencies.",
      "Comparing a model's predictions with measurements, using error statistics and scatter plots."
    ]
  },
  117: {
    desc: "Turning path-loss predictions into coverage and availability statements, which account for randomness and uncertainty in the environment.",
    reading: [
      { t: "Rappaport, Wireless Communications: Principles and Practice" },
      { t: "Goldsmith, Wireless Communications" }
    ],
    items: [
      "The chance that a location receives a signal above a threshold.",
      "How the signal varies from place to place because of shadowing and clutter.",
      "How much the predicted path loss may be off, and how that changes coverage.",
      "The fraction of time a link meets its requirement."
    ]
  },
  118: {
    desc: "The physical limits on how wide an antenna's bandwidth can be for a given size, and the matching limits that follow.",
    reading: [
      { t: "Harrington, Time-Harmonic Electromagnetic Fields" },
      { t: "Balanis, Antenna Theory: Analysis and Design" }
    ],
    items: [
      "The bound that relates the size of an antenna to the best Q it can achieve.",
      "The bound on the bandwidth a matching network can achieve between the antenna and the feed."
    ]
  },
  119: {
    desc: "Using the natural current modes of a conducting body to design antennas that use the whole platform as the radiator.",
    reading: [
      { t: "Harrington, Time-Harmonic Electromagnetic Fields" },
      { t: "Balanis, Antenna Theory: Analysis and Design" }
    ],
    items: [
      "The natural current patterns a conducting structure supports, which set its radiation.",
      "The current distribution of each mode across the structure, used to place feeds."
    ]
  },
  120: {
    desc: "How antennas in an array couple to each other, and how coupling is captured in the matrix, the element patterns, and the calibration.",
    reading: [
      { t: "Balanis, Antenna Theory: Analysis and Design" },
      { t: "Stutzman and Thiele, Antenna Theory and Design" }
    ],
    items: [
      "The matrix that gives the coupling between every pair of elements in an array.",
      "The pattern of each element when the other elements are present.",
      "Measuring and correcting coupling so beamforming matches the design."
    ]
  },
  121: {
    desc: "How an array element's impedance and pattern change with beam direction, and the scan effects that limit array performance.",
    reading: [
      { t: "Hansen, Phased Array Antennas" },
      { t: "Balanis, Antenna Theory: Analysis and Design" }
    ],
    items: [
      "The reflection each element sees when the whole array is active, which depends on steering.",
      "The impedance an element presents when the array scans, which depends on beam angle.",
      "The shift of the beam with frequency, which appears in wideband arrays.",
      "A sharp loss of gain at certain scan angles where an element's match fails."
    ]
  },
  122: {
    desc: "How a user's hand, head, and body, and the device's own enclosure, change antenna impedance, pattern, and efficiency.",
    reading: [
      { t: "Hall and Hao, Antennas and Propagation for Body-Centric Wireless Communications" },
      { t: "Balanis, Antenna Theory: Analysis and Design" }
    ],
    items: [
      "The effect of a body touching or near the antenna on its impedance and pattern.",
      "The detuning caused by a user's hand or head approaching the device.",
      "The loss of radiated power when the body absorbs part of the field.",
      "How the device housing and components alter the antenna's behavior."
    ]
  },
  123: {
    desc: "Antennas that change their match, band, or pattern under control, and the simulations that predict the behavior of the complete system.",
    reading: [
      { t: "Balanis, Antenna Theory: Analysis and Design" },
      { t: "Pozar, Microwave Engineering" }
    ],
    items: [
      "Adjusting the matching network to keep the antenna matched as conditions change.",
      "Designing one antenna to cover several bands with a common structure.",
      "Simulating the antenna together with the device, cables, and housing."
    ]
  },
  124: {
    desc: "Specific absorption rate, the measure of how much RF energy the body absorbs, and how it is predicted and limited.",
    reading: [
      { t: "FCC RF exposure guidance", u: "https://www.fcc.gov" },
      { t: "IEEE C95.1, IEEE Standard for Safety Levels with Respect to Human Exposure to Radio Frequency Electromagnetic Fields", u: "https://standards.ieee.org" }
    ],
    items: [
      "The rate of energy absorbed per unit mass of tissue, which is the basis for SAR limits.",
      "How tissue absorbs energy depending on its water and salt content and the frequency.",
      "The electrical properties of tissues that set how deeply the field penetrates.",
      "Simulating SAR in a human model using numerical methods."
    ]
  },
  125: {
    desc: "Measuring and computing RF exposure in the near field, whole body, and localized regions, and showing compliance with exposure limits.",
    reading: [
      { t: "FCC RF exposure guidance", u: "https://www.fcc.gov" },
      { t: "IEEE C95.1, IEEE Standard for Safety Levels with Respect to Human Exposure to Radio Frequency Electromagnetic Fields", u: "https://standards.ieee.org" }
    ],
    items: [
      "Exposure in the reactive and radiating near field close to an antenna.",
      "Averaged absorption over the entire body.",
      "Absorption concentrated in a small part of the body, such as the head or hand.",
      "The incident power per unit area, used as a limit at higher frequencies.",
      "The uncertainty of exposure measurements and how it adds to the margin.",
      "Showing that a device meets the exposure limits for its use."
    ]
  }
});
