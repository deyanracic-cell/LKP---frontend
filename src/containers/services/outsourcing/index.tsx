import { useEffect, useState } from 'react';

import OutsourcingApplicationsFilterModal from 'components/services/outsourcing/modal/OutsourcingApplicationsFilterModal';
import { TAB_KEYS_OUTSORSING } from 'const/constants';
import { openNotification } from 'modules/common';

import { OutsourcingApplicationLegendComponent } from '../../../components/services/outsourcing/body/applications/legend/legend';
import OutsourcingApplicationPeriod from '../../../components/services/outsourcing/body/applications/period/OutsourcingApplicationPeriod';
import { OutsourcingApplicationsContainer } from './body/applications';
// import OutsourcingApplicationsCompletingContainer from './body/completingApplication';
import { OutsourcingEmployeesContainer } from './body/employees';
import { OutsourcingEmployeeAddContainer } from './body/employees/add';
import { PageHeaderOutsourcingContainer } from './header';

export const OutsourcingContainer = () => {
    const [isFiltersModalOpen, setFiltersModalOpen] = useState<boolean>(false);
    const [activeTab, setActiveTab] = useState(TAB_KEYS_OUTSORSING.APPLICATIONS);

    useEffect(() => {
        openNotification(
            'info',
            '',
            'Для ускорения получения списка заявок необходимо предварительно сделать выборку полей  по фильтру',
        );
    }, []);

    return (
        <div id="div-common" className="div-table">
            <div>
                <PageHeaderOutsourcingContainer
                    activeTab={activeTab}
                    setActiveTab={setActiveTab}
                    onOpenFiltersModal={() => setFiltersModalOpen(true)}
                />
                <OutsourcingApplicationsFilterModal
                    isOpen={isFiltersModalOpen}
                    onCloseFiltersModal={() => setFiltersModalOpen(false)}
                />
                {activeTab === TAB_KEYS_OUTSORSING.APPLICATIONS && (
                    <>
                        <OutsourcingApplicationLegendComponent
                            redText="новая"
                            greenText="отработанная"
                            yellowText="измененная"
                        />
                        <OutsourcingApplicationPeriod />
                        {/* <OutsourcingApplicationsCompletingContainer /> */}
                        <OutsourcingApplicationsContainer />
                    </>
                )}
                {activeTab === TAB_KEYS_OUTSORSING.EMPLOYEES && (
                    <>
                        <OutsourcingEmployeesContainer />
                        <OutsourcingEmployeeAddContainer />
                    </>
                )}
                {/* TODO: В 1с не готовы методы */}
                {/* {activeTab === TAB_KEYS_OUTSORSING.PRETENSIONS && ( */}
                {/*    <> */}
                {/*        <OutsourcingPretensionsContainer /> */}
                {/*        <OutsourcingPretensionsAddContainer /> */}
                {/*    </> */}
                {/* )} */}
            </div>
        </div>
    );
};
