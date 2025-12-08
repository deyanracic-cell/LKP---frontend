import { createEntityAdapter, EntityState, PayloadAction } from '@reduxjs/toolkit';
import dayjs, { Dayjs } from 'dayjs';
import { getMerchandisingScheduleDetail } from 'services/merchandising/getMerchandisingScheduleDetail';
import {
    IProductGroup,
    IScheduleDetail,
    IScheduleDetailApi,
    IWorkingHour,
    IWorkingHourSchedule,
} from 'types/merchandisingScheduleDetail';

import { IScheduleSlot } from '../../../utils/merchandising/scheduleTemplates/applyScheduleTemplateHelpers';
import { buildSlice } from '../../buildSlice';

export type ProductGroupNoGuidsStrict = Omit<IProductGroup, 'guids'> & {
    guids?: never;
};

// создаем адаптеры для рабочих часов, расписания и групп товаров
export const workingHoursAdapter = createEntityAdapter<IWorkingHour>({
    selectId: (wh) => wh.guid,
});

export const workingHourScheduleAdapter = createEntityAdapter<IWorkingHourSchedule>({
    selectId: (schedule) => schedule.dayNumber,
});

export const waresGroupAdapter = createEntityAdapter<ProductGroupNoGuidsStrict>({
    selectId: (g) => g.productGroup,
});

export interface IMerchandisingScheduleDetailState {
    isLoading?: boolean;
    isMerchandisersModalOpened?: boolean;
    checkedStores: string[];
    scheduleDetail: IScheduleDetail;

    workingHours: EntityState<IWorkingHour>;

    period: [Dayjs | null, Dayjs | null] | null;
    selectedWorkingHours: IWorkingHour[];
    merchStr: string;

    scheduleAdapter: Record<string, EntityState<IWorkingHourSchedule>>;

    waresGroupsByWh: Record<string, EntityState<ProductGroupNoGuidsStrict>>;
}

const initialState: IMerchandisingScheduleDetailState = {
    checkedStores: [],

    scheduleDetail: {
        comment: '',
        status: '',
        productGroups: [],
        workingHours: [],
        period: dayjs(),
    },
    workingHours: workingHoursAdapter.getInitialState(),
    scheduleAdapter: {},
    waresGroupsByWh: {},

    period: [dayjs().startOf('month'), dayjs().endOf('month')],
    selectedWorkingHours: [],

    merchStr: '',
};

const ensureScheduleBucketForWh = (state: IMerchandisingScheduleDetailState, whGuid: string) => {
    if (!state.scheduleAdapter[whGuid]) {
        state.scheduleAdapter[whGuid] = workingHourScheduleAdapter.getInitialState();
    }
    return state.scheduleAdapter[whGuid];
};

const hydrateScheduleFromApi = (
    state: IMerchandisingScheduleDetailState,
    data: IScheduleDetailApi,
) => {
    // 1. scheduleDetail
    state.scheduleDetail = {
        ...data,
        period: dayjs(data.period),
    };

    // 2. рабочие часы
    workingHoursAdapter.setAll(state.workingHours, data.workingHours);

    // 3. расписание по дням
    state.scheduleAdapter = {};
    data.workingHours.forEach((wh) => {
        ensureScheduleBucketForWh(state, wh.guid);
        state.scheduleAdapter[wh.guid] = {
            ids: wh.schedule.map((d) => d.dayNumber),
            entities: Object.fromEntries(wh.schedule.map((d) => [d.dayNumber, d] as const)),
        };
    });

    // 4. группы товаров по мерчам
    const byWh: Record<string, ProductGroupNoGuidsStrict[]> = {};
    data.productGroups.forEach((rg) => {
        const group: ProductGroupNoGuidsStrict = {
            productGroup: rg.productGroup,
            name: rg.name,
        };
        rg.guids.forEach((whGuid) => {
            if (!byWh[whGuid]) {
                byWh[whGuid] = [];
            }
            byWh[whGuid].push(group);
        });
    });

    state.waresGroupsByWh = {};
    Object.entries(byWh).forEach(([whGuid, list]) => {
        state.waresGroupsByWh[whGuid] = {
            ids: list.map((g) => g.productGroup),
            entities: Object.fromEntries(list.map((g) => [g.productGroup, g] as const)),
        };
    });
};

