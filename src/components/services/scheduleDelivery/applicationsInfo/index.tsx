import React from "react";
import { Button, Card } from "antd";
import { IApplicationsInfoFormProps } from "types";
import { NavLink } from "react-router-dom";
import { authorizedServices, Services } from "base/router";
import { scheduleDeliveryApi } from "api/scheduleDelivery/api";

export const ApplicationsInfoForm: React.FC<IApplicationsInfoFormProps> = (
  props
) => {
  let authServices = authorizedServices(props.user.roles);
  const { data: applicationsInfo, isFetching: loading } =
    scheduleDeliveryApi.endpoints.getApplicationsInfo.useQuery(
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
        <div className="div-heading-name">{authServices.get(Services.scheduleDelivery).title.toUpperCase()}</div>
        <p>{`Заявки на изменение условий`}</p>
      </div>
      <table cellPadding={5} width={"100%"}>
        <thead>
          <tr>
            <td>Заявок создано</td>
            <td className="td-value">
              {applicationsInfo?.data.creating
                ? applicationsInfo?.data.creating
                : "--"}
            </td>
          </tr>
          <tr>
            <td>На согласовании у меня (всего)</td>
            <td className="td-value">
              {applicationsInfo?.data.toBeAgreed
                ? applicationsInfo?.data.toBeAgreedSupplier +
                  applicationsInfo?.data.toBeAgreed
                : "--"}
            </td>
          </tr>
          <tr>
            <td>Просрочено</td>
            <td className="td-value">
              {applicationsInfo?.data.overdue
                ? applicationsInfo?.data.overdue
                : "--"}
            </td>
          </tr>
        </thead>
      </table>
      {authServices.has(Services.scheduleDelivery) ? (
        <NavLink to={authServices.get(Services.scheduleDelivery).path}>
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

export default ApplicationsInfoForm;
