import { DeactivateReasonEnum } from './merchandisers';

export interface IMerchandisersDeactivationReportItem {
    merchandiser: string; // guid
    merchandiserName: string;
    period: string; // date iso
    reasonForDeactivation: DeactivateReasonEnum;
    comment: string;
    userName: string;
}
