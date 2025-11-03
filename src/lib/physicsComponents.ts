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
