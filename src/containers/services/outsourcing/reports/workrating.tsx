import { useCallback, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

import { Form } from 'antd';
import { outsourcingApi } from 'api/outsourcing/api';
import {
    IOutsourcingSheetCompletedRequest,
    IOutsourcingWorkRaitingData,
} from 'api/outsourcing/types';
import { OutsourcingWorkRatingForm } from 'components/services/outsourcing/reports/workrating';
import dayjs from 'dayjs';
import { openNotification } from 'modules/common';
import { printPage } from 'modules/print/utils';
import { IRootState } from 'redux/reducers/state';
import { DateFormat } from 'types';

const OutsourcingReportWorkRatingContainer = () => {
    const [form] = Form.useForm();
    const user = useSelector((state: IRootState) => {
        return state.user;
    });
    const currentSupplier = useSelector((state: IRootState) => {
        return state.user.currentSupplier;
    });
    const stateCommon = useSelector((state: IRootState) => {
        return state.common;
    });
    const stateOutsourcingPeriod = useSelector((state: IRootState) => {
        return state.outsourcing.period;
    });
    const [reportResult, setReportResult] = useState<IOutsourcingWorkRaitingData>({
        dateFrom: new Date(),
        dateTo: new Date(),
        rows: [],
    });
    const { data: workTypesResponse, isFetching: loadingWorkTypes } =
        outsourcingApi.endpoints.getWorkTypes.useQuery();
    const [sheetCompletedReportWorkRaitingFetch, { isLoading: loading }] =
        outsourcingApi.endpoints.getSheetWorkRaitingReport.useMutation();
    const { data: dataEmployees, isFetching: loadingEmployees } =
        outsourcingApi.endpoints.getOutsourcingEmployees.useQuery({
            supplierCode: currentSupplier.id,
            stores: '',
        });

    useEffect(() => {
        form.setFieldsValue({
            period: [
                dayjs(stateOutsourcingPeriod.startDate, DateFormat.toStringDD),
                dayjs(stateOutsourcingPeriod.endDate, DateFormat.toStringDD),
            ],
        });
    }, [form, stateOutsourcingPeriod]);

    const generateReport = useCallback(async () => {
        form.validateFields().then(async (formValues) => {
            const requestData: IOutsourcingSheetCompletedRequest = {
                supplierCode: currentSupplier.id,
                dateFrom: dayjs(formValues.period[0], DateFormat.toStringDDDot).format(),
                dateTo: dayjs(formValues.period[1], DateFormat.toStringDDDot).format(),
                stores: formValues.checkStores ? formValues.checkStores : [],
                typeWorks: formValues.workTypes ? formValues.workTypes : [],
                employees: formValues.workEmployees ? formValues.workEmployees : [],
                separate: formValues.separate ? formValues.separate : false,
            };
            try {
                const res = await sheetCompletedReportWorkRaitingFetch(requestData).unwrap();
                setReportResult(res.data);
                openNotification('success', 'Готово', 'Отчёт сформирован');
            } catch {
                /* empty */
            }
        });
    }, [sheetCompletedReportWorkRaitingFetch, currentSupplier.id, form]);

    const printTemplate = useCallback(async (template: JSX.Element) => {
        printPage('Оценки качества работ', template);
    }, []);

    if (!user?.currentSupplier?.value) {
        return null;
    }

    return (
        <OutsourcingWorkRatingForm
            form={form}
            workTypes={workTypesResponse}
            generateReport={generateReport}
            loading={loading || loadingWorkTypes || loadingEmployees}
            stateCommon={stateCommon}
            reportResult={reportResult}
            employees={dataEmployees?.data.tableContent ? dataEmployees.data.tableContent : []}
            supplier={currentSupplier.value}
            printTemplate={printTemplate}
        />
    );
};

export default OutsourcingReportWorkRatingContainer;
