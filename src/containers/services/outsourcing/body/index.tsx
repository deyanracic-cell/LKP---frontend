import { Fragment } from "react";
import { Tabs } from "antd";
import { ITabsOutsourcingContainerProps } from "types";
import { OutsourcingApplicationsContainer } from "./applications";
import { OutsourcingEmployeesContainer } from "./employees";
import { OutsourcingEmployeeAddContainer } from "./employees/add";

export const TabsOutsourcingContainer: React.FC<
  ITabsOutsourcingContainerProps
> = (props) => {
  return (
    <Fragment>
      <Tabs
        defaultActiveKey={props.activeTab}
        onChange={(key: string) => {
          props.setActiveTab(key);
        }}
        items={[
          {
            label: "ЗАЯВКИ",
            key: "application",
            children: (
              <div className="height-without-tab-div">
                <OutsourcingApplicationsContainer />
              </div>
            ),
          },
          {
            label: "СОТРУДНИКИ",
            key: "employees",
            children: (
              <div className="height-without-tab-div">
                <OutsourcingEmployeesContainer />
                <OutsourcingEmployeeAddContainer />
              </div>
            ),
          },
          {
            label: "ПРЕТЕНЗИИ",
            key: "pretension",
            children: (
              <div className="height-without-tab-div">
                {/* <OutsourcingEmployeesContainer /> */}
              </div>
            ),
          },
        ]}
      />
    </Fragment>
  );
};
