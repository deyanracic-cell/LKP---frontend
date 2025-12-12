import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

import { Form, Pagination, Spin } from 'antd';
import { outsourcingApi } from 'api/outsourcing/api';
import {
    IOutsourcingApplicationsRequest,
    IOutsourcingApplicationsTableRow,
} from 'api/outsourcing/types';
import dayjs, { Dayjs } from 'dayjs';
import { openNotification } from 'modules/common';
import { outsourcingActions } from 'redux/actions';
import { IRootState } from 'redux/reducers/state';
import { useAppDispatch } from 'redux/store';
import { DateFormat, IOutsourcingApplicationReportForm } from 'types';

import { transformFilter } from 'containers/services/outsourcing/body/applications/utils';

import { getApplicationEmployees, getGroupEmployeesByDateAndTask } from '../../utils';
import OutsourcingApplicationReportBody from './body';
import { OutsourcingApplicationReportHeader } from './header';

export interface IApplicationsData {
    period: Dayjs[];
    stores: string[];
    tableData: IOutsourcingApplicationsTableRow[];
}

const OutsourcingApplicationForm = () => {
    const dispatch = useAppDispatch();
    const [form] = Form.useForm<IOutsourcingApplicationReportForm>();
    const [applicationsData, setApplicationsData] = useState<IApplicationsData>(
        {} as IApplicationsData,
    );
    const [pagination, setPagination] = useState({ pageNumber: 1, pageSize: 100 });
    const [total, setTotal] = useState(0);
    const currentSupplier = useSelector((state: IRootState) => state.user.currentSupplier);
    const stateOutsourcingPeriod = useSelector((state: IRootState) => state.outsourcing.period);

    useEffect(() => {
        openNotification(
            'info',
            '',
            'Для отображения всех заявок в отчете необходимо выбрать максимально возможное количество строк на одной странице',
        );
    }, []);

    useEffect(() => {
        const period = [
            dayjs(stateOutsourcingPeriod.startDate, DateFormat.toStringDD),
            dayjs(stateOutsourcingPeriod.endDate, DateFormat.toStringDD),
        ];
        form.setFieldsValue({ period });
        setApplicationsData((prevState) => ({ ...prevState, period }));
    }, [form, stateOutsourcingPeriod]);

    const { data: workTypesList, isLoading: isLoadingWorkTypes } =
        outsourcingApi.endpoints.getWorkTypes.useQuery();

    const [getOutsourcingApplication, { data: dataApi, isLoading: isLoadingApplications }] =
        outsourcingApi.endpoints.getOutsourcingApplications.useMutation();

    useEffect(() => {
        if (!isLoadingApplications && dataApi) {
            const dataApplicationFiltered = dataApi?.data?.tableContent || [];
            dispatch(
                outsourcingActions.setApplicationEmployees(
                    getApplicationEmployees(dataApplicationFiltered),
                ),
            );
            dispatch(
                outsourcingActions.setApplicationEmployeesByDate(
                    getGroupEmployeesByDateAndTask(dataApplicationFiltered),
                ),
            );
            setApplicationsData((prevState) => ({
                ...prevState,
                tableData: dataApplicationFiltered,
            }));
        }
    }, [dataApi, dispatch, isLoadingApplications]);

    const generateReport = () => {
        form.validateFields().then(async (formValues) => {
            const { period, checkStores, workTypes } = formValues;
            const transformedFilters = transformFilter({
                stores: checkStores || [],
                typeWork: workTypes || [],
                period: { startDate: '', endDate: '' },
                direction: [],
                employeeGuid: [],
            });

            const payload: IOutsourcingApplicationsRequest = {
                supplierId: currentSupplier.id,
                dateFrom: dayjs(period[0], DateFormat.toStringDDDot).format(),
                dateTo: dayjs(period[1], DateFormat.toStringDDDot).format(),
                pagination: {
                    pageNumber: pagination.pageNumber,
                    pageSize: pagination.pageSize,
                },
                filter: transformedFilters,
                order: [],
            };

            try {
                const response = await getOutsourcingApplication(payload).unwrap();
                setTotal(response?.data?.pagesInfo?.total || 0);
                openNotification('success', 'Готово', 'Отчёт сформирован');
                setApplicationsData((prevState) => ({
                    ...prevState,
                    period,
                    stores: checkStores || [],
                }));
            } catch (error) {
                openNotification('error', 'Ошибка', `${error}`);
            }
        });
    };

    return (
        <div id="application-content">
            <Spin size="large" spinning={isLoadingWorkTypes || isLoadingApplications}>
                <Form
                    form={form}
                    layout="horizontal"
                    size="small"
                    labelCol={{ span: 6 }}
                    wrapperCol={{ span: 18 }}
                >
                    <OutsourcingApplicationReportHeader
                        form={form}
                        isDisabled={isLoadingWorkTypes || isLoadingApplications}
                        workTypes={workTypesList || []}
                        generateReport={generateReport}
                    />
                    <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                        <Pagination
                            current={pagination.pageNumber}
                            pageSize={pagination.pageSize}
                            total={total}
                            showSizeChanger
                            pageSizeOptions={[100, 200, 500, 1000]}
                            onChange={(p, ps) => setPagination({ pageNumber: p, pageSize: ps })}
                        />
                    </div>
                    <OutsourcingApplicationReportBody data={applicationsData} />
                </Form>
            </Spin>
        </div>
    );
};

export default OutsourcingApplicationForm;
