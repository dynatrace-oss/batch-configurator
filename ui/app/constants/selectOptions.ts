import type { HostPerformanceProfileAcceptedValues } from '../Interfaces/hostSettingsTypes';
import type { SelectOptionType } from '../Interfaces/Interfaces';

export const optionsForMonitoringMode: SelectOptionType<string>[] = [
  {
    label: 'Do Not Monitor',
    id: 'MONITORING_OFF',
    value: 'MONITORING_OFF',
  },
  {
    label: 'Monitor',
    id: 'MONITORING_ON',
    value: 'MONITORING_ON',
  },
  {
    label: 'DEFAULT',
    id: 'DEFAULT',
    value: 'DEFAULT',
  },
];

export const optionsForEnableDisable: SelectOptionType<string>[] = [
  {
    label: 'Enable',
    id: 'Enable',
    value: 'ENABLE',
  },
  {
    label: 'Disable',
    id: 'Disable',
    value: 'DISABLE',
  },
];

export const optionsForHostMonitoringMode: SelectOptionType<string>[] = [
  {
    label: 'Infra',
    id: 'INFRA_ONLY',
    value: 'INFRA_ONLY',
  },
  {
    label: 'Full Stack',
    id: 'FULL_STACK',
    value: 'FULL_STACK',
  },
];

export const optionsForEECperformanceProfile: SelectOptionType<HostPerformanceProfileAcceptedValues>[] = [
  {
    label: 'Default',
    id: 'Default',
    value: 'DEFAULT',
  },
  {
    label: 'High',
    id: 'High',
    value: 'HIGH',
  },
];
