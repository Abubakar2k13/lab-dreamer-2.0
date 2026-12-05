export interface ProjectileParameters {
  angleDegrees: number;
  initialVelocity: number;
  gravity: number;
  airResistance: boolean;
}

export interface ProjectileState {
  time: number;
  x: number;
  y: number;
  velocityX: number;
  velocityY: number;
}

export interface ProjectileSummary {
  range: number;
  maxHeight: number;
  flightTime: number;
  launchVelocityX: number;
  launchVelocityY: number;
  trajectory: ProjectileState[];
}

export const PROJECTILE_LIMITS = {
  angleDegrees: { min: 0, max: 90, step: 1 },
  initialVelocity: { min: 5, max: 80, step: 1 },
  gravity: { min: 1, max: 20, step: 0.1 },
} as const;

export const DEFAULT_PROJECTILE_PARAMETERS: ProjectileParameters = {
  angleDegrees: 45,
  initialVelocity: 30,
  gravity: 9.81,
  airResistance: false,
};

const INTEGRATION_STEP = 0.01;
const MAX_FLIGHT_TIME = 60;
const DRAG_FACTOR = 0.008;

function degreesToRadians(degrees: number): number {
  return (degrees * Math.PI) / 180;
}

function acceleration(state: ProjectileState, parameters: ProjectileParameters): [number, number] {
  if (!parameters.airResistance) return [0, -parameters.gravity];

  const speed = Math.hypot(state.velocityX, state.velocityY);
  return [
    -DRAG_FACTOR * speed * state.velocityX,
    -parameters.gravity - DRAG_FACTOR * speed * state.velocityY,
  ];
}

function derivative(state: ProjectileState, parameters: ProjectileParameters): ProjectileState {
  const [accelerationX, accelerationY] = acceleration(state, parameters);
  return { time: 1, x: state.velocityX, y: state.velocityY, velocityX: accelerationX, velocityY: accelerationY };
}

function addScaled(base: ProjectileState, value: ProjectileState, scale: number): ProjectileState {
  return {
    time: base.time + value.time * scale,
    x: base.x + value.x * scale,
    y: base.y + value.y * scale,
    velocityX: base.velocityX + value.velocityX * scale,
    velocityY: base.velocityY + value.velocityY * scale,
  };
}

export function createInitialProjectileState(parameters: ProjectileParameters): ProjectileState {
  const angle = degreesToRadians(parameters.angleDegrees);
  return {
    time: 0,
    x: 0,
    y: 0,
    velocityX: parameters.initialVelocity * Math.cos(angle),
    velocityY: parameters.initialVelocity * Math.sin(angle),
  };
}

export function stepProjectile(
  state: ProjectileState,
  parameters: ProjectileParameters,
  deltaTime: number,
): ProjectileState {
  const dt = Math.max(0, Math.min(deltaTime, 0.05));
  if (dt === 0) return state;

  const k1 = derivative(state, parameters);
  const k2 = derivative(addScaled(state, k1, dt / 2), parameters);
  const k3 = derivative(addScaled(state, k2, dt / 2), parameters);
  const k4 = derivative(addScaled(state, k3, dt), parameters);

  return {
    time: state.time + dt,
    x: state.x + (dt / 6) * (k1.x + 2 * k2.x + 2 * k3.x + k4.x),
    y: state.y + (dt / 6) * (k1.y + 2 * k2.y + 2 * k3.y + k4.y),
    velocityX: state.velocityX + (dt / 6) * (k1.velocityX + 2 * k2.velocityX + 2 * k3.velocityX + k4.velocityX),
    velocityY: state.velocityY + (dt / 6) * (k1.velocityY + 2 * k2.velocityY + 2 * k3.velocityY + k4.velocityY),
  };
}

function landOnGround(previous: ProjectileState, next: ProjectileState): ProjectileState {
  const denominator = next.y - previous.y;
  const fraction = denominator === 0 ? 1 : Math.max(0, Math.min(1, -previous.y / denominator));
  return {
    time: previous.time + (next.time - previous.time) * fraction,
    x: previous.x + (next.x - previous.x) * fraction,
    y: 0,
    velocityX: next.velocityX,
    velocityY: next.velocityY,
  };
}

export function simulateProjectile(
  parameters: ProjectileParameters,
  step = INTEGRATION_STEP,
): ProjectileState[] {
  const samples = [createInitialProjectileState(parameters)];
  let current = samples[0];

  while (current.time < MAX_FLIGHT_TIME) {
    const next = stepProjectile(current, parameters, step);
    if (next.y < 0 && next.time > 0) {
      samples.push(landOnGround(current, next));
      break;
    }
    samples.push(next);
    current = next;
  }

  return samples;
}

export function calculateProjectileSummary(parameters: ProjectileParameters): ProjectileSummary {
  const trajectory = simulateProjectile(parameters);
  const landing = trajectory[trajectory.length - 1];
  const highest = trajectory.reduce((highestState, state) => state.y > highestState.y ? state : highestState, trajectory[0]);
  const initial = trajectory[0];

  return {
    range: landing.x,
    maxHeight: highest.y,
    flightTime: landing.time,
    launchVelocityX: initial.velocityX,
    launchVelocityY: initial.velocityY,
    trajectory,
  };
}

export function calculateIdealRange(parameters: Omit<ProjectileParameters, 'airResistance'>): number {
  const angle = degreesToRadians(parameters.angleDegrees);
  return (parameters.initialVelocity ** 2 * Math.sin(2 * angle)) / parameters.gravity;
}
