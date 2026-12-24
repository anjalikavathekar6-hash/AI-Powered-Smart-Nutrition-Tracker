import { Capacitor } from '@capacitor/core';

export const isNativePhoneApp = () => Capacitor.isNativePlatform();

const dateKey = date => `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;
const healthDate = date => date.toISOString().split('.')[0]+'Z';

function extractCount(raw) {
  const values = typeof raw === 'string' ? JSON.parse(raw || '[]') : raw;
  const total = value => {
    if (typeof value === 'number') return Number.isFinite(value) ? value : 0;
    if (Array.isArray(value)) return value.reduce((sum, item) => sum + total(item), 0);
    if (!value || typeof value !== 'object') return 0;
    for (const key of ['value','Value','count','Count','total','Total','sum','Sum','aggregate','Aggregate']) {
      if (key in value) return total(value[key]);
    }
    return Object.values(value).reduce((sum, item) => sum + total(item), 0);
  };
  return Math.round(total(values));
}

export async function requestPhoneActivityAccess() {
  const { HealthFitness } = await import('@capacitor/health-fitness');
  await HealthFitness.requestHealthPermissions({
    customPermissions: JSON.stringify([{ Variable: 'STEPS', AccessType: 'READ' }]),
    allVariables: JSON.stringify({ IsActive: false, AccessType: 'READ' }),
    fitnessVariables: JSON.stringify({ IsActive: false, AccessType: 'READ' }),
    healthVariables: JSON.stringify({ IsActive: false, AccessType: 'READ' }),
    profileVariables: JSON.stringify({ IsActive: false, AccessType: 'READ' }),
    workoutVariables: JSON.stringify({ IsActive: false, AccessType: 'READ' })
  });
  localStorage.setItem('calofyPhoneActivityEnabled', 'true');
}

export async function readTodaySteps() {
  const { HealthFitness } = await import('@capacitor/health-fitness');
  const now = new Date();
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const end = new Date(now.getFullYear(), now.getMonth(), now.getDate()+1);
  const { results } = await HealthFitness.getData({ parameters: JSON.stringify({
    Variable: 'STEPS', StartDate: healthDate(start), EndDate: healthDate(end),
    TimeUnit: 'DAY', OperationType: 'SUM', TimeUnitLength: 1,
    AdvancedQueryReturnType: 'ALL_DATA', AdvancedQueryResultType: 'RAW_DATA'
  }) });
  return { date: dateKey(now), steps: extractCount(results), timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC' };
}
