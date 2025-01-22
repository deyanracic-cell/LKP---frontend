/* eslint-disable */

import { Tabs } from "antd"
import { ITabsOutsourcingContainerProps } from "types"
import { OutsourcingApplicationsContainer } from "./applications"
import { OutsourcingEmployeesContainer } from "./employees"
import { OutsourcingEmployeeAddContainer } from "./employees/add"
import { OutsourcingPretensionsContainer } from "./pretensions"
import { OutsourcingPretensionsAddContainer } from "./pretensions/add"
import { OutsourcingApplicationLegendComponent } from "components/services/outsourcing/body/applications/legend/legend"
import OutsourcingApplicationsCompletingContainer from "./completingApplication"

export const TabsOutsourcingContainer: React.FC<
    ITabsOutsourcingContainerProps
> = (props) => {
    return (
        <>
            <Tabs
                defaultActiveKey={props.activeTab}
                onChange={(key: string) => {
                    props.setActiveTab(key)
                }}
                items={[
                    {
                        label: "ЗАЯВКИ",
                        key: "applications",
                        className: "height-without-tab-div",
                        children: (
                            // <div className="height-without-tab-div">
                            <>
                                <OutsourcingApplicationLegendComponent
                                    redText="новая"
                                    greenText="отработанная"
                                    yellowText="измененная"
                                />
                                <OutsourcingApplicationsCompletingContainer />
                                <OutsourcingApplicationsContainer />
                            </>
                            // </div>
                        ),
                    },
                    {
                        label: "СОТРУДНИКИ",
                        key: "employees",
                        className: "height-without-tab-div",
                        children: (
                            <>
                                <OutsourcingEmployeesContainer />
                                <OutsourcingEmployeeAddContainer />
                            </>
                        ),
                    },
                    // В 1с не готовы методы
                    // {
                    //   label: "ПРЕТЕНЗИИ",
                    //   key: "pretensions",
                    //   className: "height-without-tab-div",
                    //   children: (
                    //     <>
                    //       <OutsourcingPretensionsContainer />
                    //       <OutsourcingPretensionsAddContainer />
                    //     </>
                    //   ),
                    // },
                ]}
            />
        </>
    )
}
