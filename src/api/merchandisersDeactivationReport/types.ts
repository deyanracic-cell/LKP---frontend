import { IMerchandisersDeactivationReportItem } from '../../types/merchandisersDeactivationReport';
import { ICommonResponse } from '../types';

export interface DeactivationReportParams {
    startDate: string; // ISO date
    endDate: string; // ISO date
    supplierId: string;
    deactivationReason?: string;
}

export interface DeactivationReportResponse extends ICommonResponse {
    data: IMerchandisersDeactivationReportItem[];
}
