// Fallback institutional departments and streams aligned with backend/src/db/seeds/reference.seed.js.
// Used seamlessly when /api/v1/departments is unreachable or returns no rows.
const RAW_DEPARTMENTS = [
  {
    name: 'Computer Science & Engineering (CSE)',
    streams: [
      'CSE (Core)',
      'Artificial Intelligence & Machine Learning (AI & ML)',
      'Data Science & Big Data Analytics',
      'Cyber Security & Digital Forensics',
      'Cloud Computing & DevOps',
      'Internet of Things (IoT) & Smart Cities',
      'Software Engineering & Architecture',
      'Computer Vision & Augmented/Virtual Reality (AR/VR)',
      'Blockchain & Distributed Ledger Technology',
      'Full Stack Development & Web Technologies',
      'Quantum Computing',
    ],
  },
  {
    name: 'Computer Applications (BCA / MCA / B.Sc IT)',
    streams: [
      'BCA (Core)',
      'BCA (Cloud Technology & Information Security)',
      'BCA (Artificial Intelligence & Machine Learning)',
      'BCA (Data Science & Analytics)',
      'BCA (Mobile Application & Web Development)',
      'BCA (Banking & Financial Software Technologies)',
      'MCA (Core / Advanced Software Systems)',
      'MCA (Cloud Computing & DevOps)',
      'MCA (Cyber Security)',
      'MCA (AI & Data Science)',
      'B.Sc (Information Technology / Computer Science)',
      'M.Sc (Computer Science / IT)',
    ],
  },
  {
    name: 'Information Technology (IT)',
    streams: [
      'IT (Core)',
      'Network Engineering & Infrastructure Management',
      'Information Security & Cyber Defense',
      'Cloud Computing & Enterprise Systems',
      'Enterprise Application Development',
      'Distributed Systems & High Performance Computing',
    ],
  },
  {
    name: 'Electronics & Communication Engineering (ECE)',
    streams: [
      'ECE (Core)',
      'VLSI Design & Microelectronics',
      'Embedded Systems & IoT Engineering',
      'Telecommunication & Wireless Networks (5G/6G)',
      'Signal Processing & Machine Learning',
      'Microwave, RF & Antenna Engineering',
      'Robotics & Automation Systems',
      'Optical & Satellite Communication',
    ],
  },
  {
    name: 'Electrical & Electronics Engineering (EEE)',
    streams: [
      'EEE (Core)',
      'Electric Vehicle (EV) Technology & Battery Management',
      'Power Electronics, Drives & Industrial Automation',
      'Power Systems Engineering & High Voltage',
      'Renewable Energy & Solar Power Systems',
      'Smart Grid & Energy Storage Technologies',
      'Industrial Automation & PLC/SCADA',
    ],
  },
  {
    name: 'Electrical Engineering (EE)',
    streams: [
      'Electrical Engineering (Core)',
      'Control Systems & Industrial Automation',
      'Power System Operation, Protection & Control',
      'Energy Efficient Drives & Traction Systems',
      'High Voltage Engineering & Testing',
      'Electrical Machine Design & Diagnostics',
    ],
  },
  {
    name: 'Electronics & Instrumentation Engineering (EIE / ICE)',
    streams: [
      'Electronics & Instrumentation (Core)',
      'Instrumentation & Process Control',
      'Industrial Automation & DCS/SCADA',
      'Biomedical Instrumentation & Clinical Devices',
      'Sensor Technology & Industrial IoT',
      'Analytical Instrumentation & Precision Metrology',
    ],
  },
  {
    name: 'Mechanical Engineering (ME)',
    streams: [
      'Mechanical Engineering (Core)',
      'Mechatronics Engineering',
      'Robotics & Industrial Automation',
      'CAD / CAM & Computer Integrated Manufacturing',
      'Automobile & IC Engines Engineering',
      'Thermal Engineering & HVAC Systems',
      'Design Engineering & Finite Element Analysis (FEA)',
      'Industrial & Production Engineering',
    ],
  },
  {
    name: 'Robotics & Automation Engineering',
    streams: [
      'Robotics & Automation (Core)',
      'Industrial Robotics & Machine Vision',
      'Autonomous Systems, Mobile Robots & AGVs',
      'Drone, UAV & Unmanned Systems',
      'Human-Robot Interaction & AI in Robotics',
      'Cyber-Physical Systems & Industry 4.0',
    ],
  },
  {
    name: 'Civil Engineering (CE)',
    streams: [
      'Civil Engineering (Core)',
      'Structural Engineering & Mechanics',
      'Geotechnical & Foundation Engineering Lab',
      'Surveying, Photogrammetry & Remote Sensing (GIS)',
      'Environmental Engineering & Water Quality Lab',
      'Transportation & Highway Engineering',
      'Construction Technology & Building Information Modeling (BIM)',
    ],
  },
  {
    name: 'Aerospace & Aeronautical Engineering',
    streams: [
      'Aerospace Engineering (Core)',
      'Aeronautical Engineering (Core)',
      'Avionics, Flight Control & Radar Systems',
      'Aerodynamics & Wind Tunnel Testing',
      'Aircraft Propulsion & Gas Turbines Lab',
      'Spacecraft Technology & Satellite Systems',
    ],
  },
  {
    name: 'Biomedical & Medical Electronics Engineering',
    streams: [
      'Biomedical Engineering (Core)',
      'Medical Electronics & Signal Acquisition',
      'Diagnostic Imaging Systems (MRI, CT, Ultrasound)',
      'Biomechanics, Prosthetics & Rehabilitation',
      'Biosensors & Bio-MEMS',
      'Clinical Engineering & Hospital Equipment Management',
    ],
  },
  {
    name: 'Biotechnology & Biochemical Engineering',
    streams: [
      'Biotechnology (Core)',
      'Bioinformatics & Computational Biology',
      'Genetic Engineering & Recombinant DNA Tech',
      'Bioprocess & Fermentation Engineering',
      'Biomedical & Pharmaceutical Biotechnology',
      'Food Biotechnology & Quality Assurance Lab',
    ],
  },
  {
    name: 'Chemical Engineering',
    streams: [
      'Chemical Engineering (Core)',
      'Process Modeling, Simulation & Optimization',
      'Petroleum Refining & Petrochemical Tech',
      'Polymer Science & Chemical Synthesis Lab',
      'Environmental Chemical Engineering & Pollution Control',
      'Energy & Electrochemical Systems (Fuel Cells & Batteries)',
    ],
  },
  {
    name: 'Multimedia, Animation & Media Sciences',
    streams: [
      'Animation & Visual Effects (VFX Lab)',
      'Multimedia & Graphic Design Studio Lab',
      'Game Design & Interactive Media Development',
      '3D Modeling, Texturing & Digital Rendering',
      'Audio Engineering, Sound Recording & Post-Production Lab',
      'Digital Film Making & Broadcast Studio',
    ],
  },
  {
    name: 'Pharmacy & Pharmaceutical Sciences',
    streams: [
      'Bachelor of Pharmacy (B.Pharm - Core)',
      'B.Pharm (Ayurveda / Herbal Drug Technology)',
      'M.Pharm (Pharmaceutics & Formulation)',
      'M.Pharm (Pharmacology & Toxicology)',
      'M.Pharm (Pharmaceutical Chemistry & Analysis)',
      'M.Pharm (Pharmacognosy & Phytochemistry)',
      'Doctor of Pharmacy (Pharm.D)',
    ],
  },
  {
    name: 'Physics & Basic Sciences (Applied Laboratory)',
    streams: [
      'Applied Physics & Optics/Laser Lab',
      'Semiconductor Physics & Nanotechnology Lab',
      'Applied Chemistry & Instrumental Chemical Analysis',
      'Materials Science & Crystallography Lab',
      'Environmental Sciences & Analytical Testing',
    ],
  },
];

