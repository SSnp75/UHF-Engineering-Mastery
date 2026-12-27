// Descriptions and reading materials for chapters 1-55 (drafted; see js/chapters-01-55.js).
// Each chapter: desc, reading, and items (one description per subtopic, in order).
(window.TOPIC_DETAILS = window.TOPIC_DETAILS || {});
Object.assign(window.TOPIC_DETAILS, {
  1: {
    desc: "What the UHF band is, why engineers use it, and how an RF system is divided into blocks.",
    reading: [{ t: "Pozar, Microwave Engineering" }, { t: "Razavi, RF Microelectronics" }],
    items: [
      "The 300 MHz to 3 GHz range and the services that use it.",
      "Wavelengths from about 1 m to 10 cm, which set antenna and circuit sizes.",
      "The transmitter, receiver, and antenna blocks and how they connect.",
      "Systems that occupy a narrow band versus a wide band.",
      "Why digital processing now surrounds an analog RF front end."
    ]
  },
  2: {
    desc: "The math used throughout RF: phasors for sinusoids, transforms for signals, and matrices for networks.",
    reading: [{ t: "Oppenheim and Schafer, Discrete-Time Signal Processing" }, { t: "Sadiku, Elements of Electromagnetics" }],
    items: [
      "Representing sinusoids and impedances as complex numbers.",
      "Transforming signals between time and frequency.",
      "Writing network equations as matrices.",
      "Solving the differential equations of RLC circuits.",
      "Approximating solutions with numerical methods."
    ]
  },
  3: {
    desc: "Random signals and noise, which set the smallest signal a radio can detect.",
    reading: [{ t: "Papoulis and Pillai, Probability, Random Variables, and Stochastic Processes" }, { t: "Razavi, RF Microelectronics" }],
    items: [
      "Describing signals that vary randomly in time.",
      "Thermal noise power as kT per hertz.",
      "The bandwidth that sets the noise power in a receiver.",
      "The bell-shaped distribution that describes most thermal noise.",
      "The ratio of signal to noise that limits data rate."
    ]
  },
  4: {
    desc: "Analyzing DC and AC circuits, including the equivalent circuits that simplify networks.",
    reading: [{ t: "Hayt, Kemmerly, and Durbin, Engineering Circuit Analysis" }, { t: "Sadiku, Elements of Electromagnetics" }],
    items: [
      "Current and voltage relations in resistive networks.",
      "Replacing a network with a simple source and resistance.",
      "Impedance of resistors, capacitors, and inductors at a frequency.",
      "Reducing a network using the standard theorems.",
      "Maximum power transfer between source and load."
    ]
  },
  5: {
    desc: "Resonant circuits, which select a frequency and set how sharp the selection is.",
    reading: [{ t: "Pozar, Microwave Engineering" }, { t: "Hayt, Kemmerly, and Durbin, Engineering Circuit Analysis" }],
    items: [
      "The frequency where inductive and capacitive reactance cancel.",
      "Stored energy divided by energy lost per cycle.",
      "The frequency span over which the response stays above half power.",
      "Q when the resonator is connected to a load."
    ]
  },
  6: {
    desc: "The logarithmic units used to describe RF power, gain, and loss.",
    reading: [{ t: "Pozar, Microwave Engineering" }, { t: "Razavi, RF Microelectronics" }],
    items: [
      "Power in decibels referenced to 1 milliwatt, and related units.",
      "Converting between voltage ratios and power ratios.",
      "Adding gain and loss stages in decibels.",
      "Choosing the right power measure for a given signal."
    ]
  },
  7: {
    desc: "Electric and magnetic fields in static conditions and the laws that govern them.",
    reading: [{ t: "Hayt and Buck, Engineering Electromagnetics" }, { t: "Sadiku, Elements of Electromagnetics" }],
    items: [
      "Electric flux through a closed surface and its relation to charge.",
      "Magnetic field around a current.",
      "A changing magnetic flux inducing voltage.",
      "How fields behave at boundaries between materials."
    ]
  },
  8: {
    desc: "The four equations that govern all electromagnetic fields and their time-harmonic form.",
    reading: [{ t: "Hayt and Buck, Engineering Electromagnetics" }, { t: "Cheng, Field and Wave Electromagnetics" }],
    items: [
      "Maxwell's equations in integral and differential form.",
      "The term that lets waves propagate through empty space.",
      "How material properties enter the equations.",
      "Maxwell's equations for fields that vary sinusoidally."
    ]
  },
  9: {
    desc: "Waves moving through media, and the impedance and loss that shape them.",
    reading: [{ t: "Ulaby, Fundamentals of Applied Electromagnetics" }, { t: "Cheng, Field and Wave Electromagnetics" }],
    items: [
      "The uniform wave with transverse electric and magnetic fields.",
      "The ratio of electric to magnetic field in a wave.",
      "The depth to which fields penetrate a conductor.",
      "The orientation of the electric field."
    ]
  },
  10: {
    desc: "What happens to waves at boundaries and when two waves overlap.",
    reading: [{ t: "Ulaby, Fundamentals of Applied Electromagnetics" }, { t: "Pozar, Microwave Engineering" }],
    items: [
      "Bending of a wave crossing a boundary.",
      "Fraction of a wave reflected at an interface.",
      "Patterns from incident and reflected waves.",
      "Adding waves in phase and out of phase."
    ]
  },
  11: {
    desc: "The signal types and modulation basics used in radio.",
    reading: [{ t: "Proakis and Salehi, Digital Communications" }, { t: "Haykin, Communication Systems" }],
    items: [
      "Single-frequency signals and their harmonics.",
      "Varying a carrier's amplitude or frequency to carry information.",
      "The side frequencies that modulation creates.",
      "The information signal and the carrier it rides on."
    ]
  },
  12: {
    desc: "Viewing signals in time and in frequency, and the tools that convert between them.",
    reading: [{ t: "Oppenheim and Schafer, Discrete-Time Signal Processing" }, { t: "Keysight spectrum analyzer basics", u: "https://www.keysight.com" }],
    items: [
      "Breaking a signal into its frequency components.",
      "A fast way to compute the Fourier transform of sampled data.",
      "Displaying power across frequency with a spectrum analyzer.",
      "Matching a time-domain event with its frequency content."
    ]
  },
  13: {
    desc: "The basic instruments and practices for measuring RF signals reliably.",
    reading: [{ t: "Keysight RF measurement fundamentals", u: "https://www.keysight.com" }, { t: "Pozar, Microwave Engineering" }],
    items: [
      "Measuring RF power with a sensor that converts it to a reading.",
      "Analyzing power across frequency.",
      "Why an oscilloscope cannot replace an RF instrument above a few hundred MHz.",
      "Connector and grounding practice that keeps measurements repeatable."
    ]
  },
  14: {
    desc: "The equations that describe waves on conductors, and the quantities they define.",
    reading: [{ t: "Pozar, Microwave Engineering" }, { t: "Collin, Foundations for Microwave Engineering" }],
    items: [
      "The coupled equations for voltage and current along a line.",
      "The ratio of voltage to current for a wave traveling one way.",
      "The complex quantity that sets attenuation and phase per meter.",
      "How loss in the conductor and dielectric changes the wave."
    ]
  },
  15: {
    desc: "How reflections on a line set standing waves and the impedance seen at its input.",
    reading: [{ t: "Pozar, Microwave Engineering" }, { t: "Collin, Foundations for Microwave Engineering" }],
    items: [
      "The ratio of reflected to incident wave at a load.",
      "The standing-wave ratio from the reflection coefficient.",
      "How the impedance changes along a line.",
      "A quarter-wave section that transforms impedance."
    ]
  },
  16: {
    desc: "The chart that plots impedance and reflection coefficient, used for matching design.",
    reading: [{ t: "Pozar, Microwave Engineering" }, { t: "Smith chart reference, Analog Devices", u: "https://www.analog.com" }],
    items: [
      "How the chart is built from circles of constant resistance and reactance.",
      "Converting a measured impedance to a point on the chart.",
      "The admittance view obtained by rotating the chart.",
      "Series and shunt components moving the point along fixed circles."
    ]
  },
  17: {
    desc: "Coaxial cable and connectors, the most common interface in UHF test.",
    reading: [{ t: "Pozar, Microwave Engineering" }, { t: "Keysight connector care guides", u: "https://www.keysight.com" }],
    items: [
      "The fields and modes inside a coaxial line.",
      "Common RF connectors and when to use each.",
      "Attenuation and phase change in cables with length and temperature.",
      "Torque and cleaning to keep connectors repeatable."
    ]
  },
  18: {
    desc: "Transmission lines on printed circuit boards, the basis of most UHF circuits.",
    reading: [{ t: "Pozar, Microwave Engineering" }, { t: "Wadell, Transmission Line Design Handbook" }],
    items: [
      "A conductor over a ground plane.",
      "A conductor between two ground planes.",
      "A coplanar line with grounds beside the signal.",
      "How the board material changes impedance and loss."
    ]
  },
  19: {
    desc: "Hollow metal guides that carry waves above a cutoff frequency, and resonant cavities.",
    reading: [{ t: "Pozar, Microwave Engineering" }, { t: "Collin, Foundations for Microwave Engineering" }],
    items: [
      "The lowest frequency at which a rectangular guide carries a mode.",
      "Resonant frequencies of a closed metal box.",
      "Changing between guide types with minimal reflection."
    ]
  },
  20: {
    desc: "The S-parameter description of two-port networks and the properties that follow from it.",
    reading: [{ t: "Pozar, Microwave Engineering" }, { t: "Keysight S-parameter tutorial", u: "https://www.keysight.com" }],
    items: [
      "The reflection and transmission ratios that define a two-port.",
      "Symmetry of the S-matrix in reciprocal networks.",
      "The limit on power out of a passive network.",
      "Combining S-matrices of networks in series."
    ]
  },
  21: {
    desc: "Other network descriptions, and how to convert between them.",
    reading: [{ t: "Pozar, Microwave Engineering" }],
    items: [
      "Relating voltages and currents at the two ports.",
      "Cascade description of a two-port.",
      "Moving between Z, Y, ABCD, and S forms."
    ]
  },
  22: {
    desc: "Attenuators reduce signal level in a known, matched way.",
    reading: [{ t: "Pozar, Microwave Engineering" }, { t: "Razavi, RF Microelectronics" }],
    items: [
      "Resistor networks that give a fixed loss.",
      "Loss in the path, and how the loss relates to return loss.",
      "The maximum power a resistor can dissipate."
    ]
  },
  23: {
    desc: "Lumped components that transform one impedance to another over a band.",
    reading: [{ t: "Pozar, Microwave Engineering" }, { t: "Razavi, RF Microelectronics" }],
    items: [
      "Two-element networks for a simple match.",
      "Three-element networks that give more control.",
      "How the Q of a match sets its bandwidth.",
      "How component loss lowers efficiency."
    ]
  },
  24: {
    desc: "Matching with transmission-line sections and stubs.",
    reading: [{ t: "Pozar, Microwave Engineering" }, { t: "Collin, Foundations for Microwave Engineering" }],
    items: [
      "A stub that cancels reactance.",
      "Two stubs at fixed spacing.",
      "Several sections that step the impedance gradually.",
      "How the bandwidth of a distributed match compares to a lumped one."
    ]
  },
  25: {
    desc: "The non-ideal behavior of passive parts at UHF, and the components that split or combine signals.",
    reading: [{ t: "Pozar, Microwave Engineering" }, { t: "Razavi, RF Microelectronics" }],
    items: [
      "Series inductance and shunt capacitance that appear in real resistors, capacitors, and inductors.",
      "The frequency where a part stops behaving as its intended element.",
      "Transformers that convert between balanced and unbalanced lines.",
      "Couplers that split power with a known ratio."
    ]
  },
  26: {
    desc: "The standard way to design a filter: start from a lowpass prototype and scale it.",
    reading: [{ t: "Matthaei, Young, and Jones, Microwave Filters, Impedance-Matching Networks, and Coupling Structures" }, { t: "Pozar, Microwave Engineering" }],
    items: [
      "A normalized lowpass filter used as the starting point.",
      "The two response shapes with the most common use.",
      "Converting the prototype to the required frequency and impedance.",
      "Reading element values from published tables."
    ]
  },
  27: {
    desc: "Turning a prototype into a physical filter made of lines or coupled resonators.",
    reading: [{ t: "Matthaei, Young, and Jones, Microwave Filters, Impedance-Matching Networks, and Coupling Structures" }, { t: "Hunter, Theory and Design of Microwave Filters" }],
    items: [
      "Resonators coupled to each other to make a bandpass response.",
      "Lines with alternating high and low impedance that act as filter elements.",
      "Converting a lowpass prototype into a bandpass response.",
      "Measuring and adjusting the response of a built filter."
    ]
  },
  28: {
    desc: "What an antenna does, described by its pattern, gain, and efficiency.",
    reading: [{ t: "Balanis, Antenna Theory: Analysis and Design" }, { t: "Kraus and Marhefka, Antennas for All Applications" }],
    items: [
      "The angular distribution of radiated power.",
      "How concentrated the radiation is in one direction.",
      "The usable bandwidth over which the match stays acceptable.",
      "How an antenna transmits and receives equally well."
    ]
  },
  29: {
    desc: "Simple wire antennas that are the reference for most UHF designs.",
    reading: [{ t: "Balanis, Antenna Theory: Analysis and Design" }, { t: "Kraus and Marhefka, Antennas for All Applications" }],
    items: [
      "A resonant wire half a wavelength long.",
      "A quarter-wave wire over a ground plane.",
      "Connecting the antenna to a balanced or unbalanced line.",
      "The pattern and gain that a simple wire antenna gives."
    ]
  },
  30: {
    desc: "Planar antennas and small arrays, which are common in UHF devices.",
    reading: [{ t: "Balanis, Antenna Theory: Analysis and Design" }, { t: "Hansen, Phased Array Antennas" }],
    items: [
      "A flat metal patch over a ground plane.",
      "Two antennas that combine their fields.",
      "How element spacing and phase set the beam.",
      "How nearby elements change each other's impedance."
    ]
  },
  31: {
    desc: "The active devices that amplify and switch RF signals.",
    reading: [{ t: "Razavi, RF Microelectronics" }, { t: "Pozar, Microwave Engineering" }],
    items: [
      "How transistors amplify by controlling current.",
      "A linear model of a transistor for small signals.",
      "The behavior of diodes at high frequency.",
      "Setting the operating point with bias."
    ]
  },
  32: {
    desc: "Designing a small-signal amplifier for gain, match, and stability.",
    reading: [{ t: "Razavi, RF Microelectronics" }, { t: "Gonzalez, Microwave Transistor Amplifiers" }],
    items: [
      "Choosing the bias and device size for the target gain.",
      "Matching the input to the source.",
      "Checking that the amplifier does not oscillate.",
      "The frequency where the gain falls off."
    ]
  },
  33: {
    desc: "Designing the first amplifier stage so it adds as little noise as possible.",
    reading: [{ t: "Razavi, RF Microelectronics" }, { t: "Lee, The Design of CMOS Radio-Frequency Integrated Circuits" }],
    items: [
      "How much noise the amplifier adds to the signal.",
      "The source impedance that gives the lowest noise.",
      "Adding an inductor to the source to set the input match.",
      "Trading lower noise against the ability to handle large signals."
    ]
  },
  34: {
    desc: "Amplifiers that deliver watts of output, and the classes that trade linearity for efficiency.",
    reading: [{ t: "Grebennikov, RF and Microwave Power Amplifier Design" }, { t: "Razavi, RF Microelectronics" }],
    items: [
      "Conduction angles that define classes A, AB, B, C, D, E, and F.",
      "The output power and drain efficiency of a power amplifier.",
      "The load impedance that the device sees at its output.",
      "The heat generated by the device and how it is removed."
    ]
  },
  35: {
    desc: "Mixers shift signals between frequencies, and their performance depends on nonlinearity.",
    reading: [{ t: "Razavi, RF Microelectronics" }, { t: "Pozar, Microwave Engineering" }],
    items: [
      "Mixers built from diodes and from transistors.",
      "The loss or gain from input to output frequency.",
      "Unwanted products that appear in the output.",
      "How well the mixer handles strong interferers."
    ]
  },
  36: {
    desc: "Oscillators generate a sinusoid from nothing by feeding back an amplifier.",
    reading: [{ t: "Razavi, RF Microelectronics" }, { t: "Leeson, A simple model of feedback oscillator noise (1966)" }],
    items: [
      "The gain and phase conditions for sustained oscillation.",
      "Two common feedback topologies.",
      "How the resonator's Q controls frequency stability.",
      "How the oscillation grows and then settles."
    ]
  },
  37: {
    desc: "Oscillators whose frequency is set by a control voltage.",
    reading: [{ t: "Razavi, RF Microelectronics" }, { t: "Lee, The Design of CMOS Radio-Frequency Integrated Circuits" }],
    items: [
      "A varactor that changes capacitance with voltage.",
      "How much frequency changes per volt of tuning.",
      "The noise spectrum of the oscillator output.",
      "Leeson's formula, which predicts phase noise from design values."
    ]
  },
  38: {
    desc: "A feedback system that locks an output frequency to a reference.",
    reading: [{ t: "Best, Phase-Locked Loops: Design, Simulation, and Applications" }, { t: "Egan, Phase-Lock Basics" }],
    items: [
      "The circuit that compares phase and produces an error voltage.",
      "The filter that shapes the control voltage.",
      "How fast the loop follows a frequency change.",
      "A loop with an integer divider in the feedback."
    ]
  },
  39: {
    desc: "Frequency synthesizers generate many channels from a single reference.",
    reading: [{ t: "Best, Phase-Locked Loops: Design, Simulation, and Applications" }, { t: "Razavi, RF Microelectronics" }],
    items: [
      "Dividers that allow fractional steps between channels.",
      "Spurious tones caused by the reference frequency.",
      "How phase noise adds up across the synthesizer.",
      "The time needed to move between channels."
    ]
  },
  40: {
    desc: "How amplifiers and mixers distort signals, and the figures that measure it.",
    reading: [{ t: "Razavi, RF Microelectronics" }, { t: "Pozar, Microwave Engineering" }],
    items: [
      "The input level at which gain drops by 1 dB.",
      "The intercept point that predicts intermodulation.",
      "Multiples of the input frequency that appear in the output.",
      "Testing with two closely spaced tones."
    ]
  },
  41: {
    desc: "Noise figure and how noise adds through a chain of stages.",
    reading: [{ t: "Pozar, Microwave Engineering" }, { t: "Razavi, RF Microelectronics" }],
    items: [
      "The ratio of input to output signal-to-noise.",
      "The formula that gives total noise from stage noise and gain.",
      "An equivalent noise temperature for low-noise systems.",
      "Measuring noise figure with a noise source and receiver."
    ]
  },
  42: {
    desc: "Keeping the bias of an RF stage stable against temperature and supply changes.",
    reading: [{ t: "Razavi, RF Microelectronics" }, { t: "Gonzalez, Microwave Transistor Amplifiers" }],
    items: [
      "Chokes and bypass parts that keep RF out of the bias line.",
      "Circuits that keep bias fixed as temperature changes.",
      "A feedback loop that heats the device further.",
      "Decoupling that keeps the supply clean."
    ]
  },
  43: {
    desc: "Digital modulations that carry data on an RF carrier.",
    reading: [{ t: "Proakis and Salehi, Digital Communications" }, { t: "Tse and Viswanath, Fundamentals of Wireless Communication" }],
    items: [
      "Points on the complex plane that represent bit groups.",
      "Filtering the symbols to limit occupied bandwidth.",
      "A measure of how far received symbols are from their ideal points.",
      "Many subcarriers that share the channel."
    ]
  },
  44: {
    desc: "Estimating whether a radio link will close, using path loss, gains, and margin.",
    reading: [{ t: "Rappaport, Wireless Communications: Principles and Practice" }, { t: "Goldsmith, Wireless Communications" }],
    items: [
      "Loss over distance in an open line-of-sight path.",
      "Adding transmit power, gains, and losses to find the received level.",
      "The extra loss the link can tolerate before failing.",
      "The weakest signal the receiver can decode."
    ]
  },
  45: {
    desc: "The main ways to build a receiver and transmitter from mixers and filters.",
    reading: [{ t: "Razavi, RF Microelectronics" }, { t: "Lee, The Design of CMOS Radio-Frequency Integrated Circuits" }],
    items: [
      "Shifting to a fixed intermediate frequency before detection.",
      "Converting directly to baseband in one step.",
      "Using a low intermediate frequency to avoid DC offsets.",
      "Moving the baseband signal up to the carrier."
    ]
  },
  46: {
    desc: "Software-defined radio moves filtering and demodulation into software.",
    reading: [{ t: "Razavi, RF Microelectronics" }, { t: "Analog Devices SDR resources", u: "https://www.analog.com" }],
    items: [
      "A radio where most functions run in software on converted samples.",
      "The converter settings that set the usable input band.",
      "Dividing processing between a processor and an FPGA.",
      "Moving samples into memory without losing data."
    ]
  },
  47: {
    desc: "The standard tests used to check transmitters and receivers.",
    reading: [{ t: "Keysight wireless test fundamentals", u: "https://www.keysight.com" }, { t: "3GPP specifications", u: "https://www.3gpp.org" }],
    items: [
      "Output power, EVM, and the spectrum mask on a transmitter.",
      "Sensitivity and selectivity on a receiver.",
      "Power leaking into neighboring channels.",
      "Cables, attenuators, and calibration that keep results trustworthy."
    ]
  },
  48: {
    desc: "Digital filters that clean and reduce the sample rate of a digitized signal.",
    reading: [{ t: "Oppenheim and Schafer, Discrete-Time Signal Processing" }, { t: "Lyons, Understanding Digital Signal Processing" }],
    items: [
      "Filters with finite or recursive impulse responses.",
      "Reducing or increasing the sample rate.",
      "Rounding errors from finite word length.",
      "Implementing a filter in hardware with a fixed sample rate."
    ]
  },
  49: {
    desc: "Designing radio circuits in CMOS, where devices, layout, and passives all differ from discrete design.",
    reading: [{ t: "Lee, The Design of CMOS Radio-Frequency Integrated Circuits" }, { t: "Razavi, RF Microelectronics" }],
    items: [
      "CMOS transistors and their RF limits.",
      "Layout practices that keep parasitics small.",
      "On-chip inductors, capacitors, and resistors.",
      "Coupling through the silicon substrate."
    ]
  },
  50: {
    desc: "Compound-semiconductor chips for power and high frequency.",
    reading: [{ t: "Pozar, Microwave Engineering" }, { t: "Grebennikov, RF and Microwave Power Amplifier Design" }],
    items: [
      "The characteristics of GaAs and GaN transistors.",
      "Matching and bias networks inside an MMIC.",
      "How power density raises the chip temperature.",
      "Test structures that check the process."
    ]
  },
  51: {
    desc: "Board design choices that determine how RF performs on a printed circuit.",
    reading: [{ t: "Pozar, Microwave Engineering" }, { t: "Hall, Hall, and Mcall, High-Speed Digital System Design" }],
    items: [
      "Layer order and materials of the board.",
      "Keeping the return current close to the signal.",
      "Transitions between layers and their parasitics.",
      "Metal enclosures and walls that keep fields contained."
    ]
  },
  52: {
    desc: "Testing chips and modules quickly in production and setting limits that protect yield.",
    reading: [{ t: "Bushnell and Agrawal, Essentials of Electronic Testing" }, { t: "Razavi, RF Microelectronics" }],
    items: [
      "The steps a part goes through on the production line.",
      "Limits set inside the specification to account for test error.",
      "Calibrating the test set on the line.",
      "The balance between test time, yield, and cost."
    ]
  },
  53: {
    desc: "The physics that makes semiconductor devices work at RF.",
    reading: [{ t: "Sze and Ng, Physics of Semiconductor Devices" }, { t: "Pierret, Semiconductor Device Fundamentals" }],
    items: [
      "Energy bands that determine whether a material conducts.",
      "How carriers move under field and how fast.",
      "The MOS structure and how it controls charge.",
      "The interface between two materials that sets device behavior."
    ]
  },
  54: {
    desc: "Numerical methods that solve Maxwell's equations for real structures.",
    reading: [{ t: "Jin, The Finite Element Method in Electromagnetics" }, { t: "Harrington, Field Computation by Moment Methods" }],
    items: [
      "Solving surface currents with integral equations.",
      "Solving fields in a volume with a mesh of elements.",
      "Stepping fields forward in time on a grid.",
      "Making the mesh fine enough for accurate results."
    ]
  },
  55: {
    desc: "The calibration and uncertainty methods that make network analyzer results traceable.",
    reading: [{ t: "Keysight network analyzer calibration guides", u: "https://www.keysight.com" }, { t: "NIST measurement services", u: "https://www.nist.gov" }],
    items: [
      "Measuring known standards to remove system errors.",
      "The systematic errors a calibration removes.",
      "Listing each error and combining them into a total.",
      "Linking each measurement to a national standard."
    ]
  }
});
