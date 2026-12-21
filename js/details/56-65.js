// Descriptions and reading materials for chapters 56-65.
// Each chapter: desc (summary), reading (sources), items (one description per subtopic,
// in the same order as ROADMAP.chapters[].items). Reading entries with no u link to a Google Books search.
(window.TOPIC_DETAILS = window.TOPIC_DETAILS || {});
Object.assign(window.TOPIC_DETAILS, {
  56: {
    desc: "How UHF waves travel through cities, buildings, terrain, and vegetation, and how engineers predict and measure that loss.",
    reading: [
      { t: "Rappaport, Wireless Communications: Principles and Practice" },
      { t: "ITU-R P.1546, point-to-area terrestrial propagation prediction", u: "https://www.itu.int/rec/R-REC-P.1546" }
    ],
    items: [
      "Radio waves in full three-dimensional space, including polarization and vertical structure.",
      "Models that compute the field from geometry and material data, such as ray tracing or full-wave solvers.",
      "Models fitted to measured statistics, such as path-loss exponents and shadowing spread.",
      "Path loss and clutter in dense urban areas, where buildings dominate the propagation.",
      "Propagation in lower-density residential areas, with mixed buildings and open ground.",
      "Propagation over open land with few obstacles, where terrain and ground reflection dominate.",
      "Loss and multipath inside buildings, from a single room to several floors.",
      "How walls, glass, and floors attenuate the signal, and how to model that loss.",
      "How each building material attenuates UHF signals, and how those properties vary.",
      "Attenuation from trees and foliage, which depends on season, moisture, and path length.",
      "How ground reflections add to or cancel the direct path.",
      "Loss from hills and ridges that block or bend the path.",
      "Diffraction over several obstacles in sequence, such as a chain of ridges or buildings.",
      "Rapid signal variation from the sum of reflected and scattered waves arriving at different times.",
      "Tracing rays from transmitter to receiver through a 3D scene to predict the field.",
      "Random channel models that place scatterers statistically while respecting the geometry.",
      "How the channel changes over time as devices and scatterers move.",
      "How the fading seen at two antennas or two positions is related.",
      "How model error, geometry error, and randomness combine into total prediction uncertainty.",
      "Comparing predicted and measured loss to check and tune a model."
    ]
  },
  57: {
    desc: "Measuring the impulse response and time-varying behavior of a radio channel, so engineers can quantify delay, Doppler, and angular spread.",
    reading: [
      { t: "Molisch, Wireless Communications" },
      { t: "Goldsmith, Wireless Communications" }
    ],
    items: [
      "Measuring how the channel responds to a short pulse, which gives the delay and strength of each path.",
      "The frequency-domain response of the channel, obtained by measuring S21 over a band.",
      "Received power versus delay, which shows how much energy arrives on each path.",
      "The spread in path arrival times, which sets how frequency-selective the channel is.",
      "The spread in frequency caused by motion, which sets how fast the channel changes.",
      "The time over which the channel stays roughly constant.",
      "The frequency range over which the channel gain is roughly flat.",
      "Sounding over a wide bandwidth to resolve closely spaced path delays.",
      "Sounding several channels at once to capture spatial behavior.",
      "Sounding with multiple transmit and receive antennas to measure the full MIMO channel matrix.",
      "Measuring angle, delay, and polarization together to describe spatial structure.",
      "How polarization changes the signal, and how to measure cross-polarization coupling.",
      "Estimating the arrival angle of each path from an antenna array.",
      "Calibrating a sounder's own response so that results reflect the channel alone.",
      "Estimating and reporting the uncertainty of channel measurements.",
      "Organizing measured channels into a reusable database for model development."
    ]
  },
  58: {
    desc: "Measuring gain, pattern, efficiency, and polarization of antennas, including near-field and active antennas, with a stated uncertainty.",
    reading: [
      { t: "Balanis, Antenna Theory: Analysis and Design" },
      { t: "IEEE Std 149, IEEE Standard Test Procedures for Antennas" }
    ],
    items: [
      "Measuring how much power an antenna radiates in its strongest direction relative to a reference.",
      "Recording the antenna's field strength over angle to produce its radiation pattern.",
      "Measuring how much of the power accepted by the antenna is actually radiated.",
      "Measuring how pure the intended polarization is, with minimal orthogonal component.",
      "Measuring how well the antenna rejects the orthogonal polarization.",
      "The ratio of major to minor axes of the polarization ellipse for circular polarization.",
      "Measuring fields close to the antenna and transforming them to the far field.",
      "Measuring the pattern directly at a distance large enough for plane-wave conditions.",
      "Comparing the unknown antenna against a calibrated reference antenna.",
      "Locating the effective electrical center of the antenna, which matters for ranging and phase.",
      "Measuring the frequency-dependent delay the antenna adds to a signal.",
      "Measuring antennas that include active amplifiers or transceivers, where gain depends on the circuit.",
      "Measuring each element's pattern inside an array, including coupling with its neighbors.",
      "Measuring the coupling between nearby antennas, which changes impedance and pattern.",
      "Combining measurement errors into a total uncertainty for gain, pattern, and efficiency.",
      "Running pattern measurements under software control to speed up and repeat test runs."
    ]
  },
  59: {
    desc: "Testing wireless devices radiated performance in chambers, using sensitivity and power metrics defined by the cellular standards.",
    reading: [
      { t: "3GPP specifications", u: "https://www.3gpp.org" },
      { t: "CTIA certification test plans", u: "https://www.ctia.org" }
    ],
    items: [
      "Shielded rooms lined with absorbers that simulate free space for radiated tests.",
      "Metal-walled rooms with stirrers that create a statistically uniform field.",
      "Short-distance ranges that use a reflector to produce a plane wave in a small room.",
      "Ranges that measure the antenna under test close to its aperture.",
      "Ranges that measure at a distance large enough for far-field conditions.",
      "Total Radiated Power: the power a device radiates, summed over all directions.",
      "Total Radiated Sensitivity: the weakest signal a device can receive, averaged over all directions.",
      "Total Isotropic Sensitivity: the sensitivity of the device, referred to an isotropic antenna.",
      "Effective isotropic radiated power: the power an isotropic antenna would need to match the measured field.",
      "Measuring MIMO devices with several antennas active together, using multiple probes or channel emulation.",
      "Chambers with many probe antennas that emulate spatial channel conditions.",
      "Emulating a fading radio channel in the lab so the device experiences realistic signals.",
      "Holding the device at repeatable positions and orientations during testing.",
      "Testing with a phantom head or body to model user loading near the device.",
      "Calibrating the chamber so that its losses and field uniformity are known.",
      "Quantifying how measurement error, chamber, and cable effects add up.",
      "Measuring unwanted emissions radiated from the device at harmonics and other frequencies.",
      "Automating the sequence of OTA tests to meet a conformance specification."
    ]
  },
  60: {
    desc: "Making UHF antennas physically small while keeping acceptable bandwidth and efficiency, within the limits set by physics.",
    reading: [
      { t: "Balanis, Antenna Theory: Analysis and Design" },
      { t: "Harrington, Time-Harmonic Electromagnetic Fields" }
    ],
    items: [
      "Antennas much smaller than a wavelength, which are hard to match and tend to be inefficient.",
      "The Chu bound, which relates the smallest possible antenna size to its achievable Q.",
      "Bode-Fano limits, which set how much bandwidth a matching network can reach for a given Q.",
      "Folding the conductor back and forth to increase electrical length in a small volume.",
      "Placing high-permittivity material around the antenna to shorten its effective wavelength.",
      "Tuning the matching network as the antenna's impedance changes with environment or frequency."
    ]
  },
  61: {
    desc: "Field behavior close to an antenna and how it couples to nearby objects, and how to convert near-field data to far-field patterns.",
    reading: [
      { t: "Balanis, Antenna Theory: Analysis and Design" },
      { t: "Kraus and Marhefka, Antennas for All Applications" }
    ],
    items: [
      "Fields that store energy and do not carry power away, dominating very close to the source.",
      "Fields that begin to carry power away, before the far-field region starts.",
      "Coupling between an antenna and nearby conductors or dielectrics, which changes its impedance and pattern.",
      "Measuring the near field over a surface to characterize an antenna without a far-field range.",
      "Mathematically converting measured near-field data into the far-field radiation pattern."
    ]
  },
  62: {
    desc: "Microelectromechanical RF components, such as switches and tunable elements, and the actuation, contact, and wear physics that limit them.",
    reading: [
      { t: "Rebeiz, RF MEMS: Theory, Design, and Technology" },
      { t: "IEEE Microwave Theory and Techniques Society", u: "https://mtt.org" }
    ],
    items: [
      "Mechanical switches that open or close a RF path by moving a beam or membrane.",
      "Using a voltage between plates to pull a movable element, which sets switch speed and pull-in voltage.",
      "Contact resistance at the switch point, which sets insertion loss and power handling.",
      "Phase shifters built from MEMS elements, used for beam steering.",
      "Capacitors whose value is changed by moving a plate, used for tuning.",
      "Fatigue, stiction, and charging that limit the life of MEMS devices."
    ]
  },
  63: {
    desc: "Acoustic-wave resonators and filters, which convert RF signals to mechanical waves and back, and the physics that sets their loss and bandwidth.",
    reading: [
      { t: "Hashimoto, RF Bulk Acoustic Wave Filters for Communications" },
      { t: "Campbell, Surface Acoustic Wave Devices for Mobile and Wireless Communications" }
    ],
    items: [
      "Resonators that trap surface acoustic waves on the top of a piezoelectric substrate.",
      "Resonators that use bulk acoustic waves through the thickness of a thin piezoelectric film.",
      "Film bulk acoustic resonators, which suspend the film above a cavity or on a Bragg mirror.",
      "How the piezoelectric material converts electric field into strain, which sets the coupling strength.",
      "Energy lost to acoustic leakage and material damping, which limits the resonator Q.",
      "Turning resonators into a bandpass filter with the required bandwidth and rejection.",
      "Modeling the mechanical and electrical behavior of the device with acoustic and EM solvers."
    ]
  },
  64: {
    desc: "Combining several filters into a single antenna port for duplexers, diplexers, triplexers, and multiplexers, and the isolation needed between channels.",
    reading: [
      { t: "Hunter, Theory and Design of Microwave Filters" },
      { t: "Pozar, Microwave Engineering" }
    ],
    items: [
      "Two-band filter that lets transmit and receive share one antenna while isolating them.",
      "Combining two channels onto one port.",
      "Combining three channels onto one port.",
      "Combining many channels onto one port with a shared network.",
      "How much signal from one channel leaks into the other channel's port.",
      "The loss added in the desired passband, which reduces output power and sensitivity.",
      "Unwanted coupling paths between resonators that distort the filter response.",
      "Making all channels look like the matched load at the shared port over their passbands."
    ]
  },
  65: {
    desc: "The dielectric and conductor properties of substrates, ceramics, and metals that set the loss and dispersion of UHF circuits.",
    reading: [
      { t: "Pozar, Microwave Engineering" },
      { t: "Sadiku, Elements of Electromagnetics" }
    ],
    items: [
      "The relative permittivity of a material, which sets the wavelength and impedance of lines.",
      "The ratio of lossy to stored energy in a dielectric, which sets dielectric loss.",
      "How permittivity changes with frequency, which shifts resonances and impedances.",
      "Surface roughness on conductors, which increases loss at high frequency.",
      "Ceramic substrates with high permittivity and low loss, used for filters and antennas.",
      "Measuring the permittivity and loss of a substrate with resonators or fixtures."
    ]
  }
});
