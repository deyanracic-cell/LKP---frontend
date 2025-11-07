import { useCallback, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

import { Form, Spin } from 'antd';
import { outsourcingApi } from 'api/outsourcing/api';
import {
    IOutsourcingSheetCompletedReport,
    IOutsourcingSheetCompletedRequest,
} from 'api/outsourcing/types';
import dayjs from 'dayjs';
import { openNotification } from 'modules/common';
import { printPage } from 'modules/print/utils';
import { uuidv4 } from 'modules/undersupply';
import { IRootState } from 'redux/reducers/state';
import { DateFormat } from 'types';

import { OutsourcingSheetCompletedReportBody } from './body';
import { OutsourcingSheetCompletedReportHeader } from './header';

import '../styles.css';

export const OutsourcingSheetCompletedReportForm = () => {
    const currentSupplier = useSelector((state: IRootState) => state.user.currentSupplier);
    const stateCommon = useSelector((state: IRootState) => state.common);
    const stateOutsourcingPeriod = useSelector((state: IRootState) => state.outsourcing.period);
    const [reportResult, setReportResult] = useState({
        dateFrom: new Date(),
        dateTo: new Date(),
        reports: [] as IOutsourcingSheetCompletedReport[],
    });
    const [form] = Form.useForm();

    const { data: workTypesResponse, isFetching: loadingWorkTypes } =
        outsourcingApi.endpoints.getWorkTypes.useQuery();

    const [sheetCompletedReportPerformFetch, { isLoading: loading }] =
        outsourcingApi.endpoints.getSheetCompletedReport.useMutation();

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
                stores:
                    formValues.checkStores &&
                    formValues.checkStores.length !== stateCommon.availableStores.length
                        ? formValues.checkStores.map((param: string) => ({
                              store: param,
                          }))
                        : [],
                typeWorks: formValues.workTypes
                    ? formValues.workTypes.map((guid: string) => ({
                          typeWork: guid,
                      }))
                    : [],
                employees: formValues.employees
                    ? formValues.employees.map((f: { employeeId: string }) => ({
                          employee: f.employeeId,
                      }))
                    : [],
                separate: formValues.separate ?? false,
            };
            try {
                const res = await sheetCompletedReportPerformFetch(requestData).unwrap();
                const reportsWithID = (res?.data?.reports || [])?.map((r) => ({
                    ...r,
                    id: uuidv4(),
                }));
                setReportResult({ ...res.data, reports: reportsWithID });
                openNotification('success', 'Готово', 'Отчёт сформирован');
            } catch {
                /* empty */
            }
        });
    }, [
        sheetCompletedReportPerformFetch,
        currentSupplier.id,
        form,
        stateCommon.availableStores.length,
    ]);

    const printTemplate = (template: JSX.Element) => {
        printPage('Лист учёта услуг', template);
    };

    return (
        <div className="OutsourcingSheetCompletedReportForm" id="sheet-completed-content">
            <Spin size="large" spinning={loading || loadingWorkTypes}>
                <Form
                    form={form}
                    layout="horizontal"
                    size="small"
                    labelCol={{ span: 6 }}
                    wrapperCol={{ span: 18 }}
                >
                    <OutsourcingSheetCompletedReportHeader
                        loading={loading || loadingWorkTypes}
                        generateReport={generateReport}
                        form={form}
                        workTypes={workTypesResponse || []}
                        stateCommon={stateCommon}
                    />
                    <OutsourcingSheetCompletedReportBody
                        reportResult={reportResult}
                        supplier={currentSupplier.value}
                        printTemplate={printTemplate}
                    />
                </Form>
            </Spin>
        </div>
    );
};
