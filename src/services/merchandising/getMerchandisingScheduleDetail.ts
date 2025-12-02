import { createAsyncThunk } from '@reduxjs/toolkit';

import { getMerchandisingScheduleDetailQuery } from '../../api/merchandisingSchedule/api';
import { IScheduleDetailResponse } from '../../api/merchandisingSchedule/types';
import { ThunkConfig } from '../../redux/store';

export const getMerchandisingScheduleDetail = createAsyncThunk<
    IScheduleDetailResponse,
    { guid: string; supplierId: string },
    ThunkConfig<string>
>('merchandisingDetail/getScheduleDetail', async ({ guid, supplierId }, { dispatch }) => {
    const response = await dispatch(
        getMerchandisingScheduleDetailQuery(
            {
                guid,
                params: { supplierId },
            },
            {
                forceRefetch: true,
            },
        ),
    ).unwrap();

    return response;
});
