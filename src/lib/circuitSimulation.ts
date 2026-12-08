export type CircuitTopology = 'series' | 'parallel';

export interface CircuitParameters {
  topology: CircuitTopology;
  voltage: number;
  resistance1: number;
  resistance2: number;
}

export interface CircuitResults {
  equivalentResistance: number;
  totalCurrent: number;
  current1: number;
  current2: number;
  voltage1: number;
  voltage2: number;
  power1: number;
  power2: number;
  totalPower: number;
}

export function calculateCircuit(parameters: CircuitParameters): CircuitResults {
  const voltage = Math.max(0, parameters.voltage);
  const resistance1 = Math.max(0.1, parameters.resistance1);
  const resistance2 = Math.max(0.1, parameters.resistance2);

  if (parameters.topology === 'parallel') {
    const equivalentResistance = 1 / (1 / resistance1 + 1 / resistance2);
    const current1 = voltage / resistance1;
    const current2 = voltage / resistance2;
    return {
      equivalentResistance,
      totalCurrent: current1 + current2,
      current1,
      current2,
      voltage1: voltage,
      voltage2: voltage,
      power1: voltage * current1,
      power2: voltage * current2,
      totalPower: voltage * (current1 + current2),
    };
  }

  const equivalentResistance = resistance1 + resistance2;
  const totalCurrent = voltage / equivalentResistance;
  const voltage1 = totalCurrent * resistance1;
  const voltage2 = totalCurrent * resistance2;
  return {
    equivalentResistance,
    totalCurrent,
    current1: totalCurrent,
    current2: totalCurrent,
    voltage1,
    voltage2,
    power1: voltage1 * totalCurrent,
    power2: voltage2 * totalCurrent,
    totalPower: voltage * totalCurrent,
  };
}
