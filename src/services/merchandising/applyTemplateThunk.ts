import { createAsyncThunk } from '@reduxjs/toolkit';

import { merchandisingScheduleTemplatesApi } from '../../api/merchandisingScheduleTemlates/api';
import { merchandisingScheduleDetailPageActions } from '../../redux/slices/merchandising';
import { buildSchedule } from '../../utils/merchandising/scheduleTemplates/buildSchedule';

interface ApplyTemplateArgs {
    supplierId: string;
    templateGuid: string;
    targets: {
        whGuid: string;
        dateFrom: string;
    }[];
}

export const applyTemplateThunk = createAsyncThunk(
    'merchandising/applyTemplateThunk',
    async ({ supplierId, templateGuid, targets }: ApplyTemplateArgs, { dispatch }) => {
        try {
            const { data } = await dispatch(
                merchandisingScheduleTemplatesApi.endpoints.getTemplateByGUID.initiate({
                    supplierId,
                    guid: templateGuid,
                }),
            ).unwrap();

            const { fillingMethod, workSchedule } = data;

            targets.forEach(({ whGuid, dateFrom }) => {
                const slots = buildSchedule(fillingMethod, workSchedule, dateFrom);
                dispatch(merchandisingScheduleDetailPageActions.applyTemplate({ whGuid, slots }));
            });
        } catch (e) {
            //
        }
    },
);
