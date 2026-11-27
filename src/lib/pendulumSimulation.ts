export interface PendulumParameters {
  length: number;
  initialAngle: number;
  gravity: number;
}

export interface PendulumState {
  angle: number;
  angularVelocity: number;
  time: number;
}

export interface PendulumSample {
  time: number;
  angle: number;
  angleDegrees: number;
}

export const DEFAULT_PENDULUM_PARAMETERS: PendulumParameters = {
  length: 1.5,
  initialAngle: 20,
  gravity: 9.81,
};

export const PENDULUM_LIMITS = {
  length: { min: 0.5, max: 3, step: 0.1 },
  initialAngle: { min: 5, max: 60, step: 1 },
  gravity: { min: 1, max: 20, step: 0.1 },
} as const;

export function degreesToRadians(degrees: number): number {
  return (degrees * Math.PI) / 180;
}

export function radiansToDegrees(radians: number): number {
  return (radians * 180) / Math.PI;
}

export function createInitialPendulumState(parameters: PendulumParameters): PendulumState {
  return {
    angle: degreesToRadians(parameters.initialAngle),
    angularVelocity: 0,
    time: 0,
  };
}

/**
 * Advances an ideal, undamped pendulum using fourth-order Runge–Kutta integration.
 * The nonlinear equation θ'' = -(g/L)sin(θ) remains accurate beyond the small-angle
 * approximation used by the displayed textbook period estimate.
 */
export function stepPendulum(
  state: PendulumState,
  parameters: PendulumParameters,
  deltaTime: number,
): PendulumState {
  const dt = Math.max(0, Math.min(deltaTime, 0.05));
  const angularAcceleration = (angle: number) =>
    -(parameters.gravity / parameters.length) * Math.sin(angle);

  const k1Angle = state.angularVelocity;
  const k1Velocity = angularAcceleration(state.angle);

  const k2Angle = state.angularVelocity + (k1Velocity * dt) / 2;
  const k2Velocity = angularAcceleration(state.angle + (k1Angle * dt) / 2);

  const k3Angle = state.angularVelocity + (k2Velocity * dt) / 2;
  const k3Velocity = angularAcceleration(state.angle + (k2Angle * dt) / 2);

  const k4Angle = state.angularVelocity + k3Velocity * dt;
  const k4Velocity = angularAcceleration(state.angle + k3Angle * dt);

  return {
    angle: state.angle + (dt / 6) * (k1Angle + 2 * k2Angle + 2 * k3Angle + k4Angle),
    angularVelocity: state.angularVelocity + (dt / 6) * (k1Velocity + 2 * k2Velocity + 2 * k3Velocity + k4Velocity),
    time: state.time + dt,
  };
}

/** The small-angle estimate used as a reference; measured periods use the live simulation. */
export function calculateSmallAnglePeriod(parameters: PendulumParameters): number {
  return 2 * Math.PI * Math.sqrt(parameters.length / parameters.gravity);
}

export function toPendulumSample(state: PendulumState): PendulumSample {
  return {
    time: state.time,
    angle: state.angle,
    angleDegrees: radiansToDegrees(state.angle),
  };
}
