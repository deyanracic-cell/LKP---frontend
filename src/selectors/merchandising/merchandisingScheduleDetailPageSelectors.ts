import {
    waresGroupAdapter,
    workingHoursAdapter,
    workingHourScheduleAdapter,
} from 'redux/slices/merchandising';
import { createSelector } from 'reselect';

import { IRootState } from '../../redux/reducers/state';
import { getMerchandisingAvailableStores } from './merchandising';

export const getFilteredStoreIds = createSelector([getMerchandisingAvailableStores], (stores) =>
    stores.map((s) => s.id),
);

export const checkedStoresSelector = (state: IRootState) =>
    state.merchandisingScheduleDetail.checkedStores;

const merchStrSelector = (state: IRootState) => state.merchandisingScheduleDetail.merchStr;

// селекторы адаптера
export const workingHoursStateSelector = workingHoursAdapter.getSelectors<IRootState>(
    (s) => s.merchandisingScheduleDetail.workingHours,
);

export const workingHoursSelector = workingHoursStateSelector.selectAll;

export const filteredWorkingHoursSelector = createSelector(
    [workingHoursSelector, checkedStoresSelector, merchStrSelector],
    (hours, checkedStores, merchStr) => {
        let result = hours;

        // 1) фильтр по магазинам (если что-то выбрано)
        if (checkedStores && checkedStores.length) {
            const set = new Set(checkedStores.map(String));
            result = result.filter((h) => set.has(String(h.store)));
        }

        // 2) фильтр по ФИО (если введена строка)
        const needle = (merchStr ?? '').trim().toLowerCase();
        if (needle) {
            result = result.filter((h) =>
                String(h.merchandiserName ?? '')
                    .toLowerCase()
                    .includes(needle),
            );
        }

        return result;
    },
);

export const makeWaresGroupSelectorsForWh = (whGuid: string) =>
    waresGroupAdapter.getSelectors<IRootState>(
        (state) =>
            state.merchandisingScheduleDetail.waresGroupsByWh[whGuid] ??
            waresGroupAdapter.getInitialState(),
    );

export const wareGroupsSelectorByWh = (whGuid: string) =>
    createSelector(makeWaresGroupSelectorsForWh(whGuid).selectAll, (rows) =>
        rows.map((g) => ({ id: g.productGroup, value: g.name })),
    );

export const waresGroupsSelector = (whGuid: string) =>
    waresGroupAdapter.getSelectors<IRootState>(
        (state) =>
            state.merchandisingScheduleDetail.waresGroupsByWh[whGuid] ??
            waresGroupAdapter.getInitialState(),
    ).selectAll;

export const getMerchandisingScheduleDetailSelectors = (state: IRootState) =>
    state.merchandisingScheduleDetail;

// селектор для конкретного мерча
export const makeDaySelectorsForWh = (whGuid: string) =>
    workingHourScheduleAdapter.getSelectors<IRootState>(
        (s) =>
            s.merchandisingScheduleDetail.scheduleAdapter[whGuid] ??
            workingHourScheduleAdapter.getInitialState(),
    );

export const selectAllDaysForWh = (whGuid: string) => (s: IRootState) =>
    makeDaySelectorsForWh(whGuid).selectAll(s);

// отдать конкретный день
export const getScheduleByWorkingHourGuidAndDay =
    (whGuid: string, dayOfMonth: number) => (s: IRootState) =>
        makeDaySelectorsForWh(whGuid).selectById(s, dayOfMonth);
