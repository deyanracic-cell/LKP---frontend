import { ITabsOutsourcingContainerProps } from "types"
import { TAB_KEYS_OUTSORSING } from "const/constants"
import { OutsourcingApplicationLegendComponent } from "components/services/outsourcing/body/applications/legend/legend"
import { OutsourcingApplicationsContainer } from "./applications"
import { OutsourcingEmployeesContainer } from "./employees"
import { OutsourcingEmployeeAddContainer } from "./employees/add"
// import { OutsourcingPretensionsContainer } from "./pretensions"
// import { OutsourcingPretensionsAddContainer } from "./pretensions/add"
import OutsourcingApplicationsCompletingContainer from "./completingApplication"

export const TabsOutsourcingContainer: React.FC<
    ITabsOutsourcingContainerProps
> = (props) => {
    const activeTabContent = (activeTab: string) => {
        switch (activeTab) {
            case TAB_KEYS_OUTSORSING.APPLICATIONS:
                return (
                    <>
                        <OutsourcingApplicationLegendComponent
                            redText="новая"
                            greenText="отработанная"
                            yellowText="измененная"
                        />
                        <OutsourcingApplicationsCompletingContainer />
                        <OutsourcingApplicationsContainer />
                    </>
                )
            case TAB_KEYS_OUTSORSING.EMPLOYEES:
                return (
                    <>
                        <OutsourcingEmployeesContainer />
                        <OutsourcingEmployeeAddContainer />
                    </>
                )
            case TAB_KEYS_OUTSORSING.PRETENSIONS:
                return (
                    // В 1с не готовы методы
                    //   <OutsourcingPretensionsContainer />
                    //   <OutsourcingPretensionsAddContainer />
                    null
                )
            default:
                return null
        }
    }
    return activeTabContent(props.activeTab)
}
