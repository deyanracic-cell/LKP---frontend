import { Dispatch, FC, SetStateAction, useCallback, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

import { Form } from 'antd';
import { outsourcingApi } from 'api/outsourcing/api';
import { ModalParamsShopsComponent } from 'components/main/modalParamsShop';
import dayjs from 'dayjs';
import { openNotification } from 'modules/common';
import { commonActions, outsourcingActions } from 'redux/actions';
import { IRootState } from 'redux/reducers/state';
import { useAppDispatch } from 'redux/store';
import { DateFormat, DatePickerType, IPeriodString } from 'types';
import { checkSelectedStores } from 'utils/checkSelectedStores';

interface IModalParamsShopsContainerProps {
    parametersVisible: boolean;
    setParametersVisible: Dispatch<SetStateAction<boolean>>;
    formatsParamsValue: string[];
    setFormatsParamsValue: Dispatch<SetStateAction<string[]>>;
    citiesParamsValue: string[];
    setCitiesParamsValue: Dispatch<SetStateAction<string[]>>;
    period: IPeriodString;
    applyParameters: (period: IPeriodString) => void;
    periodVisible: boolean;
}

export const ModalParamsShopsContainer: FC<IModalParamsShopsContainerProps> = (props) => {
    const dispatch = useAppDispatch();
    const stateCommon = useSelector((state: IRootState) => state.common);
    const currentSupplier = useSelector((state: IRootState) => state.user.currentSupplier);
    const [newStartDate, setNewStartDate] = useState(props.period.startDate);
    const [newEndDate, setNewEndDate] = useState(props.period.endDate);
    const [newChkStores, setCheckStoresValue] = useState<string[]>([]);
    const [needReload, setNeedReload] = useState(false);
    const [employeesValue, setEmployeesValues] = useState<string[]>([]);
    const [form] = Form.useForm();
    const { data: listSelectEmployees, isLoading: isLoadingEmployees } =
        outsourcingApi.endpoints.getOtsourcingEmployees.useQuery(
            {
                supplierCode: currentSupplier.id,
                stores: 'None',
            },
            { skip: !props.parametersVisible },
        );

    useEffect(() => {
        dispatch(
            commonActions.getFilterStores({
                formats: props.formatsParamsValue,
                cities: props.citiesParamsValue,
            }),
        );
    }, [props.formatsParamsValue, props.citiesParamsValue, dispatch]);

    const applyParameters = useCallback(() => {
        const selectedStores = checkSelectedStores(stateCommon.filterStores, newChkStores);

        if (selectedStores.length === 0) {
            openNotification('error', 'Ошибка', 'Не выбраны магазины!');
            return;
        }

        dispatch(commonActions.loadCheckStores(selectedStores));
        dispatch(outsourcingActions.setCheckFilterApplicationEmployees(employeesValue));
        props.setParametersVisible(false);
        props.applyParameters({
            startDate: newStartDate,
            endDate: newEndDate,
        });
    }, [
        employeesValue,
        dispatch,
        newChkStores,
        newEndDate,
        newStartDate,
        props,
        stateCommon.filterStores,
    ]);

    useEffect(() => {
        if (needReload) {
            applyParameters();
            setNeedReload(false);
        }
    }, [needReload]);

    useEffect(() => {
        const stores = stateCommon.filterStores.map((param) => param.id);
        form.setFieldsValue({ stores });
        setCheckStoresValue(stores);
    }, [stateCommon.filterStores]);

    useEffect(() => {
        form.setFieldsValue({
            formats: stateCommon.availableFormats.map((param) => param.id),
            cities: stateCommon.availableCities.map((param) => param.id),
            stores: stateCommon.availableStores.map((param) => param.id),
        });
    }, [stateCommon.availableFormats, stateCommon.availableCities, stateCommon.availableStores]);

    useEffect(() => {
        if (stateCommon.checkStores?.length > 0) {
            const stores = stateCommon.checkStores.map((param) => param.id);
            form.setFieldsValue({ stores });
            setCheckStoresValue(stores);
        }
    }, [stateCommon.checkStores]);

    useEffect(() => {
        form.setFieldsValue({
            period: [
                dayjs(props.period.startDate, DateFormat.toStringDD),
                dayjs(props.period.endDate, DateFormat.toStringDD),
            ],
        });
        setNewStartDate(props.period.startDate);
        setNewEndDate(props.period.endDate);
    }, [props.period]);

    const datePickerOnChangeHandler = (date: DatePickerType, dateString: string[]) => {
        if (date === null) {
            setNewStartDate(props.period.startDate);
            setNewEndDate(props.period.endDate);
        } else {
            setNewStartDate(dateString[0]);
            setNewEndDate(dateString[1]);
        }
    };

    const setDefaultParameters = () => {
        form.setFieldsValue({
            period: [
                dayjs(props.period.startDate, DateFormat.toStringDD),
                dayjs(props.period.endDate, DateFormat.toStringDD),
            ],
            formats: stateCommon.availableFormats.map((param) => param.id),
            cities: stateCommon.availableCities.map((param) => param.id),
            stores: stateCommon.availableStores.map((param) => param.id),
        });
        setCheckStoresValue(stateCommon.availableStores.map((param) => param.id));
        dispatch(commonActions.loadFilterStores(stateCommon.availableStores));
        setNeedReload(true);
    };

    return (
        <ModalParamsShopsComponent
            form={form}
            parametersVisible={props.parametersVisible}
            listEmployees={
                listSelectEmployees?.data?.tableContent
                    ? listSelectEmployees?.data?.tableContent
                    : []
            }
            isLoadingEmployees={isLoadingEmployees}
            setParametersVisible={props.setParametersVisible}
            setEmployeesValues={setEmployeesValues}
            period={props.period}
            stateCommon={stateCommon}
            applyParameters={applyParameters}
            datePickerOnChangeHandler={datePickerOnChangeHandler}
            setDefaultParameters={setDefaultParameters}
            formatsParamsValue={props.formatsParamsValue}
            setFormatsParamsValue={props.setFormatsParamsValue}
            citiesParamsValue={props.citiesParamsValue}
            setCitiesParamsValue={props.setCitiesParamsValue}
            setCheckStoresValue={setCheckStoresValue}
            periodVisible={props.periodVisible}
        />
    );
};
