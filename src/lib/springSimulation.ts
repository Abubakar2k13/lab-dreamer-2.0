export interface SpringParameters {
  mass: number;
  stiffness: number;
  amplitude: number;
  damping: number;
}

export interface SpringState {
  time: number;
  displacement: number;
  velocity: number;
  kineticEnergy: number;
  potentialEnergy: number;
  totalEnergy: number;
}

export function angularFrequency(parameters: SpringParameters): number {
  return Math.sqrt(parameters.stiffness / parameters.mass);
}

export function dampedAngularFrequency(parameters: SpringParameters): number {
  const omega = angularFrequency(parameters);
  const dampingRatio = parameters.damping / (2 * parameters.mass);
  return Math.sqrt(Math.max(0, omega * omega - dampingRatio * dampingRatio));
}

export function period(parameters: SpringParameters): number {
  const omegaD = dampedAngularFrequency(parameters);
  return omegaD > 0 ? (2 * Math.PI) / omegaD : Infinity;
}

export function springState(parameters: SpringParameters, time: number): SpringState {
  const dampingRate = parameters.damping / (2 * parameters.mass);
  const omegaD = dampedAngularFrequency(parameters);
  const envelope = parameters.amplitude * Math.exp(-dampingRate * time);
  const displacement = envelope * Math.cos(omegaD * time);
  const velocity = -envelope * (dampingRate * Math.cos(omegaD * time) + omegaD * Math.sin(omegaD * time));
  const potentialEnergy = 0.5 * parameters.stiffness * displacement * displacement;
  const kineticEnergy = 0.5 * parameters.mass * velocity * velocity;
  return { time, displacement, velocity, kineticEnergy, potentialEnergy, totalEnergy: kineticEnergy + potentialEnergy };
}

export function springSamples(parameters: SpringParameters, duration = 8, count = 100): SpringState[] {
  return Array.from({ length: count + 1 }, (_, index) => springState(parameters, (duration * index) / count));
}