const merchandisingScheduleDetailPageSlice = buildSlice({
    name: 'MerchandisingPage',
    initialState,
    reducers: {
        setIsMerchandisersModalOpened(state, action: PayloadAction<boolean>) {
            state.isMerchandisersModalOpened = action.payload;
        },
        // ====
        setCheckedStores(state, action: PayloadAction<string[]>) {
            state.checkedStores = action.payload;
        },
        setScheduleDetail(state, action: PayloadAction<IScheduleDetail>) {
            state.scheduleDetail = action.payload;
        },

        setScheduleFromApi(state, action: PayloadAction<IScheduleDetailApi>) {
            hydrateScheduleFromApi(state, action.payload);
        },

        // добавить мерча
        addWorkingHour(state, action: PayloadAction<IWorkingHour[]>) {
            workingHoursAdapter.addMany(state.workingHours, action.payload);
        },
        setScheduleDetailPeriod(state, action: PayloadAction<IScheduleDetail['period']>) {
            state.scheduleDetail = {
                ...state.scheduleDetail,
                period: action.payload,
            };
        },
        // удалить мерча
        removeWorkingHour(state, action: PayloadAction<IWorkingHour['guid']>) {
            workingHoursAdapter.removeOne(state.workingHours, action.payload);
        },

        // изменить магазин
        setStoreForWorkingHour(
            state,
            action: PayloadAction<{
                store: string;
                storeName: string;
                workingHourGUID: string;
            }>,
        ) {
            const { workingHourGUID, store, storeName } = action.payload;
            workingHoursAdapter.updateOne(state.workingHours, {
                id: workingHourGUID,
                changes: { store, storeName },
            });
        },

        // изменить группы товаров
        setWaresGroupsForWorkingHour(
            state,
            action: PayloadAction<{
                workingHourGUID: string;
                groups: ProductGroupNoGuidsStrict[];
            }>,
        ) {
            const { workingHourGUID, groups } = action.payload;

            const ids = groups.map((g) => g.productGroup);
            const entities = Object.fromEntries(groups.map((g) => [g.productGroup, g] as const));

            // 👇 важно: новая ссылка и у бакета, и у waresGroupsByWh в целом
            state.waresGroupsByWh = {
                ...state.waresGroupsByWh,
                [workingHourGUID]: { ids, entities },
            };
        },

        setPeriod(state, action: PayloadAction<[Dayjs | null, Dayjs | null] | null>) {
            if (action.payload) {
                state.period = [action.payload[0], action.payload[1]];
            }
        },
        setSelectedWorkingHours(state, action: PayloadAction<IWorkingHour[]>) {
            state.selectedWorkingHours = action.payload;
        },

        setWorkingHourTime(
            state,
            action: PayloadAction<{
                whGuid: string;
                dayNumber: number;
                start: string;
                end: string;
            }>,
        ) {
            const { whGuid, dayNumber, start, end } = action.payload;
            const bucket = ensureScheduleBucketForWh(state, whGuid); // ← пользуемся helper'ом
            workingHourScheduleAdapter.upsertOne(bucket, {
                dayNumber,
                start,
                end,
            });
        },
        addWorkingHourTime: (
            state,
            action: PayloadAction<{
                whGuid: string;
                dayNumber: number;
                start: string;
                end: string;
            }>,
        ) => {
            const { whGuid, dayNumber, start, end } = action.payload;
            const bucket = ensureScheduleBucketForWh(state, whGuid); // ← добавили
            workingHourScheduleAdapter.addOne(bucket, { dayNumber, start, end });
        },

        clearWorkingHours(
            state,
            action: PayloadAction<{
                whGuid: string;
            }>,
        ) {
            const { whGuid } = action.payload;
            const bucket = ensureScheduleBucketForWh(state, whGuid);

            workingHourScheduleAdapter.removeAll(bucket);
        },

        removeWorkingHourTime: (
            state,
            action: PayloadAction<{
                whGuid: string;
                dayNumber: number;
            }>,
        ) => {
            workingHourScheduleAdapter.removeOne(
                state.scheduleAdapter[action.payload.whGuid],
                action.payload.dayNumber,
            );
        },
        resetDetail(state) {
            // оставляем внешний period (фильтр по дате страницы),
            // но чистим всё, что связано с выбранным графиком
            state.selectedWorkingHours = [];
            state.checkedStores = [];

            // очищаем рабочие часы и связанные адаптеры
            workingHoursAdapter.removeAll(state.workingHours);
            state.scheduleAdapter = {};
            state.waresGroupsByWh = {};

            state.scheduleDetail = {
                comment: '',
                status: '',
                productGroups: [],
                workingHours: [],
                period: dayjs(),
            };
        },

        clearAllMerchandisers(state) {
            // 1) список мерчей
            workingHoursAdapter.removeAll(state.workingHours);

            // 2) слоты расписаний
            state.scheduleAdapter = {};

            // 3) группы по мерчам
            state.waresGroupsByWh = {};

            // 4) мультивыбор
            state.selectedWorkingHours = [];

            // 5) очистить связанные массивы в деталке (но не сбрасывать период/коммент/статус)
            state.scheduleDetail = {
                ...state.scheduleDetail,
                workingHours: [],
                productGroups: [],
            };
        },

        setMerchStr(state, action: PayloadAction<string>) {
            state.merchStr = action.payload;
        },
        applyTemplate(
            state,
            action: PayloadAction<{
                whGuid: string;
                slots: IScheduleSlot[];
            }>,
        ) {
            const { whGuid, slots } = action.payload;

            // если вдруг придёт пусто — просто выходим
            if (!slots.length) {
                return;
            }

            const prevBucket =
                state.scheduleAdapter[whGuid] ?? workingHourScheduleAdapter.getInitialState();

            // создаём новый bucket и ЯВНО кладём его в state
            state.scheduleAdapter[whGuid] = workingHourScheduleAdapter.setAll(prevBucket, slots);
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(getMerchandisingScheduleDetail.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(getMerchandisingScheduleDetail.fulfilled, (state, action) => {
                state.isLoading = false;

                const { data } = action.payload;

                hydrateScheduleFromApi(state, data);
            })
            .addCase(getMerchandisingScheduleDetail.rejected, (state) => {
                state.isLoading = false;
            });
    },
});

export const {
    actions: merchandisingScheduleDetailPageActions,
    reducer: merchandisingScheduleDetailPageReducer,
    useActions: useMerchandisingScheduleDetailPageActions,
} = merchandisingScheduleDetailPageSlice;
