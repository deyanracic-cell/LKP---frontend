import { useEffect, useState } from 'react';

import OutsourcingApplicationsFilterModal from 'components/services/outsourcing/modal/OutsourcingApplicationsFilterModal';
import { TAB_KEYS_OUTSORSING } from 'const/constants';
import { openNotification } from 'modules/common';
import { outsourcingActions } from 'redux/actions';
import { useAppDispatch } from 'redux/store';
import { IPeriodString } from 'types';

import { OutsourcingApplicationLegendComponent } from '../../../components/services/outsourcing/body/applications/legend/legend';
import { OutsourcingApplicationsContainer } from './body/applications';
import OutsourcingApplicationsCompletingContainer from './body/completingApplication';
import { OutsourcingEmployeesContainer } from './body/employees';
import { OutsourcingEmployeeAddContainer } from './body/employees/add';
import { PageHeaderOutsourcingContainer } from './header';

export const OutsourcingContainer = () => {
    const dispatch = useAppDispatch();
    const [isFiltersModalOpen, setFiltersModalOpen] = useState<boolean>(true);
    const [activeTab, setActiveTab] = useState(TAB_KEYS_OUTSORSING.APPLICATIONS);

    useEffect(() => {
        openNotification('info', '', 'Необходимо настроить фильтрацию для получения списка заявок');
    }, []);

    const applyParameters = (period: IPeriodString) => {
        dispatch(outsourcingActions.setPeriod(period));
        dispatch(outsourcingActions.setReloadAllTables(true));
    };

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
                    applyParameters={applyParameters}
                />
                {activeTab === TAB_KEYS_OUTSORSING.APPLICATIONS && (
                    <>
                        <OutsourcingApplicationLegendComponent
                            redText="новая"
                            greenText="отработанная"
                            yellowText="измененная"
                        />
                        {/* TODO кнопка Оповестить изначально была обособленной. Сделать этот */}
                        {/* компоненты в отдельном МО? Чтобы не путало пользователей */}
                        <OutsourcingApplicationsCompletingContainer
                            applyParameters={applyParameters}
                        />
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
