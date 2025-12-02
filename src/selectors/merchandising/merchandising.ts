// общие селекторы для всего модуля мерчандайзинга
import { merchandisingAvailableFormats } from 'const/merchandising';
import { createSelector } from 'reselect';

import { getAvailableFormats, getStores } from '../common';

export const getMerchandisingAvailableStores = createSelector([getStores], (stores) =>
    stores.filter((store) => merchandisingAvailableFormats.includes(store.format.id)),
);

export const getMerchandisingAvailableFormats = createSelector([getAvailableFormats], (stores) =>
    stores.filter((format) => merchandisingAvailableFormats.includes(format.id)),
);

export const getAvailableFormatsIds = createSelector(
    [getMerchandisingAvailableFormats],
    (formats) => formats.map((s) => s.id),
);
