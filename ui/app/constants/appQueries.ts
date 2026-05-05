import { timeframeConverterBasedOnType } from '../utils/helpers';
import { APP_ID_BASE } from './appIds';
import type { QueryTimeFrameType, SettingType } from '../Interfaces/Interfaces';

export const appInitialDqlQuery = (settings?: SettingType) => {
  if (settings === 'HostSettings') {
    return `fetch dt.entity.host`;
  }
  return `fetch dt.entity.process_group`;
};

export const appInitialDqlQueryWithTimeframe = (settings?: SettingType) => {
  if (settings === 'HostSettings') {
    return `fetch dt.entity.host, from: now()-2h`;
  }
  return `fetch dt.entity.process_group, from: now()-2h`;
};

export const appEditQuery = ({ entityIds, settings }: { entityIds: string; settings?: SettingType }) => {
  if (settings === 'HostSettings') {
    return `fetch dt.entity.host, from: now()-2d
| filter in(id, array(${entityIds}))
`;
  }
  return `fetch dt.entity.process_group, from: now()-2d
| filter in(id, array(${entityIds}))
`;
};

export const appEntityQuery = () => `fetch dt.entity`;

export const configQuery = ({
  time,
}: {
  time: QueryTimeFrameType;
}) => `fetch bizevents, ${timeframeConverterBasedOnType(time)}
| filter matchesValue(event.provider, "${APP_ID_BASE}")
`;