export const FALLBACK_DEPARTMENTS = RAW_DEPARTMENTS.map((dept, deptIdx) => ({
  id: `fallback-dept-${deptIdx + 1}`,
  name: dept.name,
  streams: dept.streams.map((streamName, streamIdx) => ({
    id: `fallback-dept-${deptIdx + 1}-stream-${streamIdx + 1}`,
    name: streamName,
  })),
}));

// Base facility & electrical hardware common across all campus labs and classrooms
const COMMON_LAB_FACILITIES = [
  { value: 'Ceiling / Wall Air Conditioner (AC)', label: 'Ceiling / Wall Air Conditioner (AC)' },
  { value: 'Ceiling / Wall Fan', label: 'Ceiling / Wall Fan' },
  { value: 'Tubelight / LED Panel Lighting', label: 'Tubelight / LED Panel Lighting' },
  { value: 'Ceiling Projector / Smart Interactive Screen', label: 'Ceiling Projector / Smart Interactive Screen' },
  { value: 'Central UPS / Power Backup Inverter', label: 'Central UPS / Power Backup Inverter' },
  { value: 'Power Strip / Spike Buster / Electrical Switchboard', label: 'Power Strip / Spike Buster / Electrical Switchboard' },
  { value: 'LAN Wall Port / Network Switch', label: 'LAN Wall Port / Network Switch' },
  { value: 'Exhaust Fan / Lab Ventilation Unit', label: 'Exhaust Fan / Lab Ventilation Unit' },
];

