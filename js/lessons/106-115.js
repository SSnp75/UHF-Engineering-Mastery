// Full lessons for chapters 106-115 (Wi-Fi PHY, Bluetooth, IEEE 802.15.4, LoRa, LTE/5G sub-3 GHz, UHF IoT, MAC optimization, tropospheric propagation, diffraction and terrain, indoor propagation).
// Each lesson: intro, sections, example (question and worked answer), practice (question and answer).
(window.TOPIC_LESSONS = window.TOPIC_LESSONS || {});
Object.assign(window.TOPIC_LESSONS, {
  106: {
    intro: "Wi-Fi uses OFDM, which packs many subcarriers into a channel. Its quality metrics, EVM and spectral mask, decide whether a transmitter is compliant.",
    sections: [
      { h: "OFDM symbol", p: [
        "Each OFDM symbol carries data on many subcarriers, with a guard interval that absorbs multipath. The subcarrier spacing is the inverse of the useful symbol duration."
      ], eq: "subcarrier spacing = 1 / T_useful" },
      { h: "Quality metrics", p: [
        "EVM measures how far each constellation point is from its ideal position. Higher-order modulation needs lower EVM, because its points are closer together."
      ] }
    ],
    example: {
      q: "A symbol's useful duration is 3.2 us. What is the subcarrier spacing?",
      a: "1 / 3.2 us = 312.5 kHz."
    },
    practice: [
      { q: "What is the subcarrier spacing for a 12.8 us useful symbol?", a: "78.1 kHz." },
      { q: "Why does 256-QAM need lower EVM than QPSK?", a: "Its constellation points are closer together, so a smaller error moves a point into the wrong decision region." }
    ]
  },
  107: {
    intro: "Bluetooth hops across 79 channels to avoid interference. It shares the 2.4 GHz band with Wi-Fi, so it uses adaptive hopping to skip busy channels.",
    sections: [
      { h: "Frequency hopping", p: [
        "Bluetooth Classic hops at 1600 hops per second over 1 MHz channels. Each hop lasts 625 us."
      ], eq: "hop duration = 1 / 1600 s = 625 us" },
      { h: "Coexistence", p: [
        "Adaptive frequency hopping marks busy channels and avoids them. This reduces collisions with Wi-Fi and other devices."
      ] }
    ],
    example: {
      q: "How many hops occur in 1 second?",
      a: "1600 hops, at 625 us each."
    },
    practice: [
      { q: "A device hops over 79 channels. What is the fraction of the band it uses at any moment?", a: "1/79, or about 1.3%." },
      { q: "Why does adaptive hopping help with Wi-Fi?", a: "It avoids the Wi-Fi channels in use, so fewer packets collide." }
    ]
  },
  108: {
    intro: "IEEE 802.15.4 defines the physical and MAC layers for low-rate networks, such as those used by sensors and mesh systems. It favors low power over high data rate.",
    sections: [
      { h: "Data rate and range", p: [
        "A 2.4 GHz 802.15.4 link runs at 250 kb/s using O-QPSK modulation. Lower bit rates give better sensitivity at the same power."
      ] },
      { h: "Medium access", p: [
        "Devices use carrier-sense multiple access with collision avoidance (CSMA-CA) to share the channel. A device waits a random time before it transmits, and it backs off after a busy channel."
      ] }
    ],
    example: {
      q: "A 20-byte payload is sent at 250 kb/s. What is the air time without overhead?",
      a: "160 bits / 250,000 b/s = 0.64 ms."
    },
    practice: [
      { q: "A 100-byte payload is sent at 250 kb/s. What is the air time?", a: "3.2 ms, without overhead." },
      { q: "Why does CSMA-CA use random backoff?", a: "Random waiting makes it less likely that two devices transmit at the same moment after the channel clears." }
    ]
  },
  109: {
    intro: "LoRa is a chirp spread-spectrum modulation. It sweeps the frequency across the band, which lets a receiver detect signals below the noise floor.",
    sections: [
      { h: "Chirp and spreading factor", p: [
        "The spreading factor (SF) sets how many chips make a symbol. Each step in SF doubles the symbol time and adds about 2.5 dB of sensitivity."
      ], eq: "symbol time = 2^SF / BW" },
      { h: "Regional plans", p: [
        "LoRaWAN defines channel frequencies, duty cycles, and power limits for each region. A device must follow its region's plan."
      ] }
    ],
    example: {
      q: "A LoRa link uses SF = 7 and bandwidth 125 kHz. What is the symbol time?",
      a: "2^7 / 125,000 = 1.024 ms."
    },
    practice: [
      { q: "The same link uses SF = 12. What is the symbol time?", a: "2^12 / 125,000 = 32.8 ms." },
      { q: "What does a higher spreading factor trade?", a: "More range and sensitivity, at the cost of data rate and air time." }
    ]
  },
  110: {
    intro: "Cellular radio below 3 GHz uses duplexing to separate uplink and downlink, carrier aggregation to combine bands, and receivers that tolerate strong nearby signals.",
    sections: [
      { h: "Duplexing", p: [
        "Frequency-division duplexing uses paired bands for uplink and downlink. Time-division duplexing uses one band and alternates direction in time."
      ] },
      { h: "Carrier aggregation", p: [
        "Carrier aggregation combines several component carriers to raise the data rate. Each carrier is transmitted and received in its own chain or as a wider signal."
      ], eq: "total bandwidth = sum of component carrier bandwidths" }
    ],
    example: {
      q: "A device aggregates carriers of 20 MHz, 20 MHz, and 10 MHz. What is the total bandwidth?",
      a: "50 MHz."
    },
    practice: [
      { q: "A device aggregates 15 MHz and 5 MHz carriers. What is the total?", a: "20 MHz." },
      { q: "What does EVM measure in an LTE transmitter?", a: "How far the transmitted constellation points are from their ideal positions, as a percentage of the signal." }
    ]
  },
  111: {
    intro: "A sensor radio in the UHF band may run for years on a small battery. Its energy per bit and its sleep time set its lifetime.",
    sections: [
      { h: "Energy per bit", p: [
        "Energy per bit is the energy used to send one bit, including the transmitter, the receiver, and the overhead. Lower energy per bit extends battery life."
      ], eq: "E_bit = (P_active x t_active) / bits sent" },
      { h: "Duty cycling", p: [
        "A sensor that sleeps most of the time and wakes briefly uses much less average power. Its average current is the duty cycle times the active current, plus the sleep current."
      ], eq: "I_avg = D I_active + (1 - D) I_sleep" }
    ],
    example: {
      q: "A radio draws 20 mA when active and 2 uA when asleep, with a 1% duty cycle. What is the average current?",
      a: "0.01 x 20 mA + 0.99 x 2 uA = 0.2 mA + 0.002 mA = 0.202 mA."
    },
    practice: [
      { q: "A radio draws 15 mA active and 1 uA asleep, with a 0.5% duty cycle. What is the average?", a: "0.075 mA + 0.001 mA = 0.076 mA." },
      { q: "What sets the sleep current?", a: "Leakage in the chip and any always-on circuits, such as a timer or wake-up receiver." }
    ]
  },
  112: {
    intro: "Link performance depends on decisions made across the MAC and PHY layers. Scheduling, interference control, and rate selection work together to raise throughput.",
    sections: [
      { h: "Link adaptation", p: [
        "A link picks the modulation and coding rate that match its current signal quality. Higher-order modulation raises throughput when the SNR is high."
      ] },
      { h: "Scheduling", p: [
        "A scheduler assigns time and frequency resources to each user. Fair and efficient scheduling depends on each user's channel quality."
      ] }
    ],
    example: {
      q: "A link carries 4 bits per symbol at 20 Msymbols/s with a coding rate of 3/4. What is the information rate?",
      a: "4 x 20e6 x 3/4 = 60 Mb/s."
    },
    practice: [
      { q: "A link uses 2 bits per symbol, 10 Msymbols/s, and coding rate 1/2. What is its information rate?", a: "10 Mb/s." },
      { q: "Why does a scheduler use channel quality?", a: "Users with better channels can carry more data per resource, so the total throughput rises." }
    ]
  },
  113: {
    intro: "Tropospheric effects can carry UHF signals far beyond the horizon, or cause interference across long distances. They depend on the refractive index of the air, which changes with height.",
    sections: [
      { h: "Refractivity", p: [
        "Air refractivity N falls with height. A rapid fall can bend a radio wave back toward the ground, which extends the radio horizon. Ducting happens when the bending is strong enough to trap the wave in a layer."
      ], eq: "N = (n - 1) x 10^6" },
      { h: "Radio horizon", p: [
        "The radio horizon is longer than the geometric horizon, because standard refraction bends the wave slightly toward the Earth."
      ], eq: "d (km) ~ 4.12 (sqrt(h_t) + sqrt(h_r))  (h in m)" }
    ],
    example: {
      q: "A transmitter at 25 m and a receiver at 4 m. What is the radio horizon distance with standard refraction?",
      a: "d = 4.12 x (5 + 2) = 28.8 km."
    },
    practice: [
      { q: "A transmitter at 100 m and a receiver at 1.5 m. What is the distance?", a: "4.12 x (10 + 1.22) = 46.2 km." },
      { q: "What is ducting?", a: "A layer of air with a strong refractivity gradient that traps radio waves and carries them far beyond the horizon." }
    ]
  },
  114: {
    intro: "Diffraction lets a signal reach behind an obstacle. Terrain and building edges create extra loss, and the loss depends on how far the path clears each edge.",
    sections: [
      { h: "Knife-edge diffraction", p: [
        "A single sharp edge diffracts the signal. The Fresnel-Kirchhoff parameter v measures how far the path clears the edge, relative to the first Fresnel zone."
      ], eq: "v = h sqrt( 2 (d1 + d2) / (lambda d1 d2) )" },
      { h: "Terrain databases", p: [
        "Digital elevation models give the ground profile along a path. Each profile point feeds the diffraction calculation."
      ] }
    ],
    example: {
      q: "An edge is 10 m above a path with d1 = d2 = 1 km at 900 MHz. What is v?",
      a: "lambda = 0.333 m. v = 10 x sqrt(2 x 2000 / (0.333 x 1000 x 1000)) = 10 x sqrt(0.012) = 1.1."
    },
    practice: [
      { q: "An edge is 0 m above the line of sight. What is v?", a: "0. An edge exactly on the line of sight adds about 6 dB of loss." },
      { q: "Why do multiple edges need separate calculations?", a: "Each edge diffracts the wave again, and the losses add in the model rather than acting as one edge." }
    ]
  },
  115: {
    intro: "Indoor propagation is shaped by walls, floors, and furniture. Each material and each floor adds loss, and the total loss decides whether indoor coverage works.",
    sections: [
      { h: "Wall and floor loss", p: [
        "Each wall adds a loss that depends on its material and thickness. Floors add more loss than walls, because they are thicker and more often made of concrete."
      ], eq: "L_total = L_walls + L_floors + L_path" },
      { h: "Vegetation", p: [
        "Foliage adds loss that depends on season, moisture, and path length. Leaves in summer add more loss than bare branches."
      ] }
    ],
    example: {
      q: "A signal passes through 2 walls at 6 dB each and 1 floor at 12 dB. What is the total extra loss?",
      a: "12 + 12 = 24 dB."
    },
    practice: [
      { q: "A signal passes 3 walls at 5 dB each. What is the loss?", a: "15 dB." },
      { q: "Why do multi-storey buildings need more access points?", a: "Each floor adds a large loss, so signal from outside or from one floor rarely reaches the next floor well." }
    ]
  }
});

