import React from "react";
import { Button, Card } from "antd";

import { NavLink } from "react-router-dom";
import { IRegisterInfoFormProps } from "types";
import { invoiceApi } from "api/invoice/api";
import { authorizedServices, Services } from "base/router";

export const RegisterInfoForm: React.FC<IRegisterInfoFormProps> = (
  props: IRegisterInfoFormProps
) => {
  const authServices = authorizedServices(props.user.roles);
  const { data: registerInfo, isFetching: loading } =
    invoiceApi.endpoints.getRegistersInfo.useQuery(
      props.user.currentSupplier.id
    );
  return (
    <Card size="small" type="inner" loading={loading} className="vidget-statistic-info">
      <div className="div-heading">
        <div className="div-heading-name">{authServices.get(Services.invoice).title.toUpperCase()}</div>
        <p>Реестры СФ</p>
      </div>
      <table cellPadding={5} width={"100%"}>
        <thead>
          <tr>
            <td>Реестров отправлено</td>
            <td className="td-value">
              {registerInfo?.data.sent ? registerInfo?.data.sent : "--"}
            </td>
          </tr>
          <tr>
            <td>Принято</td>
            <td className="td-value">
              {registerInfo?.data.accepted ? registerInfo?.data.accepted : "--"}
            </td>
          </tr>
          <tr>
            <td>Отработано документов</td>
            <td className="td-value">
              {registerInfo?.data.completed
                ? registerInfo?.data.completed
                : "0"}{" "}
              из{" "}
              {registerInfo?.data.numberDocuments
                ? registerInfo?.data.numberDocuments
                : "--"}
            </td>
          </tr>
        </thead>
      </table>
      {authServices.has(Services.invoice) ? (
        <NavLink to={authServices.get(Services.invoice).path}>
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
