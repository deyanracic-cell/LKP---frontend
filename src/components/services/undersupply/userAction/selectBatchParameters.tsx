import { Input, Button, Modal, Select, Typography, notification } from "antd";
import { undersupplyApi } from "api/undersupply/api";
import { BatchParametersApiType } from "api/undersupply/types";
import { inputContainOption } from "modules/antd/utils";
import { checkFetchErrorMessage, openNotification } from "modules/common";
import React, { Fragment } from "react";
import {
  ISelectBatchParametersPropsType,
  UserActionFormPropsType,
} from "types";
import "./styles.css";

const { Option } = Select;
const { Title } = Typography;
const { TextArea } = Input;

function defaultBatchParameters() {
  return [
    {
      id: "default",
      value: "текущей строки",
    },
  ];
}

const getBatchParameters = (data: BatchParametersApiType | undefined) => {
  // let batchParameters = [];
  let batchParameters = defaultBatchParameters();
  if (data === undefined) return;
  if (data.quantityOfGoods > 1) {
    batchParameters.push({
      id: "document",
      value: "всех товаров текущего заказа",
    });
  }
  if (data.quantityOfStores > 1) {
    batchParameters.push({
      id: "stores",
      value: "всех магазинов на дату заказа",
    });
  }
  if (data.quantityOfDocuments > 1) {
    batchParameters.push({
      id: "allDocuments",
      value: "текущего товара во всех заказах",
    });
  }
  return batchParameters;
};
export const SelectBatchParameters: React.FC<
  ISelectBatchParametersPropsType
> = (props) => {
  const {
    data: batchParametersResponse,
    error,
    isLoading,
  } = undersupplyApi.endpoints.getBatchParameters.useQuery(
    props.batchParametersRequest
  );
  let content;
  if (error) {
    openNotification(
        'error',
        'Ошибка',
        checkFetchErrorMessage(error)
    )

    content = "";
  } else if (isLoading) {
  } else {
    content = getBatchParameters(batchParametersResponse?.data)?.map((param) => (
          // @ts-ignore
          <Option key={param.id}>{param.value}</Option>
        ))
    
  }
  return <Select
    className="select-batchParameters"
    placeholder="Укажите операцию"
    value={props.batchParameterValue}
    onChange={(value) => {
      props.setBatchParameterValue(value);
    }}
  >{content}</Select>;
};
