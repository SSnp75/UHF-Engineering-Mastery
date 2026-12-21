// Descriptions and reading materials for chapters 106-115.
// Each chapter: desc (summary), reading (sources), items (one description per subtopic,
// in the same order as ROADMAP.chapters[].items). Reading entries with no u link to a Google Books search.
(window.TOPIC_DETAILS = window.TOPIC_DETAILS || {});
Object.assign(window.TOPIC_DETAILS, {
  106: {
    desc: "The OFDM physical layer of Wi-Fi, with the coding, synchronization, and RF quality metrics that decide whether a transmitter meets the standard.",
    reading: [
      { t: "IEEE 802.11 standard, IEEE Standards Association", u: "https://standards.ieee.org" },
      { t: "Heiskala and Terry, OFDM Wireless LANs" }
    ],
    items: [
      "Building the transmitter and receiver for OFDM symbols with pilots and guard intervals.",
      "Finding symbol timing and carrier frequency offset from preambles.",
      "Forward error correction, bit interleaving, and mapping of bits to constellation points.",
      "The average distance of the constellation from its ideal points, the main transmitter quality metric.",
      "The fraction of packets that fail to decode, which sets link throughput.",
      "Power leaking into neighboring channels, which the standard limits by mask."
    ]
  },
  107: {
    desc: "The Bluetooth radio, which uses frequency hopping and short packets, and how it shares the 2.4 GHz band with other radios.",
    reading: [
      { t: "Bluetooth Core Specification", u: "https://www.bluetooth.com" },
      { t: "Bluetooth technology overview, Bluetooth SIG", u: "https://www.bluetooth.com" }
    ],
    items: [
      "The GFSK modulation and transmit and receive requirements of the Bluetooth radio.",
      "The header, payload, and access code layout of Bluetooth packets.",
      "Hopping across the band in a pseudorandom sequence to avoid interference.",
      "How Bluetooth shares the band with Wi-Fi and other devices using adaptive hopping."
    ]
  },
  108: {
    desc: "The low-rate radio and MAC standard behind Zigbee, Thread, and other low-power mesh networks.",
    reading: [
      { t: "IEEE 802.15.4 standard, IEEE Standards Association", u: "https://standards.ieee.org" },
      { t: "Gutierrez et al., IEEE 802.15.4: A Developing Standard for Low-Power Low-Cost Wireless Personal Area Networks" }
    ],
    items: [
      "Transmit power, modulation, and receiver sensitivity limits set by the physical layer.",
      "Channel access rules such as CSMA-CA and time slots that avoid collisions.",
      "How devices form and maintain low-rate networks, including beacons and association."
    ]
  },
  109: {
    desc: "The LoRa chirp radio used for long-range, low-data-rate sensors, and the regional channel plans that LoRaWAN uses.",
    reading: [
      { t: "LoRa Alliance specifications", u: "https://lora-alliance.org" },
      { t: "Semtech LoRa modulation documentation", u: "https://www.semtech.com" }
    ],
    items: [
      "Spreading data over a frequency sweep, which gives long range at low SNR.",
      "Detecting the chirp and recovering symbols, including timing and frequency correction.",
      "Channel frequencies, duty cycles, and power limits that differ by region."
    ]
  },
  110: {
    desc: "Cellular radio below 3 GHz, covering duplexing, carrier aggregation, and the transmitter and receiver metrics that cellular testing enforces.",
    reading: [
      { t: "3GPP specifications", u: "https://www.3gpp.org" },
      { t: "Dahlman, Parkvall, and Sköld, 5G NR: The Next Generation Wireless Access Technology" }
    ],
    items: [
      "Separating uplink and downlink by frequency division or time division.",
      "Combining several component carriers to increase bandwidth.",
      "How a receiver handles strong nearby signals from its own or other bands.",
      "Measuring how accurately a transmitter places constellation points.",
      "Measuring how much power leaks into neighboring channels."
    ]
  },
  111: {
    desc: "Low-power radio design for UHF sensor networks, where sensitivity and energy per bit decide battery life.",
    reading: [
      { t: "Razavi, RF Microelectronics" },
      { t: "Rabaey, Low-Power Design Essentials" }
    ],
    items: [
      "The weakest signal the receiver can decode, which sets range for a given transmit power.",
      "Reducing the energy used per bit by tuning transmit power, data rate, and receiver idle current.",
      "Sleeping most of the time and waking only to transmit or listen."
    ]
  },
  112: {
    desc: "Scheduling, interference control, and link adaptation across the MAC and PHY, and the hardware that speeds up baseband processing.",
    reading: [
      { t: "Goldsmith, Wireless Communications" },
      { t: "Rappaport, Wireless Communications: Principles and Practice" }
    ],
    items: [
      "Deciding which user transmits on which resource at each time.",
      "Reducing interference between cells or devices by coordinating their transmissions.",
      "Choosing modulation and coding rate to match the current channel quality.",
      "Dedicated circuits or processors for FFTs, decoding, and filtering in the baseband."
    ]
  },
  113: {
    desc: "How the atmosphere bends and scatters UHF signals over long distances, including ducting that can cause interference far beyond the horizon.",
    reading: [
      { t: "ITU-R recommendations", u: "https://www.itu.int" },
      { t: "Stutzman and Thiele, Antenna Theory and Design" }
    ],
    items: [
      "How the refractive index of air varies with height, which bends radio paths.",
      "A layer of strongly bent refraction that traps signals and carries them far beyond the horizon.",
      "Weak scattering from turbulence in the troposphere that gives long-range links.",
      "How the curved Earth blocks the line of sight and sets the radio horizon."
    ]
  },
  114: {
    desc: "Predicting diffraction over hills and buildings with edge and terrain models, using digital elevation and geographic data.",
    reading: [
      { t: "ITU-R P.526, propagation by diffraction", u: "https://www.itu.int" },
      { t: "Parsons, The Mobile Radio Propagation Channel" }
    ],
    items: [
      "Loss over a single sharp edge, the basic building block of diffraction models.",
      "Loss over a sequence of edges, using the Deygout or similar methods.",
      "Terrain height data that describes the ground profile along a path.",
      "Storing and querying map layers such as buildings, roads, and land use.",
      "Gridded elevation models used as input to terrain propagation calculations."
    ]
  },
  115: {
    desc: "Propagation inside buildings, through walls and floors, and through trees, with the material models that predict the loss.",
    reading: [
      { t: "Rappaport, Wireless Communications: Principles and Practice" },
      { t: "ITU-R P.1238, propagation data inside buildings", u: "https://www.itu.int" }
    ],
    items: [
      "Loss through exterior walls and into a building from outside.",
      "Attenuation by specific wall, glass, and partition materials.",
      "Loss through concrete floors between storeys.",
      "Attenuation from foliage on the path, which varies with season and water content."
    ]
  }
});
