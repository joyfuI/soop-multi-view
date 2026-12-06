import { useQueries } from '@tanstack/solid-query';
import type { Accessor } from 'solid-js';

import getHomeBroad from '../api/getHomeBroad';

const useHomeBroadQuery = (ids: Accessor<string[]>) => {
  return useQueries(() => ({
    queries: ids().map((id) => ({
      queryKey: [id, 'getHomeBroad'],
      queryFn: ({ signal }) => getHomeBroad(id, signal),
      staleTime: 60000,
      refetchInterval: 60000,
      refetchIntervalInBackground: false,
    })),
  }));
};

export default useHomeBroadQuery;
