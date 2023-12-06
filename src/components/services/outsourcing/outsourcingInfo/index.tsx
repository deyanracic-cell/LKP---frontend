import React from "react";
import { Button, Card } from "antd";

import { NavLink } from "react-router-dom";
import { IOutsourcingInfoFormProps } from "types";
import { authorizedServices, Services } from "base/router";
import { outsourcingApi } from "api/outsourcing/api";

export const OutsourcingInfoForm: React.FC<IOutsourcingInfoFormProps> = (
  props: IOutsourcingInfoFormProps
) => {
  const authServices = authorizedServices(props.user.roles);
  const { data: outsourcingInfo, isFetching: loading } =
    outsourcingApi.endpoints.getOutsourcingInfo.useQuery(
      props.user.currentSupplier.id
    );
  return (
    <Card
      size="small"
      type="inner"
      loading={loading}
      className="vidget-statistic-info"
    >
      <div className="div-heading">
        <div className="div-heading-name">
          {authServices.get(Services.outsourcing).title.toUpperCase()}
        </div>
        <p>{`Заявки`}</p>
      </div>
      <table cellPadding={5} width={"100%"}>
        <thead>
          <tr>
            <td>Создано</td>
            <td className="td-value">
              {outsourcingInfo?.data.creating
                ? outsourcingInfo?.data.creating
                : "--"}
            </td>
          </tr>
          <tr>
            <td>На согласовании</td>
            <td className="td-value">
              {outsourcingInfo?.data.toBeAgreed
                ? outsourcingInfo?.data.toBeAgreed
                : "--"}
            </td>
          </tr>
          <tr>
            {/* <td>Просрочено</td>
            <td className="td-value">
              {applicationsInfo?.data.overdue
                ? applicationsInfo?.data.overdue
                : "--"}
            </td> */}
          </tr>
        </thead>
      </table>
      {authServices.has(Services.outsourcing) ? (
        <NavLink to={authServices.get(Services.outsourcing).path}>
          <Button className="button-detail" type="primary" size="small" block>
            Подробнее
          </Button>
        </NavLink>
      ) : (
        ""
      )}
    </Card>
  );
};
