export interface DoublePendulumParameters {
  upperLength: number;
  lowerLength: number;
  upperMass: number;
  lowerMass: number;
  upperAngle: number;
  lowerAngle: number;
  gravity: number;
}

export interface DoublePendulumState {
  time: number;
  upperAngle: number;
  lowerAngle: number;
  upperVelocity: number;
  lowerVelocity: number;
}

export const DOUBLE_PENDULUM_LIMITS = {
  upperLength: { min: 0.5, max: 3, step: 0.1 },
  lowerLength: { min: 0.5, max: 3, step: 0.1 },
  upperMass: { min: 0.2, max: 5, step: 0.1 },
  lowerMass: { min: 0.2, max: 5, step: 0.1 },
  angle: { min: -Math.PI * 0.9, max: Math.PI * 0.9, step: Math.PI / 180 },
  gravity: { min: 1, max: 20, step: 0.1 },
} as const;

export const DEFAULT_DOUBLE_PENDULUM_PARAMETERS: DoublePendulumParameters = {
  upperLength: 1.4,
  lowerLength: 1.2,
  upperMass: 1,
  lowerMass: 1,
  upperAngle: Math.PI * 0.62,
  lowerAngle: Math.PI * 0.35,
  gravity: 9.81,
};

export function createInitialDoublePendulumState(parameters: DoublePendulumParameters): DoublePendulumState {
  return { time: 0, upperAngle: parameters.upperAngle, lowerAngle: parameters.lowerAngle, upperVelocity: 0, lowerVelocity: 0 };
}

function derivatives(state: DoublePendulumState, p: DoublePendulumParameters): DoublePendulumState {
  const { upperLength: l1, lowerLength: l2, upperMass: m1, lowerMass: m2, gravity: g } = p;
  const delta = state.upperAngle - state.lowerAngle;
  const sinDelta = Math.sin(delta);
  const cosDelta = Math.cos(delta);
  const denominator1 = (m1 + m2) * l1 - m2 * l1 * cosDelta * cosDelta;
  const denominator2 = (l2 / l1) * denominator1;
  const upperAcceleration = (
    m2 * l1 * state.upperVelocity ** 2 * sinDelta * cosDelta
    + m2 * g * Math.sin(state.lowerAngle) * cosDelta
    + m2 * l2 * state.lowerVelocity ** 2 * sinDelta
    - (m1 + m2) * g * Math.sin(state.upperAngle)
  ) / denominator1;
  const lowerAcceleration = (
    -m2 * l2 * state.lowerVelocity ** 2 * sinDelta * cosDelta
    + (m1 + m2) * (g * Math.sin(state.upperAngle) * cosDelta - l1 * state.upperVelocity ** 2 * sinDelta - g * Math.sin(state.lowerAngle))
  ) / denominator2;
  return { time: 1, upperAngle: state.upperVelocity, lowerAngle: state.lowerVelocity, upperVelocity: upperAcceleration, lowerVelocity: lowerAcceleration };
}

function addScaled(base: DoublePendulumState, value: DoublePendulumState, scale: number): DoublePendulumState {
  return {
    time: base.time + value.time * scale,
    upperAngle: base.upperAngle + value.upperAngle * scale,
    lowerAngle: base.lowerAngle + value.lowerAngle * scale,
    upperVelocity: base.upperVelocity + value.upperVelocity * scale,
    lowerVelocity: base.lowerVelocity + value.lowerVelocity * scale,
  };
}

export function stepDoublePendulum(state: DoublePendulumState, p: DoublePendulumParameters, deltaTime: number): DoublePendulumState {
  const dt = Math.max(0, Math.min(deltaTime, 0.04));
  if (dt === 0) return state;
  const k1 = derivatives(state, p);
  const k2 = derivatives(addScaled(state, k1, dt / 2), p);
  const k3 = derivatives(addScaled(state, k2, dt / 2), p);
  const k4 = derivatives(addScaled(state, k3, dt), p);
  return addScaled(state, {
    time: k1.time + 2 * k2.time + 2 * k3.time + k4.time,
    upperAngle: k1.upperAngle + 2 * k2.upperAngle + 2 * k3.upperAngle + k4.upperAngle,
    lowerAngle: k1.lowerAngle + 2 * k2.lowerAngle + 2 * k3.lowerAngle + k4.lowerAngle,
    upperVelocity: k1.upperVelocity + 2 * k2.upperVelocity + 2 * k3.upperVelocity + k4.upperVelocity,
    lowerVelocity: k1.lowerVelocity + 2 * k2.lowerVelocity + 2 * k3.lowerVelocity + k4.lowerVelocity,
  }, dt / 6);
}

export function getDoublePendulumPositions(state: DoublePendulumState, p: DoublePendulumParameters) {
  const upper = { x: p.upperLength * Math.sin(state.upperAngle), y: -p.upperLength * Math.cos(state.upperAngle) };
  return { upper, lower: { x: upper.x + p.lowerLength * Math.sin(state.lowerAngle), y: upper.y - p.lowerLength * Math.cos(state.lowerAngle) } };
}

export function calculateDoublePendulumEnergy(state: DoublePendulumState, p: DoublePendulumParameters): number {
  const positions = getDoublePendulumPositions(state, p);
  const upperSpeedSquared = (p.upperLength * state.upperVelocity) ** 2;
  const lowerSpeedSquared = upperSpeedSquared + (p.lowerLength * state.lowerVelocity) ** 2 + 2 * p.upperLength * p.lowerLength * state.upperVelocity * state.lowerVelocity * Math.cos(state.upperAngle - state.lowerAngle);
  const kinetic = 0.5 * p.upperMass * upperSpeedSquared + 0.5 * p.lowerMass * lowerSpeedSquared;
  const potential = p.upperMass * p.gravity * positions.upper.y + p.lowerMass * p.gravity * positions.lower.y;
  return kinetic + potential;
}

export function simulateDoublePendulum(p: DoublePendulumParameters, duration = 20, step = 0.01): DoublePendulumState[] {
  const states = [createInitialDoublePendulumState(p)];
  while (states[states.length - 1].time < duration) states.push(stepDoublePendulum(states[states.length - 1], p, step));
  return states;
}
