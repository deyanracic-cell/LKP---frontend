import { DeactivateReasonEnum } from '../../types/merchandisers';

export const DeactivateReasonLabels: Record<DeactivateReasonEnum, string> = {
    [DeactivateReasonEnum.Voluntary]: 'Увольнение по собственному',
    [DeactivateReasonEnum.Other]: 'Другое',
    [DeactivateReasonEnum.None]: '',
};