// Department and Stream specific devices catalogue
const STREAM_KEYWORD_DEVICES_MAP = [
  {
    matches: (dept, stream) =>
      /ai|machine learning|data science|analytics|deep learning|vision/i.test(stream || '') ||
      /ai|data science/i.test(dept || ''),
    devices: [
      { value: 'GPU Deep Learning Workstation (NVIDIA / CUDA)', label: 'GPU Deep Learning Workstation (NVIDIA / CUDA)' },
      { value: 'High-Resolution Visual Display Monitor', label: 'High-Resolution Visual Display Monitor' },
      { value: 'AI Edge Device (NVIDIA Jetson / Raspberry Pi)', label: 'AI Edge Device (NVIDIA Jetson / Raspberry Pi)' },
      { value: 'Computer Vision Depth Camera / LiDAR Sensor', label: 'Computer Vision Depth Camera / LiDAR Sensor' },
      { value: 'Mechanical Keyboard & Optical Mouse', label: 'Mechanical Keyboard & Optical Mouse' },
      { value: 'High-Speed Gigabit LAN / Fibre Port', label: 'High-Speed Gigabit LAN / Fibre Port' },
      { value: 'CPU / Computer Workstation', label: 'CPU / Computer Workstation' },
      { value: 'Display Monitor', label: 'Display Monitor' },
    ],
  },
  {
    matches: (dept, stream) =>
      /cyber|forensic|security|cloud|devops|virtualization|network|server/i.test(stream || ''),
    devices: [
      { value: 'Virtualization & Cloud Server Node', label: 'Virtualization & Cloud Server Node' },
      { value: 'Cyber Forensics Hardware Write Blocker', label: 'Cyber Forensics Hardware Write Blocker' },
      { value: 'High-Performance Dual-Monitor PC Workstation', label: 'High-Performance Dual-Monitor PC Workstation' },
      { value: 'Hardware Security Module / Firewall Appliance', label: 'Hardware Security Module / Firewall Appliance' },
      { value: 'Network Sniffer / Packet Capture Station', label: 'Network Sniffer / Packet Capture Station' },
      { value: 'Managed Gigabit L2/L3 Network Switch', label: 'Managed Gigabit L2/L3 Network Switch' },
      { value: 'Server Rack Mount / Blade Server Unit', label: 'Server Rack Mount / Blade Server Unit' },
      { value: 'Managed Router (Cisco / Juniper / MikroTik)', label: 'Managed Router (Cisco / Juniper / MikroTik)' },
      { value: 'Patch Panel & RJ45 Termination Rack', label: 'Patch Panel & RJ45 Termination Rack' },
      { value: 'Optical Fiber Splicer & Optical Power Meter', label: 'Optical Fiber Splicer & Optical Power Meter' },
      { value: 'CPU / Computer Workstation', label: 'CPU / Computer Workstation' },
      { value: 'Display Monitor', label: 'Display Monitor' },
    ],
  },
  {
    matches: (dept, stream) =>
      /iot|internet of things|smart cit|sensor|embedded/i.test(stream || ''),
    devices: [
      { value: 'IoT Sensor & Actuator Development Board', label: 'IoT Sensor & Actuator Development Board' },
      { value: 'Microcontroller (ESP32 / Arduino / NodeMCU) Kit', label: 'Microcontroller (ESP32 / Arduino / NodeMCU) Kit' },
      { value: 'Digital Storage Oscilloscope (DSO)', label: 'Digital Storage Oscilloscope (DSO)' },
      { value: 'Regulated DC Power Supply (RPS)', label: 'Regulated DC Power Supply (RPS)' },
      { value: 'Digital Multimeter (DMM)', label: 'Digital Multimeter (DMM)' },
      { value: 'Smart Gateway & Zigbee / LoRa Module', label: 'Smart Gateway & Zigbee / LoRa Module' },
      { value: 'Soldering Station & De-soldering Tool', label: 'Soldering Station & De-soldering Tool' },
      { value: 'CPU / Computer Workstation', label: 'CPU / Computer Workstation' },
      { value: 'Display Monitor', label: 'Display Monitor' },
    ],
  },
  {
    matches: (dept, stream) =>
      /vlsi|microelectronics|semiconductor|chip/i.test(stream || ''),
    devices: [
      { value: 'VLSI CAD Workstation & Hardware Emulator', label: 'VLSI CAD Workstation & Hardware Emulator' },
      { value: 'FPGA / CPLD Development Board (Xilinx / Altera)', label: 'FPGA / CPLD Development Board (Xilinx / Altera)' },
      { value: 'IC Programmer / EEPROM Flasher', label: 'IC Programmer / EEPROM Flasher' },
      { value: 'Logic Analyzer / Protocol Analyzer', label: 'Logic Analyzer / Protocol Analyzer' },
      { value: 'Digital IC Tester / Trainer Board', label: 'Digital IC Tester / Trainer Board' },
      { value: 'Digital Storage Oscilloscope (DSO)', label: 'Digital Storage Oscilloscope (DSO)' },
      { value: 'Dual Regulated DC Power Supply (RPS)', label: 'Dual Regulated DC Power Supply (RPS)' },
      { value: 'Digital Multimeter (DMM)', label: 'Digital Multimeter (DMM)' },
    ],
  },
  {
    matches: (dept, stream) =>
      /microprocessor|microcontroller|embedded/i.test(stream || ''),
    devices: [
      { value: '8085 / 8086 Microprocessor Trainer Kit', label: '8085 / 8086 Microprocessor Trainer Kit' },
      { value: 'Microcontroller (8051 / ARM / PIC / STM32) Trainer Kit', label: 'Microcontroller (8051 / ARM / PIC / STM32) Trainer Kit' },
      { value: 'FPGA / CPLD Development Board', label: 'FPGA / CPLD Development Board' },
      { value: 'Digital Storage Oscilloscope (DSO)', label: 'Digital Storage Oscilloscope (DSO)' },
      { value: 'Logic Analyzer / Protocol Analyzer', label: 'Logic Analyzer / Protocol Analyzer' },
      { value: 'Regulated DC Power Supply (RPS)', label: 'Regulated DC Power Supply (RPS)' },
      { value: 'Soldering Station & De-soldering Tool', label: 'Soldering Station & De-soldering Tool' },
      { value: 'Digital Multimeter (DMM)', label: 'Digital Multimeter (DMM)' },
      { value: 'Interfacing Card (ADC / DAC / Stepper / Traffic)', label: 'Interfacing Card (ADC / DAC / Stepper / Traffic)' },
    ],
  },
  {
    matches: (dept, stream) =>
      /electric vehicle|ev|battery|traction|energy storage/i.test(stream || ''),
    devices: [
      { value: 'EV Motor (BLDC/PMSM) & Controller Test Bench', label: 'EV Motor (BLDC/PMSM) & Controller Test Bench' },
      { value: 'Battery Management System (BMS) Test Rig', label: 'Battery Management System (BMS) Test Rig' },
      { value: 'Li-Ion Battery Pack Testing & Cycler Station', label: 'Li-Ion Battery Pack Testing & Cycler Station' },
      { value: 'EV AC/DC Fast Charging Station Setup', label: 'EV AC/DC Fast Charging Station Setup' },
      { value: 'Dyno / Dynamometer Load Test Rig', label: 'Dyno / Dynamometer Load Test Rig' },
      { value: 'Regenerative Braking Simulator Rig', label: 'Regenerative Braking Simulator Rig' },
      { value: 'Programmable High-Power DC Electronic Load', label: 'Programmable High-Power DC Electronic Load' },
      { value: 'Digital Storage Oscilloscope (DSO)', label: 'Digital Storage Oscilloscope (DSO)' },
    ],
  },
  {
    matches: (dept, stream) =>
      /robot|automation|mechatronic|autonomous|drone|uav|plc|scada/i.test(stream || '') ||
      /robot/i.test(dept || ''),
    devices: [
      { value: 'Robotic Arm / Articulated Manipulator', label: 'Robotic Arm / Articulated Manipulator' },
      { value: 'PLC (Programmable Logic Controller) Trainer Kit', label: 'PLC (Programmable Logic Controller) Trainer Kit' },
      { value: 'SCADA Workstation & HMI Touch Panel', label: 'SCADA Workstation & HMI Touch Panel' },
      { value: 'Pneumatic / Electro-Pneumatic Trainer Kit', label: 'Pneumatic / Electro-Pneumatic Trainer Kit' },
      { value: 'Hydraulic Valve & Cylinder Actuator Rig', label: 'Hydraulic Valve & Cylinder Actuator Rig' },
      { value: 'Servo / Stepper Motor Drive Module', label: 'Servo / Stepper Motor Drive Module' },
      { value: '3D Printer / Rapid Prototyping Machine', label: '3D Printer / Rapid Prototyping Machine' },
      { value: 'CNC Milling / Lathe Machine Interface', label: 'CNC Milling / Lathe Machine Interface' },
      { value: 'Autonomous AGV / Mobile Robot Platform', label: 'Autonomous AGV / Mobile Robot Platform' },
      { value: 'Drone / UAV Quadcopter Test Bench', label: 'Drone / UAV Quadcopter Test Bench' },
      { value: 'Proximity / Optical / Ultrasonic Sensor Rig', label: 'Proximity / Optical / Ultrasonic Sensor Rig' },
    ],
  },
  {
    matches: (dept, stream) =>
      /cad|cam|design|fea|modeling|prototyping/i.test(stream || ''),
    devices: [
      { value: 'High-Performance 3D CAD Workstation', label: 'High-Performance 3D CAD Workstation' },
      { value: 'Digitizer / Drawing Graphics Display Tablet', label: 'Digitizer / Drawing Graphics Display Tablet' },
      { value: '3D Scanner & Laser Measurement Tool', label: '3D Scanner & Laser Measurement Tool' },
      { value: 'Large Format Blueprint Plotter / Color Printer', label: 'Large Format Blueprint Plotter / Color Printer' },
      { value: 'CNC Simulation Controller Console', label: 'CNC Simulation Controller Console' },
      { value: '3D Printer / Rapid Prototyping Machine', label: '3D Printer / Rapid Prototyping Machine' },
    ],
  },
  {
    matches: (dept, stream) =>
      /animation|vfx|multimedia|film|audio|sound|graphic|game/i.test(stream || '') ||
      /multimedia|animation|media/i.test(dept || ''),
    devices: [
      { value: 'DSLR / 4K Cinema Camera & Camcorder', label: 'DSLR / 4K Cinema Camera & Camcorder' },
      { value: 'Studio Condenser Microphone & Preamp', label: 'Studio Condenser Microphone & Preamp' },
      { value: 'Audio Mixing Console & USB Audio Interface', label: 'Audio Mixing Console & USB Audio Interface' },
      { value: 'Studio Reference Monitor Speakers', label: 'Studio Reference Monitor Speakers' },
      { value: 'Wacom / Graphics Drawing Display Tablet', label: 'Wacom / Graphics Drawing Display Tablet' },
      { value: 'VR Headset (Meta Quest / HTC Vive)', label: 'VR Headset (Meta Quest / HTC Vive)' },
      { value: 'Chroma Key Green Screen Studio Lighting', label: 'Chroma Key Green Screen Studio Lighting' },
      { value: 'MIDI Keyboard & Music Synthesizer', label: 'MIDI Keyboard & Music Synthesizer' },
      { value: 'High-Performance Video Rendering Workstation', label: 'High-Performance Video Rendering Workstation' },
    ],
  },
  {
    matches: (dept, stream) =>
      /power system|high voltage|drives|power electronics|renewable|solar|grid/i.test(stream || ''),
    devices: [
      { value: 'Power Electronics (SCR / MOSFET / IGBT) Trainer', label: 'Power Electronics (SCR / MOSFET / IGBT) Trainer' },
      { value: 'Inverter / Converter / Chopper Rig', label: 'Inverter / Converter / Chopper Rig' },
      { value: '1-Phase / 3-Phase Auto-Transformer (Variac)', label: '1-Phase / 3-Phase Auto-Transformer (Variac)' },
      { value: 'Solar PV Emulator & Inverter Trainer', label: 'Solar PV Emulator & Inverter Trainer' },
      { value: 'Smart Grid & Energy Meter Test Bench', label: 'Smart Grid & Energy Meter Test Bench' },
      { value: 'High Voltage Testing Transformer Setup', label: 'High Voltage Testing Transformer Setup' },
      { value: 'Relay & Circuit Breaker (MCB / MCCB) Test Panel', label: 'Relay & Circuit Breaker (MCB / MCCB) Test Panel' },
      { value: 'Earth Resistance Tester / Megger Insulation Meter', label: 'Earth Resistance Tester / Megger Insulation Meter' },
    ],
  },
];

