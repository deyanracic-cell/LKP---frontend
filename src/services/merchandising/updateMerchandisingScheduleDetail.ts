import { createAsyncThunk } from '@reduxjs/toolkit';
import { notification } from 'antd';
import dayjs from 'dayjs';

import { updateMerchandisingScheduleDetailMutation } from '../../api/merchandisingSchedule/api';
import { ThunkConfig } from '../../redux/store';
import {
    getMerchandisingScheduleDetailSelectors,
    selectAllDaysForWh,
    workingHoursSelector,
} from '../../selectors/merchandising/merchandisingScheduleDetailPageSelectors';
import { IScheduleDetailApi } from '../../types/merchandisingScheduleDetail';
import { buildProductGroupsForSave } from '../../utils/merchandising';

export const updateMerchandisingScheduleDetail = createAsyncThunk<
    boolean,
    void,
    ThunkConfig<string>
>(
    'merchandisingDetail/updateScheduleDetail',
    // eslint-disable-next-line consistent-return
    async (_: void, { rejectWithValue, dispatch, getState }) => {
        const state = getState();

        const { scheduleDetail, waresGroupsByWh } = getMerchandisingScheduleDetailSelectors(state);

        if (!scheduleDetail || !scheduleDetail.guid) {
            return rejectWithValue('Ошибка при сохранении графика');
        }

        const supplierId = getState().user.currentSupplier?.id;
        const workingHours = workingHoursSelector(state);

        const workingHoursPayload = workingHours?.map((wh) => ({
            ...wh,
            schedule: selectAllDaysForWh(wh.guid)(state),
        }));

        const { period, ...restScheduleDetail } = scheduleDetail;
        const data: IScheduleDetailApi & { supplierId: string } = {
            ...restScheduleDetail,
            workingHours: workingHoursPayload,
            period: dayjs(period).format('YYYY-MM-DD'),
            productGroups: buildProductGroupsForSave(waresGroupsByWh).map((el) => {
                return {
                    ...el,
                    productGroup: el.productGroup,
                };
            }),
            supplierId,
        };

        try {
            await dispatch(
                updateMerchandisingScheduleDetailMutation({
                    guid: scheduleDetail.guid,
                    body: data,
                }),
            ).unwrap();

            notification.open({
                type: 'success',
                message: '',
                description: 'Сохранено',
            });

            return true;
        } catch (e) {
            return false;
        }
    },
);
