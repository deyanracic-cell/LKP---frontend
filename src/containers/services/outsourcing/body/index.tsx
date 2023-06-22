import { Fragment } from "react";
import { Tabs } from "antd";
import { ITabsOutsourcingContainerProps } from "types";
import { OutsourcingApplicationsContainer } from "./applications";
import { OutsourcingEmployeesContainer } from "./employees";
import { OutsourcingEmployeeAddContainer } from "./employees/add";
import { OutsourcingPretensionsContainer } from "./pretensions";
import { OutsourcingPretensionsAddContainer } from "./pretensions/add";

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
            key: "applications",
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
            key: "pretensions",
            children: (
              <div className="height-without-tab-div">
                <OutsourcingPretensionsContainer />
                <OutsourcingPretensionsAddContainer />
              </div>
            ),
          },
        ]}
      />
    </Fragment>
  );
};
