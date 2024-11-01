import React, { useState } from "react";
import { ParametersPenaltyRegistryContainerPropsType } from "types";
import { Form } from "antd";
import { ParametersPenaltyRegistryForm } from "components/services/undersupply/parametersPenaltyRegistry";
import { useSelector } from "react-redux";
import { IRootState } from "redux/reducers/state";

export const ParametersPenaltyRegistryContainer: React.FC<
  ParametersPenaltyRegistryContainerPropsType
> = (props) => {
  const [form] = Form.useForm();
  const [newPeriod, setNewPeriod] = useState(props.period);
  const [formatsParamsValue, setFormatsParamsValue] = useState(false)

  const stateCommon = useSelector((state: IRootState) => state.common)
  const applyParameters = () => {
    if (newPeriod !== props.period) {
      props.setPeriod(newPeriod);
    }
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
          setParametersVisible={props.setParametersVisible}
          setFormatsParamsValue={setFormatsParamsValue}
          applyParameters={applyParameters}
          period={props.period}
          datePickerOnChangeHandler={datePickerOnChangeHandler}
          setDefaultParameters={setDefaultParameters}
          stateCommon={stateCommon}
      />
  )
};
