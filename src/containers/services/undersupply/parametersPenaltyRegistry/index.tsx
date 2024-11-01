import React, { useEffect, useState } from "react";
import { ParametersPenaltyRegistryContainerPropsType } from "types";
import { Form } from "antd";
import { ParametersPenaltyRegistryForm } from "components/services/undersupply/parametersPenaltyRegistry";
import { useSelector } from "react-redux";
import { IRootState } from "redux/reducers/state";
import { LIST_MANAGER_SOLUTIONS_STATUS, LIST_PROMO } from "const/constants";

export const ParametersPenaltyRegistryContainer: React.FC<
  ParametersPenaltyRegistryContainerPropsType
> = (props) => {
  const [form] = Form.useForm();
  const [newPeriod, setNewPeriod] = useState(props.period);
  // const [segmentsParamsValue, setSegmentsParamsValue] = useState([])
  // const [producersParamsValue, setProducersParamsValue] = useState([])
  // const [storeFormatsParamsValue, setStoreFormatsParamsValue] = useState([])
  // const [managerSolutionsStatusParamsValue, setManagerSolutionsStatusParamsValue] =
  //     useState([])
  // const [isPromo, setIsPromo] = useState(false)

  const stateCommon = useSelector((state: IRootState) => state.common)
  const applyParameters = () => {
    if (newPeriod !== props.period) {
      props.setPeriod(newPeriod);
    }
  };

  // useEffect(() => {
  //   props.onFilterChange({
  //       segments: segmentsParamsValue,
  //       producers: producersParamsValue,
  //       storeFormats: storeFormatsParamsValue,
  //       isPromo: isPromo,
  //       managerSolutionStatus: managerSolutionsStatusParamsValue,
  //   })
  // }, [
  //     newPeriod,
  //     segmentsParamsValue,
  //     producersParamsValue,
  //     storeFormatsParamsValue,
  //     managerSolutionsStatusParamsValue,
  //     isPromo,
  // ])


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
          setParametersVisible={props.setParametersVisible}
          setSegmentsParamsValue={props.setSegmentsParamsValue}
          setProducersParamsValue={props.setProducersParamsValue}
          setStoreFormatsParamsValue={props.setStoreFormatsParamsValue}
          setManagerSolutionsStatusParamsValue={
              props.setManagerSolutionsStatusParamsValue
          }
          setIsPromo={props.setIsPromo}
          applyParameters={applyParameters}
          period={props.period}
          datePickerOnChangeHandler={datePickerOnChangeHandler}
          setDefaultParameters={setDefaultParameters}
          stateCommon={stateCommon}
          listPromo={LIST_PROMO}
          listManagerSolutionsStatus={LIST_MANAGER_SOLUTIONS_STATUS}
      />
  )
};
