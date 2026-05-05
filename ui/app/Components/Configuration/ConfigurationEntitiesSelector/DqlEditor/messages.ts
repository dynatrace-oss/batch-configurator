import { defineMessage } from 'react-intl';

/**
 * Editor Result Component Messages
 */

export const queryWithNoRecordsMessage = defineMessage({
  defaultMessage: 'Above Query Didnt return data. Try changing timeframe',
  description: 'Message when query does not returned any data',
  id: 'jD5zIwBHpwZeCgFF',
});

export const queryWithUnsupportedVisualization = defineMessage({
  defaultMessage: 'Above Query is Not Suitable for DataTable, Pls change Query',
  description: 'Message when query does not support dataTable',
  id: '15EaKQ4XTS7VwheQ',
});

export const emptyContainerMessage = defineMessage({
  defaultMessage: 'Click Run Query Button to start fetching entites',
  description: 'message when run query button is idle',
  id: '1CnPRNwVWbY1mr4u',
});
