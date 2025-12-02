import { PhysicsComponent, PhysicsCategory } from '@/types/physicsComponent';

export const physicsComponents: PhysicsComponent[] = [
  // ==================== FORCES ====================
  {
    id: 'gravity', name: 'Gravity', category: 'forces', symbol: 'g',
    description: 'Universal force of attraction between objects with mass',
    properties: [
      { name: 'Acceleration', defaultValue: 9.81, min: 0, max: 20, step: 0.1, unit: 'm/s²' },
      { name: 'Mass', defaultValue: 1, min: 0.1, max: 100, step: 0.1, unit: 'kg' }
    ],
    applications: ['Free fall', 'Orbital mechanics', 'Weight calculation', 'Tides'],
    formulas: ['F = m × g', 'F = G(m₁m₂)/r²', 'g = GM/r²'], units: 'N (Newtons)'
  },
  {
    id: 'friction', name: 'Friction', category: 'forces', symbol: 'f',
    description: 'Resistance force opposing motion between surfaces',
    properties: [
      { name: 'Coefficient', defaultValue: 0.5, min: 0, max: 2, step: 0.01, unit: 'μ' },
      { name: 'Normal Force', defaultValue: 10, min: 0, max: 100, step: 1, unit: 'N' }
    ],
    applications: ['Braking systems', 'Walking', 'Traction', 'Wear and tear'],
    formulas: ['f = μ × N', 'f_kinetic < f_static'], units: 'N (Newtons)'
  },
  {
    id: 'tension', name: 'Tension', category: 'forces',
    description: 'Pulling force transmitted through a string, cable, or chain',
    properties: [
      { name: 'Force', defaultValue: 50, min: 0, max: 1000, step: 10, unit: 'N' },
      { name: 'Angle', defaultValue: 45, min: 0, max: 90, step: 5, unit: '°' }
    ],
    applications: ['Pulley systems', 'Suspension bridges', 'Elevators', 'Cranes'],
    formulas: ['T = m × g / cos(θ)', 'T₁ + T₂ = W'], units: 'N (Newtons)'
  },
  {
    id: 'normal-force', name: 'Normal Force', category: 'forces', symbol: 'N',
    description: 'Support force perpendicular to surface',
    properties: [
      { name: 'Weight', defaultValue: 100, min: 0, max: 1000, step: 10, unit: 'N' },
      { name: 'Angle', defaultValue: 0, min: 0, max: 90, step: 5, unit: '°' }
    ],
    applications: ['Friction calculations', 'Inclined planes', 'Support structures'],
    formulas: ['N = mg cos(θ)', 'N = W - F'], units: 'N (Newtons)'
  },
  {
    id: 'centripetal', name: 'Centripetal Force', category: 'forces',
    description: 'Force directing object toward center of circular path',
    properties: [
      { name: 'Mass', defaultValue: 1, min: 0.1, max: 100, step: 0.1, unit: 'kg' },
      { name: 'Velocity', defaultValue: 10, min: 0, max: 100, step: 1, unit: 'm/s' },
      { name: 'Radius', defaultValue: 5, min: 0.1, max: 50, step: 0.1, unit: 'm' }
    ],
    applications: ['Circular motion', 'Orbits', 'Centrifuges', 'Roller coasters'],
    formulas: ['F = mv²/r', 'F = mω²r', 'a_c = v²/r'], units: 'N (Newtons)'
  },
  {
    id: 'spring-force', name: 'Spring Force', category: 'forces', symbol: 'F_s',
    description: 'Restoring force in elastic materials (Hooke\'s Law)',
    properties: [
      { name: 'Spring Constant', defaultValue: 100, min: 1, max: 1000, step: 10, unit: 'N/m' },
      { name: 'Displacement', defaultValue: 0.1, min: 0, max: 1, step: 0.01, unit: 'm' }
    ],
    applications: ['Springs', 'Shock absorbers', 'Trampolines', 'Watches'],
    formulas: ['F = -kx', 'PE = ½kx²'], units: 'N (Newtons)'
  },
  {
    id: 'buoyancy', name: 'Buoyancy', category: 'forces', symbol: 'F_b',
    description: 'Upward force exerted by fluid on submerged object',
    properties: [
      { name: 'Fluid Density', defaultValue: 1000, min: 1, max: 13600, step: 100, unit: 'kg/m³' },
      { name: 'Volume Displaced', defaultValue: 0.01, min: 0, max: 1, step: 0.001, unit: 'm³' }
    ],
    applications: ['Ships', 'Submarines', 'Hot air balloons', 'Swimming'],
    formulas: ['F_b = ρVg', 'Float: F_b ≥ W'], units: 'N (Newtons)'
  },
  {
    id: 'drag', name: 'Air Resistance (Drag)', category: 'forces', symbol: 'F_d',
    description: 'Force opposing motion through fluid',
    properties: [
      { name: 'Drag Coefficient', defaultValue: 0.47, min: 0.01, max: 2, step: 0.01, unit: 'C_d' },
      { name: 'Velocity', defaultValue: 10, min: 0, max: 100, step: 1, unit: 'm/s' },
      { name: 'Area', defaultValue: 0.1, min: 0.01, max: 10, step: 0.01, unit: 'm²' }
    ],
    applications: ['Aerodynamics', 'Parachutes', 'Car design', 'Terminal velocity'],
    formulas: ['F_d = ½ρv²C_dA'], units: 'N (Newtons)'
  },
  {
    id: 'thrust', name: 'Thrust', category: 'forces', symbol: 'F_t',
    description: 'Propulsive force from engines or propellers',
    properties: [
      { name: 'Mass Flow Rate', defaultValue: 10, min: 0.1, max: 1000, step: 1, unit: 'kg/s' },
      { name: 'Exhaust Velocity', defaultValue: 300, min: 10, max: 4000, step: 10, unit: 'm/s' }
    ],
    applications: ['Rockets', 'Jet engines', 'Propellers', 'Ion thrusters'],
    formulas: ['F = ṁv_e', 'F = Δp/Δt'], units: 'N (Newtons)'
  },

  // ==================== ENERGY ====================
  {
    id: 'kinetic', name: 'Kinetic Energy', category: 'energy', symbol: 'KE',
    description: 'Energy of motion possessed by moving objects',
    properties: [
      { name: 'Mass', defaultValue: 1, min: 0.1, max: 100, step: 0.1, unit: 'kg' },
      { name: 'Velocity', defaultValue: 10, min: 0, max: 100, step: 1, unit: 'm/s' }
    ],
    applications: ['Moving vehicles', 'Collisions', 'Wind turbines', 'Sports'],
    formulas: ['KE = ½mv²', 'KE_rot = ½Iω²'], units: 'J (Joules)'
  },
  {
    id: 'potential', name: 'Potential Energy', category: 'energy', symbol: 'PE',
    description: 'Stored energy due to position or configuration',
    properties: [
      { name: 'Mass', defaultValue: 1, min: 0.1, max: 100, step: 0.1, unit: 'kg' },
      { name: 'Height', defaultValue: 10, min: 0, max: 100, step: 1, unit: 'm' }
    ],
    applications: ['Hydroelectric dams', 'Roller coasters', 'Pendulums', 'Cliff diving'],
    formulas: ['PE = mgh', 'PE = -GMm/r'], units: 'J (Joules)'
  },
  {
    id: 'elastic', name: 'Elastic Energy', category: 'energy',
    description: 'Stored energy in stretched or compressed objects',
    properties: [
      { name: 'Spring Constant', defaultValue: 100, min: 1, max: 10000, step: 10, unit: 'N/m' },
      { name: 'Displacement', defaultValue: 0.1, min: 0, max: 2, step: 0.01, unit: 'm' }
    ],
    applications: ['Springs', 'Bungee jumping', 'Bows and arrows', 'Shock absorbers'],
    formulas: ['E = ½kx²', 'F = -kx'], units: 'J (Joules)'
  },
  {
    id: 'thermal', name: 'Thermal Energy', category: 'energy',
    description: 'Internal energy from particle motion and vibration',
    properties: [
      { name: 'Temperature', defaultValue: 25, min: -273, max: 1000, step: 1, unit: '°C' },
      { name: 'Mass', defaultValue: 1, min: 0.1, max: 100, step: 0.1, unit: 'kg' }
    ],
    applications: ['Heating systems', 'Engines', 'Thermal expansion', 'Cooking'],
    formulas: ['Q = mcΔT', 'Q = nCΔT'], units: 'J (Joules)'
  },
  {
    id: 'sound', name: 'Sound Energy', category: 'energy',
    description: 'Energy carried by sound waves',
    properties: [
      { name: 'Intensity', defaultValue: 60, min: 0, max: 140, step: 1, unit: 'dB' },
      { name: 'Frequency', defaultValue: 440, min: 20, max: 20000, step: 10, unit: 'Hz' }
    ],
    applications: ['Acoustics', 'Music', 'Sonar', 'Medical ultrasound'],
    formulas: ['I = P/A', 'β = 10 log(I/I₀)', 'v = fλ'], units: 'W/m²'
  },
  {
    id: 'nuclear', name: 'Nuclear Energy', category: 'energy', symbol: 'E',
    description: 'Energy stored in atomic nuclei',
    properties: [
      { name: 'Mass Defect', defaultValue: 0.001, min: 0, max: 0.01, step: 0.0001, unit: 'kg' }
    ],
    applications: ['Nuclear power plants', 'Nuclear weapons', 'Medical isotopes', 'Stars'],
    formulas: ['E = mc²', 'E = Δmc²'], units: 'J (Joules) or MeV'
  },
  {
    id: 'chemical', name: 'Chemical Energy', category: 'energy',
    description: 'Energy stored in chemical bonds',
    properties: [
      { name: 'Enthalpy Change', defaultValue: 100, min: -1000, max: 1000, step: 10, unit: 'kJ/mol' }
    ],
    applications: ['Batteries', 'Food metabolism', 'Combustion', 'Explosives'],
    formulas: ['ΔH = H_products - H_reactants'], units: 'kJ/mol'
  },
  {
    id: 'electrical-energy', name: 'Electrical Energy', category: 'energy',
    description: 'Energy from electric charges',
    properties: [
      { name: 'Power', defaultValue: 100, min: 0, max: 10000, step: 10, unit: 'W' },
      { name: 'Time', defaultValue: 3600, min: 0, max: 86400, step: 60, unit: 's' }
    ],
    applications: ['Power grid', 'Electronics', 'Electric vehicles', 'Lighting'],
    formulas: ['E = Pt', 'E = VIt', 'E = I²Rt'], units: 'J or kWh'
  },

  // ==================== MOTION ====================
  {
    id: 'velocity', name: 'Velocity', category: 'motion', symbol: 'v',
    description: 'Rate of change of position with direction',
    properties: [
      { name: 'Speed', defaultValue: 10, min: 0, max: 300000000, step: 1, unit: 'm/s' },
      { name: 'Direction', defaultValue: 0, min: 0, max: 360, step: 1, unit: '°' }
    ],
    applications: ['Vehicle motion', 'Projectiles', 'Navigation', 'Sports'],
    formulas: ['v = Δx/Δt', 'v = u + at', 'v² = u² + 2as'], units: 'm/s'
  },
  {
    id: 'acceleration', name: 'Acceleration', category: 'motion', symbol: 'a',
    description: 'Rate of change of velocity',
    properties: [
      { name: 'Initial Velocity', defaultValue: 0, min: 0, max: 100, step: 1, unit: 'm/s' },
      { name: 'Final Velocity', defaultValue: 20, min: 0, max: 100, step: 1, unit: 'm/s' },
      { name: 'Time', defaultValue: 2, min: 0.1, max: 100, step: 0.1, unit: 's' }
    ],
    applications: ['Braking', 'Rocket launch', 'Free fall', 'Sports'],
    formulas: ['a = Δv/Δt', 's = ut + ½at²', 'v² = u² + 2as'], units: 'm/s²'
  },
  {
    id: 'momentum', name: 'Momentum', category: 'motion', symbol: 'p',
    description: 'Quantity of motion of a moving object',
    properties: [
      { name: 'Mass', defaultValue: 1, min: 0.1, max: 100, step: 0.1, unit: 'kg' },
      { name: 'Velocity', defaultValue: 10, min: 0, max: 100, step: 1, unit: 'm/s' }
    ],
    applications: ['Collisions', 'Impulse', 'Conservation laws', 'Rocket propulsion'],
    formulas: ['p = mv', 'Impulse = Δp = FΔt', 'p₁ + p₂ = p₁\' + p₂\''], units: 'kg·m/s'
  },
  {
    id: 'displacement', name: 'Displacement', category: 'motion', symbol: 's',
    description: 'Change in position with direction',
    properties: [
      { name: 'Initial Position', defaultValue: 0, min: -100, max: 100, step: 1, unit: 'm' },
      { name: 'Final Position', defaultValue: 10, min: -100, max: 100, step: 1, unit: 'm' }
    ],
    applications: ['Position tracking', 'Navigation', 'Kinematics'],
    formulas: ['s = v × t', 's = ut + ½at²', 's = (u + v)t/2'], units: 'm (meters)'
  },
  {
    id: 'angular-velocity', name: 'Angular Velocity', category: 'motion', symbol: 'ω',
    description: 'Rate of rotation',
    properties: [
      { name: 'Angular Speed', defaultValue: 10, min: 0, max: 1000, step: 1, unit: 'rad/s' }
    ],
    applications: ['Wheels', 'Turbines', 'Earth rotation', 'Motors'],
    formulas: ['ω = Δθ/Δt', 'v = ωr', 'ω = 2πf'], units: 'rad/s'
  },
  {
    id: 'angular-momentum', name: 'Angular Momentum', category: 'motion', symbol: 'L',
    description: 'Rotational momentum of spinning objects',
    properties: [
      { name: 'Moment of Inertia', defaultValue: 1, min: 0.1, max: 100, step: 0.1, unit: 'kg·m²' },
      { name: 'Angular Velocity', defaultValue: 10, min: 0, max: 100, step: 1, unit: 'rad/s' }
    ],
    applications: ['Gyroscopes', 'Figure skating', 'Planetary motion', 'Helicopters'],
    formulas: ['L = Iω', 'L = r × p', 'τ = dL/dt'], units: 'kg·m²/s'
  },
  {
    id: 'projectile', name: 'Projectile Motion', category: 'motion',
    description: 'Motion under gravity in two dimensions',
    properties: [
      { name: 'Initial Velocity', defaultValue: 20, min: 0, max: 100, step: 1, unit: 'm/s' },
      { name: 'Launch Angle', defaultValue: 45, min: 0, max: 90, step: 1, unit: '°' }
    ],
    applications: ['Sports', 'Artillery', 'Fountains', 'Javelin throw'],
    formulas: ['R = v₀²sin(2θ)/g', 'H = v₀²sin²(θ)/2g', 'T = 2v₀sin(θ)/g'], units: 'm'
  },
  {
    id: 'simple-harmonic', name: 'Simple Harmonic Motion', category: 'motion', symbol: 'SHM',
    description: 'Periodic oscillation about equilibrium',
    properties: [
      { name: 'Amplitude', defaultValue: 0.1, min: 0.01, max: 1, step: 0.01, unit: 'm' },
      { name: 'Frequency', defaultValue: 1, min: 0.1, max: 100, step: 0.1, unit: 'Hz' }
    ],
    applications: ['Pendulums', 'Springs', 'Sound waves', 'AC circuits'],
    formulas: ['x = A cos(ωt + φ)', 'T = 2π√(m/k)', 'T = 2π√(L/g)'], units: 'various'
  },

  // ==================== CIRCUITS ====================
  {
    id: 'resistor', name: 'Resistor', category: 'circuits', symbol: 'R',
    description: 'Component that opposes current flow',
    properties: [
      { name: 'Resistance', defaultValue: 100, min: 1, max: 10000, step: 10, unit: 'Ω' },
      { name: 'Voltage', defaultValue: 5, min: 0, max: 50, step: 0.5, unit: 'V' }
    ],
    applications: ['Current limiting', 'Voltage dividers', 'LED circuits', 'Heating elements'],
    formulas: ['V = IR', 'P = I²R', 'P = V²/R', 'R_series = R₁ + R₂'], units: 'Ω (Ohms)'
  },
  {
    id: 'capacitor', name: 'Capacitor', category: 'circuits', symbol: 'C',
    description: 'Component that stores electrical energy',
    properties: [
      { name: 'Capacitance', defaultValue: 100, min: 1, max: 10000, step: 10, unit: 'μF' },
      { name: 'Voltage', defaultValue: 12, min: 0, max: 50, step: 1, unit: 'V' }
    ],
    applications: ['Energy storage', 'Filtering', 'Timing circuits', 'Flash photography'],
    formulas: ['Q = CV', 'E = ½CV²', 'C_parallel = C₁ + C₂', '1/C_series = 1/C₁ + 1/C₂'], units: 'F (Farads)'
  },
  {
    id: 'inductor', name: 'Inductor', category: 'circuits', symbol: 'L',
    description: 'Component that stores energy in magnetic field',
    properties: [
      { name: 'Inductance', defaultValue: 10, min: 1, max: 1000, step: 1, unit: 'mH' },
      { name: 'Current', defaultValue: 1, min: 0, max: 10, step: 0.1, unit: 'A' }
    ],
    applications: ['Transformers', 'Filters', 'Energy storage', 'Chokes'],
    formulas: ['V = L(dI/dt)', 'E = ½LI²', 'X_L = ωL'], units: 'H (Henry)'
  },
  {
    id: 'battery', name: 'Battery', category: 'circuits', symbol: 'V',
    description: 'Source of electrical energy',
    properties: [
      { name: 'Voltage', defaultValue: 9, min: 1.5, max: 24, step: 1.5, unit: 'V' },
      { name: 'Capacity', defaultValue: 1000, min: 100, max: 10000, step: 100, unit: 'mAh' }
    ],
    applications: ['Power source', 'Portable devices', 'Electric vehicles', 'UPS systems'],
    formulas: ['E = VIt', 'P = VI', 'Q = It'], units: 'V (Volts)'
  },
  {
    id: 'led', name: 'LED', category: 'circuits',
    description: 'Light-emitting diode - semiconductor light source',
    properties: [
      { name: 'Forward Voltage', defaultValue: 2, min: 1.5, max: 4, step: 0.1, unit: 'V' },
      { name: 'Current', defaultValue: 20, min: 1, max: 100, step: 1, unit: 'mA' }
    ],
    applications: ['Lighting', 'Displays', 'Indicators', 'Communications'],
    formulas: ['R = (V_s - V_f)/I', 'P = VI'], units: 'V/A'
  },
  {
    id: 'transformer', name: 'Transformer', category: 'circuits',
    description: 'Transfers energy between circuits via magnetic coupling',
    properties: [
      { name: 'Primary Turns', defaultValue: 100, min: 10, max: 10000, step: 10, unit: 'turns' },
      { name: 'Secondary Turns', defaultValue: 200, min: 10, max: 10000, step: 10, unit: 'turns' }
    ],
    applications: ['Power transmission', 'Chargers', 'Isolation', 'Voltage conversion'],
    formulas: ['V₂/V₁ = N₂/N₁', 'P₁ = P₂ (ideal)'], units: 'various'
  },
  {
    id: 'diode', name: 'Diode', category: 'circuits',
    description: 'One-way valve for electric current',
    properties: [
      { name: 'Forward Voltage', defaultValue: 0.7, min: 0.2, max: 3, step: 0.1, unit: 'V' }
    ],
    applications: ['Rectification', 'Protection', 'Logic gates', 'Solar panels'],
    formulas: ['I = I_s(e^(V/nV_T) - 1)'], units: 'V/A'
  },
  {
    id: 'transistor', name: 'Transistor', category: 'circuits',
    description: 'Semiconductor switch/amplifier',
    properties: [
      { name: 'Gain', defaultValue: 100, min: 10, max: 1000, step: 10, unit: 'β' }
    ],
    applications: ['Amplifiers', 'Switches', 'Logic gates', 'Computers'],
    formulas: ['I_C = βI_B', 'I_E = I_C + I_B'], units: 'various'
  },

  // ==================== ELECTROMAGNETISM ====================
  {
    id: 'magnetic-field', name: 'Magnetic Field', category: 'electromagnetism', symbol: 'B',
    description: 'Field produced by moving electric charges',
    properties: [
      { name: 'Field Strength', defaultValue: 1, min: 0, max: 10, step: 0.1, unit: 'T' },
      { name: 'Current', defaultValue: 5, min: 0, max: 20, step: 0.5, unit: 'A' }
    ],
    applications: ['Motors', 'Generators', 'MRI machines', 'Maglev trains'],
    formulas: ['F = qvB sin(θ)', 'B = μ₀I/2πr', 'B = μ₀nI'], units: 'T (Tesla)'
  },
  {
    id: 'electric-field', name: 'Electric Field', category: 'electromagnetism', symbol: 'E',
    description: 'Field produced by electric charges',
    properties: [
      { name: 'Field Strength', defaultValue: 1000, min: 0, max: 100000, step: 100, unit: 'V/m' },
      { name: 'Distance', defaultValue: 0.1, min: 0.01, max: 10, step: 0.01, unit: 'm' }
    ],
    applications: ['Capacitors', 'Van de Graaff', 'Lightning', 'Particle accelerators'],
    formulas: ['E = F/q', 'E = kQ/r²', 'E = V/d'], units: 'V/m or N/C'
  },
  {
    id: 'electricity', name: 'Electric Current', category: 'electromagnetism', symbol: 'I',
    description: 'Flow of electric charge',
    properties: [
      { name: 'Current', defaultValue: 1, min: 0, max: 100, step: 0.1, unit: 'A' },
      { name: 'Voltage', defaultValue: 12, min: 0, max: 240, step: 1, unit: 'V' }
    ],
    applications: ['Power transmission', 'Electronics', 'Motors', 'Heating'],
    formulas: ['I = V/R', 'P = VI', 'I = Q/t'], units: 'A (Amperes)'
  },
  {
    id: 'magnetism', name: 'Magnetism', category: 'electromagnetism',
    description: 'Force produced by magnets and currents',
    properties: [
      { name: 'Pole Strength', defaultValue: 1, min: 0, max: 10, step: 0.1, unit: 'A·m' },
      { name: 'Distance', defaultValue: 0.1, min: 0.01, max: 10, step: 0.01, unit: 'm' }
    ],
    applications: ['Motors', 'Generators', 'Magnetic storage', 'MRI', 'Speakers'],
    formulas: ['F = qvB', 'B = μ₀I/2πr', 'Φ = BA'], units: 'T (Tesla)'
  },
  {
    id: 'electromagnetic-wave', name: 'Electromagnetic Wave', category: 'electromagnetism',
    description: 'Wave of oscillating electric and magnetic fields',
    properties: [
      { name: 'Frequency', defaultValue: 500, min: 1, max: 10000, step: 10, unit: 'THz' },
      { name: 'Wavelength', defaultValue: 600, min: 1, max: 10000, step: 10, unit: 'nm' }
    ],
    applications: ['Light', 'Radio', 'X-rays', 'Microwaves', 'Communications'],
    formulas: ['c = λf', 'E = hf', 'c = 3×10⁸ m/s'], units: 'Hz/m'
  },
  {
    id: 'electromagnetic-induction', name: 'Electromagnetic Induction', category: 'electromagnetism',
    description: 'Voltage induced by changing magnetic flux',
    properties: [
      { name: 'Magnetic Flux Change', defaultValue: 1, min: 0, max: 100, step: 0.1, unit: 'Wb' },
      { name: 'Time', defaultValue: 1, min: 0.01, max: 10, step: 0.01, unit: 's' }
    ],
    applications: ['Generators', 'Transformers', 'Induction cooktops', 'Metal detectors'],
    formulas: ['ε = -dΦ/dt', 'ε = -N(dΦ/dt)', 'Φ = BA cos(θ)'], units: 'V (Volts)'
  },

  // ==================== OPTICS ====================
  {
    id: 'light', name: 'Light', category: 'optics',
    description: 'Visible electromagnetic radiation',
    properties: [
      { name: 'Intensity', defaultValue: 1000, min: 0, max: 100000, step: 100, unit: 'lux' },
      { name: 'Wavelength', defaultValue: 550, min: 380, max: 750, step: 10, unit: 'nm' }
    ],
    applications: ['Vision', 'Photography', 'Fiber optics', 'Solar energy'],
    formulas: ['c = λf', 'E = hf', 'n = c/v'], units: 'nm, Hz, W/m²'
  },
  {
    id: 'lens', name: 'Lens', category: 'optics',
    description: 'Optical device that refracts light',
    properties: [
      { name: 'Focal Length', defaultValue: 10, min: 1, max: 100, step: 1, unit: 'cm' },
      { name: 'Object Distance', defaultValue: 20, min: 1, max: 200, step: 1, unit: 'cm' }
    ],
    applications: ['Cameras', 'Eyeglasses', 'Microscopes', 'Telescopes', 'Projectors'],
    formulas: ['1/f = 1/u + 1/v', 'M = v/u', 'P = 1/f'], units: 'cm, m, diopters'
  },
  {
    id: 'mirror', name: 'Mirror', category: 'optics',
    description: 'Surface that reflects light',
    properties: [
      { name: 'Radius', defaultValue: 20, min: 1, max: 100, step: 1, unit: 'cm' },
      { name: 'Object Distance', defaultValue: 30, min: 1, max: 200, step: 1, unit: 'cm' }
    ],
    applications: ['Telescopes', 'Solar concentrators', 'Periscopes', 'Vehicle mirrors'],
    formulas: ['f = R/2', '1/f = 1/u + 1/v', 'M = -v/u'], units: 'cm or m'
  },
  {
    id: 'prism', name: 'Prism', category: 'optics',
    description: 'Transparent object that disperses light',
    properties: [
      { name: 'Refractive Index', defaultValue: 1.5, min: 1, max: 3, step: 0.1, unit: 'n' },
      { name: 'Angle', defaultValue: 60, min: 30, max: 90, step: 5, unit: '°' }
    ],
    applications: ['Spectroscopy', 'Dispersion', 'Periscopes', 'Binoculars'],
    formulas: ['n = sin((A+δ)/2)/sin(A/2)', 'δ = (n-1)A'], units: 'degrees'
  },
  {
    id: 'diffraction', name: 'Diffraction Grating', category: 'optics',
    description: 'Device with many slits for light interference',
    properties: [
      { name: 'Slit Spacing', defaultValue: 1, min: 0.1, max: 10, step: 0.1, unit: 'μm' },
      { name: 'Wavelength', defaultValue: 550, min: 400, max: 700, step: 10, unit: 'nm' }
    ],
    applications: ['Spectroscopy', 'Wavelength measurement', 'Optical sensors', 'CDs/DVDs'],
    formulas: ['d sin(θ) = mλ', 'm = 0, ±1, ±2...'], units: 'nm/μm'
  },
  {
    id: 'optical-fiber', name: 'Optical Fiber', category: 'optics',
    description: 'Flexible strand that transmits light',
    properties: [
      { name: 'Core Index', defaultValue: 1.48, min: 1.4, max: 1.6, step: 0.01, unit: 'n' },
      { name: 'Cladding Index', defaultValue: 1.46, min: 1.3, max: 1.5, step: 0.01, unit: 'n' }
    ],
    applications: ['Internet', 'Medical endoscopes', 'Sensors', 'Lighting'],
    formulas: ['θ_c = sin⁻¹(n₂/n₁)', 'NA = √(n₁² - n₂²)'], units: 'degrees'
  },
  {
    id: 'laser', name: 'Laser', category: 'optics',
    description: 'Coherent, monochromatic light source',
    properties: [
      { name: 'Wavelength', defaultValue: 650, min: 200, max: 10000, step: 10, unit: 'nm' },
      { name: 'Power', defaultValue: 5, min: 0.1, max: 1000, step: 1, unit: 'mW' }
    ],
    applications: ['Surgery', 'Communications', 'Cutting', 'Holography', 'Barcode readers'],
    formulas: ['E = hf', 'I = P/A'], units: 'nm, W'
  },

  // ==================== THERMODYNAMICS ====================
  {
    id: 'pressure', name: 'Pressure', category: 'thermodynamics', symbol: 'P',
    description: 'Force per unit area',
    properties: [
      { name: 'Force', defaultValue: 100, min: 0, max: 1000, step: 10, unit: 'N' },
      { name: 'Area', defaultValue: 0.1, min: 0.01, max: 10, step: 0.01, unit: 'm²' }
    ],
    applications: ['Gas laws', 'Hydraulics', 'Weather', 'Diving', 'Aviation'],
    formulas: ['P = F/A', 'PV = nRT', 'P = ρgh'], units: 'Pa (Pascal)'
  },
  {
    id: 'temperature', name: 'Temperature', category: 'thermodynamics', symbol: 'T',
    description: 'Measure of average kinetic energy of particles',
    properties: [
      { name: 'Celsius', defaultValue: 25, min: -273, max: 1000, step: 1, unit: '°C' },
      { name: 'Volume', defaultValue: 1, min: 0.1, max: 10, step: 0.1, unit: 'L' }
    ],
    applications: ['Heat engines', 'Phase changes', 'Climate control', 'Cooking'],
    formulas: ['K = °C + 273.15', '°F = 9/5°C + 32'], units: 'K, °C, °F'
  },
  {
    id: 'heat', name: 'Heat Transfer', category: 'thermodynamics', symbol: 'Q',
    description: 'Energy transfer due to temperature difference',
    properties: [
      { name: 'Energy', defaultValue: 1000, min: 0, max: 100000, step: 100, unit: 'J' },
      { name: 'Time', defaultValue: 10, min: 0.1, max: 100, step: 0.1, unit: 's' }
    ],
    applications: ['Cooking', 'Heating systems', 'Engines', 'Climate control'],
    formulas: ['Q = mcΔT', 'Q = mL', 'P = Q/t'], units: 'J (Joules)'
  },
  {
    id: 'entropy', name: 'Entropy', category: 'thermodynamics', symbol: 'S',
    description: 'Measure of disorder in a system',
    properties: [
      { name: 'Heat', defaultValue: 1000, min: 0, max: 100000, step: 100, unit: 'J' },
      { name: 'Temperature', defaultValue: 300, min: 1, max: 1000, step: 1, unit: 'K' }
    ],
    applications: ['Heat engines', 'Refrigeration', 'Chemical reactions', 'Information theory'],
    formulas: ['ΔS = Q/T', 'S = k ln(W)', 'ΔS_universe ≥ 0'], units: 'J/K'
  },
  {
    id: 'specific-heat', name: 'Specific Heat Capacity', category: 'thermodynamics', symbol: 'c',
    description: 'Heat required to raise temperature by 1°C per unit mass',
    properties: [
      { name: 'Specific Heat', defaultValue: 4186, min: 100, max: 5000, step: 100, unit: 'J/kg·K' },
      { name: 'Mass', defaultValue: 1, min: 0.1, max: 100, step: 0.1, unit: 'kg' }
    ],
    applications: ['Heating', 'Cooling', 'Climate', 'Calorimetry'],
    formulas: ['Q = mcΔT', 'c = Q/(mΔT)'], units: 'J/kg·K'
  },
  {
    id: 'latent-heat', name: 'Latent Heat', category: 'thermodynamics', symbol: 'L',
    description: 'Heat for phase change without temperature change',
    properties: [
      { name: 'Latent Heat', defaultValue: 334000, min: 10000, max: 3000000, step: 10000, unit: 'J/kg' },
      { name: 'Mass', defaultValue: 1, min: 0.1, max: 100, step: 0.1, unit: 'kg' }
    ],
    applications: ['Melting', 'Boiling', 'Refrigeration', 'Ice storage'],
    formulas: ['Q = mL', 'L_f (fusion)', 'L_v (vaporization)'], units: 'J/kg'
  },
  {
    id: 'thermal-conductivity', name: 'Thermal Conductivity', category: 'thermodynamics', symbol: 'k',
    description: 'Rate of heat flow through material',
    properties: [
      { name: 'Conductivity', defaultValue: 0.6, min: 0.01, max: 500, step: 0.1, unit: 'W/m·K' },
      { name: 'Thickness', defaultValue: 0.1, min: 0.001, max: 1, step: 0.001, unit: 'm' }
    ],
    applications: ['Insulation', 'Heat sinks', 'Cooking pans', 'Building design'],
    formulas: ['P = kA(ΔT/d)', 'R = d/kA'], units: 'W/m·K'
  },
  {
    id: 'carnot-engine', name: 'Carnot Engine', category: 'thermodynamics',
    description: 'Ideal heat engine with maximum efficiency',
    properties: [
      { name: 'Hot Temperature', defaultValue: 500, min: 300, max: 2000, step: 10, unit: 'K' },
      { name: 'Cold Temperature', defaultValue: 300, min: 200, max: 500, step: 10, unit: 'K' }
    ],
    applications: ['Heat engines', 'Power plants', 'Refrigeration', 'Heat pumps'],
    formulas: ['η = 1 - T_c/T_h', 'η_max = (T_h - T_c)/T_h'], units: '%'
  }
];

export function getPhysicsComponentsByCategory(category: PhysicsCategory): PhysicsComponent[] {
  return physicsComponents.filter((c) => c.category === category);
}

export function getPhysicsComponentById(id: string): PhysicsComponent | undefined {
  return physicsComponents.find((c) => c.id === id);
}

export function searchPhysicsComponents(query: string): PhysicsComponent[] {
  const lowerQuery = query.toLowerCase();
  return physicsComponents.filter(
    (c) =>
      c.name.toLowerCase().includes(lowerQuery) ||
      c.description.toLowerCase().includes(lowerQuery) ||
      c.category.toLowerCase().includes(lowerQuery)
  );
}
