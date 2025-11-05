import { PhysicsComponent, PhysicsCategory } from '@/types/physicsComponent';

export const physicsComponents: PhysicsComponent[] = [
  // Forces
  {
    id: 'gravity',
    name: 'Gravity',
    category: 'forces',
    symbol: 'g',
    description: 'Universal force of attraction between objects with mass',
    properties: [
      { name: 'Acceleration', defaultValue: 9.81, min: 0, max: 20, step: 0.1, unit: 'm/s²' },
      { name: 'Mass', defaultValue: 1, min: 0.1, max: 100, step: 0.1, unit: 'kg' }
    ],
    applications: ['Free fall', 'Orbital mechanics', 'Weight calculation'],
    formulas: ['F = m × g', 'F = G(m₁m₂)/r²'],
    units: 'N (Newtons)'
  },
  {
    id: 'friction',
    name: 'Friction',
    category: 'forces',
    symbol: 'f',
    description: 'Resistance force opposing motion between surfaces',
    properties: [
      { name: 'Coefficient', defaultValue: 0.5, min: 0, max: 2, step: 0.01, unit: 'μ' },
      { name: 'Normal Force', defaultValue: 10, min: 0, max: 100, step: 1, unit: 'N' }
    ],
    applications: ['Sliding objects', 'Braking systems', 'Traction'],
    formulas: ['f = μ × N'],
    units: 'N (Newtons)'
  },
  {
    id: 'tension',
    name: 'Tension',
    category: 'forces',
    description: 'Pulling force transmitted through a string, cable, or chain',
    properties: [
      { name: 'Force', defaultValue: 50, min: 0, max: 1000, step: 10, unit: 'N' },
      { name: 'Angle', defaultValue: 45, min: 0, max: 90, step: 5, unit: '°' }
    ],
    applications: ['Pulley systems', 'Suspension bridges', 'Elevators'],
    formulas: ['T = m × g / cos(θ)'],
    units: 'N (Newtons)'
  },
  
  // Energy
  {
    id: 'kinetic',
    name: 'Kinetic Energy',
    category: 'energy',
    symbol: 'KE',
    description: 'Energy of motion possessed by moving objects',
    properties: [
      { name: 'Mass', defaultValue: 1, min: 0.1, max: 100, step: 0.1, unit: 'kg' },
      { name: 'Velocity', defaultValue: 10, min: 0, max: 100, step: 1, unit: 'm/s' }
    ],
    applications: ['Moving vehicles', 'Collisions', 'Wind turbines'],
    formulas: ['KE = ½mv²'],
    units: 'J (Joules)'
  },
  {
    id: 'potential',
    name: 'Potential Energy',
    category: 'energy',
    symbol: 'PE',
    description: 'Stored energy due to position or configuration',
    properties: [
      { name: 'Mass', defaultValue: 1, min: 0.1, max: 100, step: 0.1, unit: 'kg' },
      { name: 'Height', defaultValue: 10, min: 0, max: 100, step: 1, unit: 'm' }
    ],
    applications: ['Hydroelectric dams', 'Roller coasters', 'Springs'],
    formulas: ['PE = mgh'],
    units: 'J (Joules)'
  },
  {
    id: 'thermal',
    name: 'Thermal Energy',
    category: 'energy',
    description: 'Internal energy from particle motion and vibration',
    properties: [
      { name: 'Temperature', defaultValue: 25, min: -273, max: 1000, step: 1, unit: '°C' },
      { name: 'Mass', defaultValue: 1, min: 0.1, max: 100, step: 0.1, unit: 'kg' }
    ],
    applications: ['Heating systems', 'Engines', 'Thermal expansion'],
    formulas: ['Q = mcΔT'],
    units: 'J (Joules)'
  },
  {
    id: 'heat',
    name: 'Heat',
    category: 'thermodynamics',
    symbol: 'Q',
    description: 'Transfer of thermal energy between systems',
    properties: [
      { name: 'Temperature', defaultValue: 100, min: 0, max: 1000, step: 10, unit: '°C' }
    ],
    applications: ['Cooking', 'Phase changes', 'Chemical reactions'],
    formulas: ['Q = mcΔT'],
    units: 'J (Joules)'
  },
  {
    id: 'neutron',
    name: 'Neutron',
    category: 'forces',
    description: 'Neutral subatomic particle used in nuclear reactions',
    properties: [
      { name: 'Energy', defaultValue: 1, min: 0, max: 100, step: 1, unit: 'MeV' }
    ],
    applications: ['Nuclear fission', 'Neutron scattering', 'Nuclear reactors'],
    formulas: ['E = mc²'],
    units: 'MeV'
  },
  
  // Motion
  {
    id: 'velocity',
    name: 'Velocity',
    category: 'motion',
    symbol: 'v',
    description: 'Rate of change of position with direction',
    properties: [
      { name: 'Speed', defaultValue: 10, min: 0, max: 100, step: 1, unit: 'm/s' },
      { name: 'Direction', defaultValue: 0, min: 0, max: 360, step: 1, unit: '°' }
    ],
    applications: ['Vehicle motion', 'Projectiles', 'Navigation'],
    formulas: ['v = Δx/Δt', 'v = u + at'],
    units: 'm/s'
  },
  {
    id: 'acceleration',
    name: 'Acceleration',
    category: 'motion',
    symbol: 'a',
    description: 'Rate of change of velocity',
    properties: [
      { name: 'Initial Velocity', defaultValue: 0, min: 0, max: 100, step: 1, unit: 'm/s' },
      { name: 'Final Velocity', defaultValue: 20, min: 0, max: 100, step: 1, unit: 'm/s' },
      { name: 'Time', defaultValue: 2, min: 0.1, max: 10, step: 0.1, unit: 's' }
    ],
    applications: ['Braking', 'Rocket launch', 'Free fall'],
    formulas: ['a = Δv/Δt', 's = ut + ½at²'],
    units: 'm/s²'
  },
  {
    id: 'momentum',
    name: 'Momentum',
    category: 'motion',
    symbol: 'p',
    description: 'Quantity of motion of a moving object',
    properties: [
      { name: 'Mass', defaultValue: 1, min: 0.1, max: 100, step: 0.1, unit: 'kg' },
      { name: 'Velocity', defaultValue: 10, min: 0, max: 100, step: 1, unit: 'm/s' }
    ],
    applications: ['Collisions', 'Impulse', 'Conservation laws'],
    formulas: ['p = mv', 'Impulse = Δp'],
    units: 'kg·m/s'
  },
  
  // Circuits
  {
    id: 'resistor',
    name: 'Resistor',
    category: 'circuits',
    symbol: 'R',
    description: 'Component that opposes current flow',
    properties: [
      { name: 'Resistance', defaultValue: 100, min: 1, max: 10000, step: 10, unit: 'Ω' },
      { name: 'Voltage', defaultValue: 5, min: 0, max: 50, step: 0.5, unit: 'V' }
    ],
    applications: ['Current limiting', 'Voltage dividers', 'LED circuits'],
    formulas: ['V = IR', 'P = I²R'],
    units: 'Ω (Ohms)'
  },
  {
    id: 'capacitor',
    name: 'Capacitor',
    category: 'circuits',
    symbol: 'C',
    description: 'Component that stores electrical energy',
    properties: [
      { name: 'Capacitance', defaultValue: 100, min: 1, max: 10000, step: 10, unit: 'μF' },
      { name: 'Voltage', defaultValue: 12, min: 0, max: 50, step: 1, unit: 'V' }
    ],
    applications: ['Energy storage', 'Filtering', 'Timing circuits'],
    formulas: ['Q = CV', 'E = ½CV²'],
    units: 'F (Farads)'
  },
  {
    id: 'inductor',
    name: 'Inductor',
    category: 'circuits',
    symbol: 'L',
    description: 'Component that stores energy in magnetic field',
    properties: [
      { name: 'Inductance', defaultValue: 10, min: 1, max: 1000, step: 1, unit: 'mH' },
      { name: 'Current', defaultValue: 1, min: 0, max: 10, step: 0.1, unit: 'A' }
    ],
    applications: ['Transformers', 'Filters', 'Energy storage'],
    formulas: ['V = L(dI/dt)', 'E = ½LI²'],
    units: 'H (Henry)'
  },
  
  // Electromagnetism
  {
    id: 'magnetic-field',
    name: 'Magnetic Field',
    category: 'electromagnetism',
    symbol: 'B',
    description: 'Field produced by moving electric charges',
    properties: [
      { name: 'Field Strength', defaultValue: 1, min: 0, max: 10, step: 0.1, unit: 'T' },
      { name: 'Current', defaultValue: 5, min: 0, max: 20, step: 0.5, unit: 'A' }
    ],
    applications: ['Motors', 'Generators', 'MRI machines'],
    formulas: ['F = qvB sin(θ)', 'B = μ₀I/2πr'],
    units: 'T (Tesla)'
  },
  {
    id: 'electric-field',
    name: 'Electric Field',
    category: 'electromagnetism',
    symbol: 'E',
    description: 'Field produced by electric charges',
    properties: [
      { name: 'Field Strength', defaultValue: 1000, min: 0, max: 100000, step: 100, unit: 'V/m' },
      { name: 'Distance', defaultValue: 0.1, min: 0.01, max: 10, step: 0.01, unit: 'm' }
    ],
    applications: ['Capacitors', 'Van de Graaff generator', 'Lightning'],
    formulas: ['E = F/q', 'E = kQ/r²'],
    units: 'V/m or N/C'
  },
  
  // Optics
  {
    id: 'lens',
    name: 'Lens',
    category: 'optics',
    description: 'Optical device that refracts light',
    properties: [
      { name: 'Focal Length', defaultValue: 10, min: 1, max: 100, step: 1, unit: 'cm' },
      { name: 'Object Distance', defaultValue: 20, min: 1, max: 200, step: 1, unit: 'cm' }
    ],
    applications: ['Cameras', 'Eyeglasses', 'Microscopes'],
    formulas: ['1/f = 1/u + 1/v', 'M = v/u'],
    units: 'cm or m'
  },
  {
    id: 'mirror',
    name: 'Mirror',
    category: 'optics',
    description: 'Surface that reflects light',
    properties: [
      { name: 'Radius', defaultValue: 20, min: 1, max: 100, step: 1, unit: 'cm' },
      { name: 'Object Distance', defaultValue: 30, min: 1, max: 200, step: 1, unit: 'cm' }
    ],
    applications: ['Telescopes', 'Solar concentrators', 'Periscopes'],
    formulas: ['f = R/2', '1/f = 1/u + 1/v'],
    units: 'cm or m'
  },
  
  // Thermodynamics
  {
    id: 'pressure',
    name: 'Pressure',
    category: 'thermodynamics',
    symbol: 'P',
    description: 'Force per unit area',
    properties: [
      { name: 'Force', defaultValue: 100, min: 0, max: 1000, step: 10, unit: 'N' },
      { name: 'Area', defaultValue: 0.1, min: 0.01, max: 10, step: 0.01, unit: 'm²' }
    ],
    applications: ['Gas laws', 'Hydraulics', 'Weather systems'],
    formulas: ['P = F/A', 'PV = nRT'],
    units: 'Pa (Pascal)'
  },
  {
    id: 'temperature',
    name: 'Temperature',
    category: 'thermodynamics',
    symbol: 'T',
    description: 'Measure of average kinetic energy of particles',
    properties: [
      { name: 'Celsius', defaultValue: 25, min: -273, max: 1000, step: 1, unit: '°C' },
      { name: 'Volume', defaultValue: 1, min: 0.1, max: 10, step: 0.1, unit: 'L' }
    ],
    applications: ['Heat engines', 'Phase changes', 'Climate control'],
    formulas: ['K = °C + 273.15', 'Q = mcΔT'],
    units: 'K, °C, °F'
  },
  {
    id: 'heat',
    name: 'Heat',
    category: 'thermodynamics',
    symbol: 'Q',
    description: 'Energy transfer due to temperature difference',
    properties: [
      { name: 'Energy', defaultValue: 1000, min: 0, max: 100000, step: 100, unit: 'J' },
      { name: 'Time', defaultValue: 10, min: 0.1, max: 100, step: 0.1, unit: 's' }
    ],
    applications: ['Cooking', 'Heating systems', 'Engines', 'Climate control'],
    formulas: ['Q = mcΔT', 'Q = mL'],
    units: 'J (Joules)'
  },
  
  // Additional Forces
  {
    id: 'normal-force',
    name: 'Normal Force',
    category: 'forces',
    symbol: 'N',
    description: 'Support force perpendicular to surface',
    properties: [
      { name: 'Weight', defaultValue: 100, min: 0, max: 1000, step: 10, unit: 'N' },
      { name: 'Angle', defaultValue: 0, min: 0, max: 90, step: 5, unit: '°' }
    ],
    applications: ['Friction calculations', 'Inclined planes', 'Support structures'],
    formulas: ['N = mg cos(θ)', 'N = W - F'],
    units: 'N (Newtons)'
  },
  {
    id: 'centripetal',
    name: 'Centripetal Force',
    category: 'forces',
    description: 'Force directing object toward center of circular path',
    properties: [
      { name: 'Mass', defaultValue: 1, min: 0.1, max: 100, step: 0.1, unit: 'kg' },
      { name: 'Velocity', defaultValue: 10, min: 0, max: 100, step: 1, unit: 'm/s' },
      { name: 'Radius', defaultValue: 5, min: 0.1, max: 50, step: 0.1, unit: 'm' }
    ],
    applications: ['Circular motion', 'Orbits', 'Amusement rides'],
    formulas: ['F = mv²/r', 'F = mω²r'],
    units: 'N (Newtons)'
  },
  
  // Additional Energy
  {
    id: 'elastic',
    name: 'Elastic Energy',
    category: 'energy',
    description: 'Stored energy in stretched or compressed objects',
    properties: [
      { name: 'Spring Constant', defaultValue: 100, min: 1, max: 10000, step: 10, unit: 'N/m' },
      { name: 'Displacement', defaultValue: 0.1, min: 0, max: 2, step: 0.01, unit: 'm' }
    ],
    applications: ['Springs', 'Bungee jumping', 'Shock absorbers'],
    formulas: ['E = ½kx²', 'F = -kx'],
    units: 'J (Joules)'
  },
  {
    id: 'sound',
    name: 'Sound Energy',
    category: 'energy',
    description: 'Energy carried by sound waves',
    properties: [
      { name: 'Intensity', defaultValue: 60, min: 0, max: 140, step: 1, unit: 'dB' },
      { name: 'Frequency', defaultValue: 440, min: 20, max: 20000, step: 10, unit: 'Hz' }
    ],
    applications: ['Acoustics', 'Music', 'Sonar', 'Medical ultrasound'],
    formulas: ['I = P/A', 'β = 10 log(I/I₀)'],
    units: 'J (Joules)'
  },
  
  // Additional Circuits
  {
    id: 'battery',
    name: 'Battery',
    category: 'circuits',
    symbol: 'V',
    description: 'Source of electrical energy',
    properties: [
      { name: 'Voltage', defaultValue: 9, min: 1.5, max: 24, step: 1.5, unit: 'V' },
      { name: 'Capacity', defaultValue: 1000, min: 100, max: 10000, step: 100, unit: 'mAh' }
    ],
    applications: ['Power source', 'Portable devices', 'Electric vehicles'],
    formulas: ['E = VIt', 'P = VI'],
    units: 'V (Volts)'
  },
  {
    id: 'led',
    name: 'LED',
    category: 'circuits',
    description: 'Light-emitting diode',
    properties: [
      { name: 'Forward Voltage', defaultValue: 2, min: 1.5, max: 4, step: 0.1, unit: 'V' },
      { name: 'Current', defaultValue: 20, min: 1, max: 100, step: 1, unit: 'mA' }
    ],
    applications: ['Lighting', 'Displays', 'Indicators', 'Communications'],
    formulas: ['R = (Vs - Vf)/I', 'P = VI'],
    units: 'V/A'
  },
  
  // Additional Optics
  {
    id: 'prism',
    name: 'Prism',
    category: 'optics',
    description: 'Transparent object that disperses light',
    properties: [
      { name: 'Refractive Index', defaultValue: 1.5, min: 1, max: 3, step: 0.1, unit: 'n' },
      { name: 'Angle', defaultValue: 60, min: 30, max: 90, step: 5, unit: '°' }
    ],
    applications: ['Spectroscopy', 'Dispersion', 'Light separation'],
    formulas: ['n = sin(A+δ)/sin(A/2)', 'δ = (n-1)A'],
    units: 'degrees'
  },
  {
    id: 'diffraction',
    name: 'Diffraction Grating',
    category: 'optics',
    description: 'Device with many slits for light interference',
    properties: [
      { name: 'Slit Spacing', defaultValue: 1, min: 0.1, max: 10, step: 0.1, unit: 'μm' },
      { name: 'Wavelength', defaultValue: 550, min: 400, max: 700, step: 10, unit: 'nm' }
    ],
    applications: ['Spectroscopy', 'Wavelength measurement', 'Optical sensors'],
    formulas: ['d sin(θ) = mλ', 'm = 0, ±1, ±2...'],
    units: 'nm/μm'
  },
  
  // Additional Motion
  {
    id: 'displacement',
    name: 'Displacement',
    category: 'motion',
    symbol: 's',
    description: 'Change in position with direction',
    properties: [
      { name: 'Initial Position', defaultValue: 0, min: -100, max: 100, step: 1, unit: 'm' },
      { name: 'Final Position', defaultValue: 10, min: -100, max: 100, step: 1, unit: 'm' }
    ],
    applications: ['Position tracking', 'Navigation', 'Kinematics'],
    formulas: ['s = v × t', 's = ut + ½at²'],
    units: 'm (meters)'
  },
  {
    id: 'angular-momentum',
    name: 'Angular Momentum',
    category: 'motion',
    symbol: 'L',
    description: 'Rotational momentum of spinning objects',
    properties: [
      { name: 'Moment of Inertia', defaultValue: 1, min: 0.1, max: 100, step: 0.1, unit: 'kg·m²' },
      { name: 'Angular Velocity', defaultValue: 10, min: 0, max: 100, step: 1, unit: 'rad/s' }
    ],
    applications: ['Gyroscopes', 'Figure skating', 'Planetary motion'],
    formulas: ['L = Iω', 'L = r × p'],
    units: 'kg·m²/s'
  },
  
  // Electromagnetism additions
  {
    id: 'electricity',
    name: 'Electricity',
    category: 'electromagnetism',
    symbol: 'I',
    description: 'Flow of electric charge',
    properties: [
      { name: 'Current', defaultValue: 1, min: 0, max: 20, step: 0.1, unit: 'A' },
      { name: 'Voltage', defaultValue: 12, min: 0, max: 240, step: 1, unit: 'V' }
    ],
    applications: ['Power transmission', 'Electronics', 'Motors', 'Heating'],
    formulas: ['I = V/R', 'P = VI'],
    units: 'A (Amperes)'
  },
  {
    id: 'magnetism',
    name: 'Magnetism',
    category: 'electromagnetism',
    description: 'Force produced by magnets and currents',
    properties: [
      { name: 'Pole Strength', defaultValue: 1, min: 0, max: 10, step: 0.1, unit: 'A·m' },
      { name: 'Distance', defaultValue: 0.1, min: 0.01, max: 10, step: 0.01, unit: 'm' }
    ],
    applications: ['Motors', 'Generators', 'Magnetic storage', 'MRI'],
    formulas: ['F = qvB', 'B = μ₀I/2πr'],
    units: 'T (Tesla)'
  },
  {
    id: 'electromagnetic-wave',
    name: 'Electromagnetic Wave',
    category: 'electromagnetism',
    description: 'Wave of electric and magnetic fields',
    properties: [
      { name: 'Frequency', defaultValue: 500, min: 1, max: 10000, step: 10, unit: 'THz' },
      { name: 'Wavelength', defaultValue: 600, min: 1, max: 10000, step: 10, unit: 'nm' }
    ],
    applications: ['Light', 'Radio', 'X-rays', 'Communications'],
    formulas: ['c = λf', 'E = hf'],
    units: 'Hz/m'
  },
  {
    id: 'light',
    name: 'Light',
    category: 'optics',
    description: 'Visible electromagnetic radiation',
    properties: [
      { name: 'Intensity', defaultValue: 1000, min: 0, max: 100000, step: 100, unit: 'lux' },
      { name: 'Wavelength', defaultValue: 550, min: 380, max: 750, step: 10, unit: 'nm' }
    ],
    applications: ['Vision', 'Photosynthesis', 'Photography', 'Solar energy'],
    formulas: ['E = hc/λ', 'I = P/A'],
    units: 'lux/nm'
  },
  {
    id: 'neutron',
    name: 'Neutron',
    category: 'forces',
    description: 'Neutral subatomic particle in nucleus',
    properties: [
      { name: 'Energy', defaultValue: 1, min: 0, max: 100, step: 0.1, unit: 'MeV' },
      { name: 'Count', defaultValue: 1, min: 1, max: 1000, step: 1, unit: 'particles' }
    ],
    applications: ['Nuclear fission', 'Radiation therapy', 'Research'],
    formulas: ['E = mc²', 'KE = ½mv²'],
    units: 'MeV'
  },
  {
    id: 'cold',
    name: 'Cold',
    category: 'thermodynamics',
    description: 'Absence of heat energy',
    properties: [
      { name: 'Temperature', defaultValue: -20, min: -273, max: 0, step: 1, unit: '°C' }
    ],
    applications: ['Refrigeration', 'Cryogenics', 'Food preservation'],
    formulas: ['Q = mcΔT', 'COP = Q/W'],
    units: '°C'
  }
];

export const searchPhysicsComponents = (query: string, category?: PhysicsCategory): PhysicsComponent[] => {
  const lowerQuery = query.toLowerCase();
  return physicsComponents.filter(component => {
    const matchesQuery = component.name.toLowerCase().includes(lowerQuery) ||
                        component.description.toLowerCase().includes(lowerQuery) ||
                        component.symbol?.toLowerCase().includes(lowerQuery);
    const matchesCategory = !category || component.category === category;
    return matchesQuery && matchesCategory;
  });
};

export const getPhysicsComponentById = (id: string): PhysicsComponent | undefined => {
  return physicsComponents.find(component => component.id === id);
};

export const getComponentsByCategory = (category: PhysicsCategory): PhysicsComponent[] => {
  return physicsComponents.filter(component => component.category === category);
};
