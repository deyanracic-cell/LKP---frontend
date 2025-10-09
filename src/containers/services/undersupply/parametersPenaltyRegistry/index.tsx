/* eslint-disable */

import React, { FC, useState } from 'react';
import { PenaltyRegistryFiltersParams, PeriodTypeUndersupply } from 'types';
import { Form } from 'antd';
import { ParametersPenaltyRegistryForm } from 'components/services/undersupply/parametersPenaltyRegistry';
import { useSelector } from 'react-redux';
import { IRootState } from 'redux/reducers/state';
import { LIST_MANAGER_SOLUTIONS_STATUS, LIST_PROMO } from 'const/constants';

interface IParametersPenaltyRegistryContainerProps {
    parametersVisible: boolean;
    onCloseFiltersModal: () => void;
    period: PeriodTypeUndersupply;
    setFiltersParams: (params: any) => void;
}

export const ParametersPenaltyRegistryContainer: FC<IParametersPenaltyRegistryContainerProps> = (
    props,
) => {
    const [form] = Form.useForm();
    const [newPeriod, setNewPeriod] = useState(props.period);
    const [segmentsParamsValue, setSegmentsParamsValue] = useState([]);
    const [producersParamsValue, setProducersParamsValue] = useState([]);
    const [storeFormatsParamsValue, setStoreFormatsParamsValue] = useState([]);
    const [managerSolutionsStatusParamsValue, setManagerSolutionsStatusParamsValue] = useState([]);
    const [isPromo, setIsPromo] = useState<boolean | null>(null);

    const stateCommon = useSelector((state: IRootState) => state.common);
    const applyParameters = () => {
        if (newPeriod !== props.period) {
            props.setFiltersParams((prev: PenaltyRegistryFiltersParams) => ({
                ...prev,
                period: newPeriod,
                segmentsParamsValue,
                producersParamsValue,
                storeFormatsParamsValue,
                managerSolutionsStatusParamsValue,
                isPromo,
            }));
        } else {
            props.setFiltersParams((prev: PenaltyRegistryFiltersParams) => ({
                ...prev,
                segmentsParamsValue,
                producersParamsValue,
                storeFormatsParamsValue,
                managerSolutionsStatusParamsValue,
                isPromo,
            }));
        }
        //     segmentsParamsValue: [],
        // producersParamsValue: [],
        // storeFormatsParamsValue: [],
        // managerSolutionsStatusParamsValue: [],
        // isPromo: null,

        // if (newPeriod !== props.period) {
        //     props.setPeriod(newPeriod);
        // }
    };

    const datePickerOnChangeHandler = (date: any, dateString: string[]) => {
        if (date === null) {
            setNewPeriod(props.period);
        } else {
            setNewPeriod({
                startDate: { dateString: dateString[0], dayjs: date[0] },
                endDate: { dateString: dateString[1], dayjs: date[1] },
            });
        }
    };

    const setDefaultParameters = () => {
        form.setFieldsValue({
            period: [props.period.startDate.dayjs, props.period.endDate.dayjs],
        });
    };

    return (
        <ParametersPenaltyRegistryForm
            form={form}
            parametersVisible={props.parametersVisible}
            onCloseFiltersModal={props.onCloseFiltersModal}
            setSegmentsParamsValue={setSegmentsParamsValue}
            setProducersParamsValue={setProducersParamsValue}
            setStoreFormatsParamsValue={setStoreFormatsParamsValue}
            setManagerSolutionsStatusParamsValue={setManagerSolutionsStatusParamsValue}
            setIsPromo={setIsPromo}
            applyParameters={applyParameters}
            period={props.period}
            datePickerOnChangeHandler={datePickerOnChangeHandler}
            setDefaultParameters={setDefaultParameters}
            stateCommon={stateCommon}
            listPromo={LIST_PROMO}
            listManagerSolutionsStatus={LIST_MANAGER_SOLUTIONS_STATUS}
        />
    );
};
