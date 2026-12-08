export interface TitrationParameters {
  acidConcentration: number;
  acidVolumeMl: number;
  baseConcentration: number;
  addedBaseVolumeMl: number;
}

export interface TitrationResult {
  acidMoles: number;
  baseMoles: number;
  equivalenceVolumeMl: number;
  pH: number;
  totalVolumeMl: number;
  status: 'before-equivalence' | 'equivalence' | 'after-equivalence';
}

export interface TitrationPoint {
  volumeMl: number;
  pH: number;
}

const MIN_CONCENTRATION = 0.001;
const MIN_VOLUME_ML = 0.1;

export function calculateTitration(parameters: TitrationParameters): TitrationResult {
  const acidConcentration = Math.max(MIN_CONCENTRATION, parameters.acidConcentration);
  const acidVolumeMl = Math.max(MIN_VOLUME_ML, parameters.acidVolumeMl);
  const baseConcentration = Math.max(MIN_CONCENTRATION, parameters.baseConcentration);
  const addedBaseVolumeMl = Math.max(0, parameters.addedBaseVolumeMl);
  const acidMoles = acidConcentration * (acidVolumeMl / 1000);
  const baseMoles = baseConcentration * (addedBaseVolumeMl / 1000);
  const totalVolumeL = (acidVolumeMl + addedBaseVolumeMl) / 1000;
  const equivalenceVolumeMl = (acidMoles / baseConcentration) * 1000;
  const difference = acidMoles - baseMoles;

  if (Math.abs(difference) < 1e-10) {
    return { acidMoles, baseMoles, equivalenceVolumeMl, pH: 7, totalVolumeMl: acidVolumeMl + addedBaseVolumeMl, status: 'equivalence' };
  }

  if (difference > 0) {
    const hydrogenConcentration = Math.max(MIN_CONCENTRATION / 1000, difference / totalVolumeL);
    return { acidMoles, baseMoles, equivalenceVolumeMl, pH: clampPH(-Math.log10(hydrogenConcentration)), totalVolumeMl: acidVolumeMl + addedBaseVolumeMl, status: 'before-equivalence' };
  }

  const hydroxideConcentration = Math.max(MIN_CONCENTRATION / 1000, Math.abs(difference) / totalVolumeL);
  return { acidMoles, baseMoles, equivalenceVolumeMl, pH: clampPH(14 + Math.log10(hydroxideConcentration)), totalVolumeMl: acidVolumeMl + addedBaseVolumeMl, status: 'after-equivalence' };
}

export function buildTitrationCurve(parameters: TitrationParameters, samples = 80): TitrationPoint[] {
  const equivalenceVolume = calculateTitration(parameters).equivalenceVolumeMl;
  const maximumVolume = Math.max(equivalenceVolume * 1.8, 10);
  return Array.from({ length: samples + 1 }, (_, index) => {
    const volumeMl = (maximumVolume * index) / samples;
    const result = calculateTitration({ ...parameters, addedBaseVolumeMl: volumeMl });
    return { volumeMl, pH: result.pH };
  });
}

function clampPH(value: number) {
  return Math.min(14, Math.max(0, value));
}