// Department default devices
const DEPARTMENT_DEFAULTS_MAP = {
  cse: [
    { value: 'CPU / Computer Workstation', label: 'CPU / Computer Workstation' },
    { value: 'Display Monitor', label: 'Display Monitor' },
    { value: 'Computer Keyboard', label: 'Computer Keyboard' },
    { value: 'Optical Mouse', label: 'Optical Mouse' },
    { value: 'LAN / Ethernet Cable', label: 'LAN / Ethernet Cable' },
    { value: 'HDMI / DisplayPort Cable', label: 'HDMI / DisplayPort Cable' },
    { value: 'Network Switch / Patch Panel', label: 'Network Switch / Patch Panel' },
    { value: 'Server Rack Mount / Dedicated Server', label: 'Server Rack Mount / Dedicated Server' },
    { value: 'Lab WiFi Access Point Router', label: 'Lab WiFi Access Point Router' },
    { value: 'Headphone / Audio Port', label: 'Headphone / Audio Port' },
    { value: 'High-Performance Deep Learning PC', label: 'High-Performance Deep Learning PC' },
  ],
  ece: [
    { value: 'Cathode Ray / Digital Oscilloscope (CRO / DSO)', label: 'Cathode Ray / Digital Oscilloscope (CRO / DSO)' },
    { value: 'Function / Signal Generator (AFG / RF)', label: 'Function / Signal Generator (AFG / RF)' },
    { value: 'Dual Regulated DC Power Supply (RPS)', label: 'Dual Regulated DC Power Supply (RPS)' },
    { value: 'Digital Multimeter (DMM)', label: 'Digital Multimeter (DMM)' },
    { value: 'Analog & Digital Breadboard Trainer Kit', label: 'Analog & Digital Breadboard Trainer Kit' },
    { value: 'Microprocessor (8085/8086) / Microcontroller (8051/ARM) Kit', label: 'Microprocessor / Microcontroller Trainer Kit' },
    { value: 'VLSI CAD Workstation & FPGA Board', label: 'VLSI CAD Workstation & FPGA Board' },
    { value: 'Spectrum Analyzer / Network Analyzer', label: 'Spectrum Analyzer / Network Analyzer' },
    { value: 'Soldering Station & SMD Rework Tool', label: 'Soldering Station & SMD Rework Tool' },
    { value: 'Frequency Counter & Timer Unit', label: 'Frequency Counter & Timer Unit' },
    { value: 'LCR Meter / Component Analyzer', label: 'LCR Meter / Component Analyzer' },
  ],
  eee: [
    { value: 'AC / DC Motor-Generator (MG) Set', label: 'AC / DC Motor-Generator (MG) Set' },
    { value: '1-Phase / 3-Phase Auto-Transformer (Variac)', label: '1-Phase / 3-Phase Auto-Transformer (Variac)' },
    { value: 'Rheostat / Variable Resistance Load Bank', label: 'Rheostat / Variable Resistance Load Bank' },
    { value: 'Resistive / Inductive / Capacitive Load Bank', label: 'Resistive / Inductive / Capacitive Load Bank' },
    { value: 'Digital / Analog Wattmeter / Ammeter / Voltmeter', label: 'Wattmeter / Ammeter / Voltmeter' },
    { value: 'Power Electronics (SCR / MOSFET / IGBT) Trainer', label: 'Power Electronics (SCR / MOSFET / IGBT) Trainer' },
    { value: 'Inverter / Converter / Chopper Rig', label: 'Inverter / Converter / Chopper Rig' },
    { value: 'Earth Resistance Tester / Megger Insulation Meter', label: 'Earth Resistance Tester / Megger Insulation Meter' },
    { value: 'Synchronous Alternator / 3-Phase Induction Motor', label: 'Synchronous Alternator / 3-Phase Induction Motor' },
    { value: 'Relay & Circuit Breaker (MCB / MCCB) Test Panel', label: 'Relay & Circuit Breaker Test Panel' },
    { value: 'High Voltage Testing Transformer Setup', label: 'High Voltage Testing Transformer Setup' },
    { value: 'EV Motor / Battery Management Test Rig', label: 'EV Motor / Battery Management Test Rig' },
  ],
  me: [
    { value: 'Universal Testing Machine (UTM) Digital Console', label: 'Universal Testing Machine (UTM) Digital Console' },
    { value: 'Computerized Engine Test Rig (IC Engine)', label: 'Computerized Engine Test Rig (IC Engine)' },
    { value: 'Refrigeration & AC (RAC) Test Rig', label: 'Refrigeration & AC (RAC) Test Rig' },
    { value: 'Pelton / Francis Turbine Test Setup', label: 'Pelton / Francis Turbine Test Setup' },
    { value: 'Centrifugal Pump Test Rig', label: 'Centrifugal Pump Test Rig' },
    { value: 'Bomb / Junker Calorimeter Apparatus', label: 'Bomb / Junker Calorimeter Apparatus' },
    { value: 'Heat Exchanger (Parallel / Counter Flow) Apparatus', label: 'Heat Exchanger (Parallel / Counter Flow) Apparatus' },
    { value: 'High-Performance 3D CAD Workstation', label: 'High-Performance 3D CAD Workstation' },
    { value: '3D Printer / Rapid Prototyping Machine', label: '3D Printer / Rapid Prototyping Machine' },
    { value: 'CNC Milling / Lathe Machine Interface', label: 'CNC Milling / Lathe Machine Interface' },
    { value: 'Digital Tachometer & Stroboscope', label: 'Digital Tachometer & Stroboscope' },
  ],
  ce: [
    { value: 'Universal Testing Machine (UTM) Digital Console', label: 'Universal Testing Machine (UTM) Digital Console' },
    { value: 'Compression Testing Machine (CTM)', label: 'Compression Testing Machine (CTM)' },
    { value: 'Digital Sieve Shaker & Vibrator', label: 'Digital Sieve Shaker & Vibrator' },
    { value: 'Electronic Precision Analytical Balance', label: 'Electronic Precision Analytical Balance' },
    { value: 'Soil Direct Shear / Triaxial Apparatus', label: 'Soil Direct Shear / Triaxial Apparatus' },
    { value: 'Concrete Rebound Hammer & Ultrasonic Pulse Tester', label: 'Concrete Rebound Hammer & Ultrasonic Pulse Tester' },
    { value: 'Electronic Total Station (Digital Theodolite)', label: 'Electronic Total Station (Digital Theodolite)' },
    { value: 'Auto Level / Digital Level Device', label: 'Auto Level / Digital Level Device' },
    { value: 'Handheld & Differential GPS (DGPS) Receiver', label: 'Handheld & Differential GPS (DGPS) Receiver' },
    { value: 'Laser Distance Meter & Rangefinder', label: 'Laser Distance Meter & Rangefinder' },
    { value: 'GIS Workstation & Spatial Plotter', label: 'GIS Workstation & Spatial Plotter' },
  ],
  pharmacy: [
    { value: 'UV-Visible Spectrophotometer', label: 'UV-Visible Spectrophotometer' },
    { value: 'Digital pH / Ion Meter', label: 'Digital pH / Ion Meter' },
    { value: 'HPLC / Chromatography System Console', label: 'HPLC / Chromatography System Console' },
    { value: 'Tablet Dissolution & Disintegration Tester', label: 'Tablet Dissolution & Disintegration Tester' },
    { value: 'Digital Analytical Electronic Balance', label: 'Digital Analytical Electronic Balance' },
    { value: 'Hot Plate Magnetic Stirrer', label: 'Hot Plate Magnetic Stirrer' },
    { value: 'Rotary Vacuum Evaporator', label: 'Rotary Vacuum Evaporator' },
    { value: 'Laminar Air Flow / Biosafety Cabinet', label: 'Laminar Air Flow / Biosafety Cabinet' },
    { value: 'Digital Melting Point Apparatus', label: 'Digital Melting Point Apparatus' },
  ],
  biotech: [
    { value: 'PCR (Thermal Cycler) Machine', label: 'PCR (Thermal Cycler) Machine' },
    { value: 'Gel Electrophoresis Power Supply Unit', label: 'Gel Electrophoresis Power Supply Unit' },
    { value: 'UV Gel Transilluminator & Gel Doc System', label: 'UV Gel Transilluminator & Gel Doc System' },
    { value: 'High-Speed Refrigerated Micro-Centrifuge', label: 'High-Speed Refrigerated Micro-Centrifuge' },
    { value: 'Compound Trinocular Research Microscope', label: 'Compound Trinocular Research Microscope' },
    { value: 'Autoclave / Bio-Fermenter Unit', label: 'Autoclave / Bio-Fermenter Unit' },
    { value: 'BOD / Orbital Shaking Incubator', label: 'BOD / Orbital Shaking Incubator' },
    { value: 'Laminar Air Flow Hood / Biosafety Cabinet', label: 'Laminar Air Flow Hood / Biosafety Cabinet' },
  ],
  chemical: [
    { value: 'Fractional Distillation Column Unit', label: 'Fractional Distillation Column Unit' },
    { value: 'Packed Bed & Fluidized Bed Reactor Setup', label: 'Packed Bed & Fluidized Bed Reactor Setup' },
    { value: 'Heat Exchanger (Shell & Tube / Plate)', label: 'Heat Exchanger (Shell & Tube / Plate)' },
    { value: 'Liquid-Liquid Extraction Column', label: 'Liquid-Liquid Extraction Column' },
    { value: 'Rotary Vacuum Evaporator', label: 'Rotary Vacuum Evaporator' },
    { value: 'Digital pH & Conductivity Meter', label: 'Digital pH & Conductivity Meter' },
    { value: 'Gas Chromatography (GC) Analyzer', label: 'Gas Chromatography (GC) Analyzer' },
  ],
  biomedical: [
    { value: 'ECG / EKG Patient Simulator & Monitor', label: 'ECG / EKG Patient Simulator & Monitor' },
    { value: 'Digital Pulse Oximeter & Multi-Para Patient Monitor', label: 'Digital Pulse Oximeter & Multi-Para Patient Monitor' },
    { value: 'EEG / EMG Biopotential Signal Acquisition Kit', label: 'EEG / EMG Biopotential Signal Acquisition Kit' },
    { value: 'Defibrillator & Pacemaker Analyzer', label: 'Defibrillator & Pacemaker Analyzer' },
    { value: 'Ultrasound Scanner & Doppler Probe Rig', label: 'Ultrasound Scanner & Doppler Probe Rig' },
    { value: 'Medical Spectrophotometer & Colorimeter', label: 'Medical Spectrophotometer & Colorimeter' },
    { value: 'Spirometer & Respiratory Gas Analyzer', label: 'Spirometer & Respiratory Gas Analyzer' },
  ],
  aerospace: [
    { value: 'Subsonic / Supersonic Wind Tunnel Test Setup', label: 'Subsonic / Supersonic Wind Tunnel Test Setup' },
    { value: 'Aircraft Propulsion & Gas Turbine Test Bench', label: 'Aircraft Propulsion & Gas Turbine Test Bench' },
    { value: 'Flight Simulator Control Console & Avionics Trainer', label: 'Flight Simulator Control Console & Avionics Trainer' },
    { value: 'Gyroscope & Attitude Heading Indicator Test Rig', label: 'Gyroscope & Attitude Heading Indicator Test Rig' },
    { value: 'Drone / UAV Flight Controller Test Setup', label: 'Drone / UAV Flight Controller Test Setup' },
  ],
  physics: [
    { value: 'He-Ne / Diode Laser Source & Optical Rail', label: 'He-Ne / Diode Laser Source & Optical Rail' },
    { value: 'Michelson Interferometer Optical Bench', label: 'Michelson Interferometer Optical Bench' },
    { value: 'Hall Effect & Four-Probe Resistivity Setup', label: 'Hall Effect & Four-Probe Resistivity Setup' },
    { value: 'Spectrometer with Sodium / Mercury Arc Lamp', label: 'Spectrometer with Sodium / Mercury Arc Lamp' },
    { value: 'Solar Cell Characteristic Trainer Kit', label: 'Solar Cell Characteristic Trainer Kit' },
    { value: 'Planck Constant / Photoelectric Effect Apparatus', label: 'Planck Constant / Photoelectric Effect Apparatus' },
  ],
};

export function getDevicesForDepartmentAndStream(deptName, streamName) {
  const deptStr = (deptName || '').toLowerCase();
  const streamStr = (streamName || '').toLowerCase();

  const matchedDevices = [];

  for (const streamRule of STREAM_KEYWORD_DEVICES_MAP) {
    if (streamRule.matches(deptStr, streamStr)) {
      matchedDevices.push(...streamRule.devices);
    }
  }

  if (/biomedical|medical electronics/i.test(deptStr)) {
    matchedDevices.push(...DEPARTMENT_DEFAULTS_MAP.biomedical);
  } else if (/biotech|genetic|biology/i.test(deptStr)) {
    matchedDevices.push(...DEPARTMENT_DEFAULTS_MAP.biotech);
  } else if (/chemical/i.test(deptStr)) {
    matchedDevices.push(...DEPARTMENT_DEFAULTS_MAP.chemical);
  } else if (/pharmacy|\bpharm\b/i.test(deptStr)) {
    matchedDevices.push(...DEPARTMENT_DEFAULTS_MAP.pharmacy);
  } else if (/aerospace|aeronautical/i.test(deptStr)) {
    matchedDevices.push(...DEPARTMENT_DEFAULTS_MAP.aerospace);
  } else if (/physics|basic sciences|optics/i.test(deptStr)) {
    matchedDevices.push(...DEPARTMENT_DEFAULTS_MAP.physics);
  } else if (/multimedia|animation|media sciences/i.test(deptStr)) {
    matchedDevices.push(...DEPARTMENT_DEFAULTS_MAP.cse);
  } else if (/robotics|automation/i.test(deptStr)) {
    matchedDevices.push(...DEPARTMENT_DEFAULTS_MAP.me);
  } else if (/civil|\bce\b|structural/i.test(deptStr)) {
    matchedDevices.push(...DEPARTMENT_DEFAULTS_MAP.ce);
  } else if (/mechanical|\bme\b|automobile|production/i.test(deptStr)) {
    matchedDevices.push(...DEPARTMENT_DEFAULTS_MAP.me);
  } else if (/instrumentation|\beie\b|\bice\b/i.test(deptStr)) {
    matchedDevices.push(...DEPARTMENT_DEFAULTS_MAP.ece);
  } else if (/communication|\bece\b|telecom/i.test(deptStr)) {
    matchedDevices.push(...DEPARTMENT_DEFAULTS_MAP.ece);
  } else if (/electrical|\beee\b|\bee\b/i.test(deptStr)) {
    matchedDevices.push(...DEPARTMENT_DEFAULTS_MAP.eee);
  } else if (/computer|information tech|\bcse\b|\bit\b|\bbca\b|\bmca\b/i.test(deptStr)) {
    matchedDevices.push(...DEPARTMENT_DEFAULTS_MAP.cse);
  }

  if (matchedDevices.length === 0) {
    matchedDevices.push(
      ...DEPARTMENT_DEFAULTS_MAP.cse,
      ...DEPARTMENT_DEFAULTS_MAP.ece,
      ...DEPARTMENT_DEFAULTS_MAP.me
    );
  }

  const seen = new Set();
  const uniqueDevices = [];
  for (const item of matchedDevices) {
    if (!seen.has(item.value)) {
      seen.add(item.value);
      uniqueDevices.push(item);
    }
  }

  return {
    groups: [
      {
        label: 'Branch & laboratory equipment',
        options: uniqueDevices,
      },
      {
        label: 'Common room & power facilities',
        options: COMMON_LAB_FACILITIES,
      },
    ],
    otherOption: { value: 'OTHER_DEVICE', label: 'Other equipment / device (specify manually)' },
  };
}

export const YEAR_SEMESTER_OPTIONS = [
  { value: '1st Year / Sem 1', label: '1st Year — Semester 1' },
  { value: '1st Year / Sem 2', label: '1st Year — Semester 2' },
  { value: '2nd Year / Sem 3', label: '2nd Year — Semester 3' },
  { value: '2nd Year / Sem 4', label: '2nd Year — Semester 4' },
  { value: '3rd Year / Sem 5', label: '3rd Year — Semester 5' },
  { value: '3rd Year / Sem 6', label: '3rd Year — Semester 6' },
  { value: '4th Year / Sem 7', label: '4th Year — Semester 7' },
  { value: '4th Year / Sem 8', label: '4th Year — Semester 8' },
  { value: 'Postgraduate / PhD', label: 'Postgraduate / Research Scholar' },
];
