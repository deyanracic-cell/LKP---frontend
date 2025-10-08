import { useCallback, useEffect, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import { useBlocker } from 'react-router-dom';

import OutsourcingApplicationLegend from 'components/services/outsourcing/body/applications/legend/legend';
import OutsourcingApplicationPeriod from 'components/services/outsourcing/body/applications/period/OutsourcingApplicationPeriod';
import OutsourcingApplicationAppointmentCompletionModal from 'components/services/outsourcing/modal/OutsourcingApplicationAppointmentCompletionModal/OutsourcingApplicationAppointmentCompletionModal';
import OutsourcingApplicationsFilterModal from 'components/services/outsourcing/modal/OutsourcingApplicationsFilterModal/OutsourcingApplicationsFilterModal';
import { TAB_KEYS_OUTSORSING } from 'const/constants';
import { openNotification } from 'modules/common';
import { IRootState } from 'redux/reducers/state';

import { OutsourcingApplicationsContainer } from './body/applications';
import { OutsourcingEmployeesContainer } from './body/employees';
import { OutsourcingEmployeeAddContainer } from './body/employees/add';
import { PageHeaderOutsourcingContainer } from './header';

type PendingActionType = 'navigation' | 'filters' | null;

export const OutsourcingContainer = () => {
    const [isFiltersModalOpen, setIsFiltersModalOpen] = useState<boolean>(false);
    const [isAppointmentCompletionModalOpen, setIsAppointmentCompletionModalOpen] =
        useState<boolean>(false);
    const [activeTab, setActiveTab] = useState(TAB_KEYS_OUTSORSING.APPLICATIONS);
    const viewAppointmentCompletion = useSelector(
        (state: IRootState) => state.outsourcing.viewAppointmentCompletion,
    );
    const appointmentBlocker = useBlocker(viewAppointmentCompletion);
    const [pendingActionType, setPendingActionType] = useState<PendingActionType>(null);
    const pendingActionRef = useRef<(() => void) | null>(null);

    const blockerState = appointmentBlocker.state;
    const blockerProceed = appointmentBlocker.proceed;
    const blockerReset = appointmentBlocker.reset;

    const clearPendingAction = useCallback(() => {
        pendingActionRef.current = null;
        setPendingActionType(null);
    }, []);

    useEffect(() => {
        if (blockerState === 'blocked' && viewAppointmentCompletion) {
            if (pendingActionType !== 'navigation') {
                pendingActionRef.current = () => {
                    blockerProceed?.();
                };
                setPendingActionType('navigation');
            }
            setIsAppointmentCompletionModalOpen(true);
            return;
        }

        if (blockerState === 'blocked' && !viewAppointmentCompletion) {
            blockerReset?.();
            clearPendingAction();
            return;
        }

        if (
            pendingActionType === 'navigation' &&
            (blockerState === 'unblocked' || blockerState === 'proceeding')
        ) {
            clearPendingAction();
        }
    }, [
        blockerProceed,
        blockerReset,
        blockerState,
        clearPendingAction,
        pendingActionType,
        viewAppointmentCompletion,
    ]);

    useEffect(() => {
        if (!viewAppointmentCompletion && pendingActionType === 'filters') {
            clearPendingAction();
        }
    }, [clearPendingAction, pendingActionType, viewAppointmentCompletion]);

    useEffect(() => {
        if (!viewAppointmentCompletion) {
            setIsAppointmentCompletionModalOpen(false);
        }
    }, [viewAppointmentCompletion]);

    const runPendingAction = useCallback(() => {
        setIsAppointmentCompletionModalOpen(false);
        if (pendingActionRef.current) {
            pendingActionRef.current();
        }

        clearPendingAction();
    }, [clearPendingAction]);

    const handleCompletionModalCancel = useCallback(() => {
        runPendingAction();
    }, [runPendingAction]);

    const handleCompletionModalSuccess = useCallback(() => {
        runPendingAction();
    }, [runPendingAction]);

    const handleOpenFiltersModal = () => {
        if (viewAppointmentCompletion) {
            pendingActionRef.current = () => setIsFiltersModalOpen(true);
            setPendingActionType('filters');
            setIsAppointmentCompletionModalOpen(true);
            return;
        }

        setIsFiltersModalOpen(true);
    };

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
                    onOpenFiltersModal={handleOpenFiltersModal}
                />
                <OutsourcingApplicationsFilterModal
                    isOpen={isFiltersModalOpen}
                    onCloseFiltersModal={() => setIsFiltersModalOpen(false)}
                />
                {activeTab === TAB_KEYS_OUTSORSING.APPLICATIONS && (
                    <>
                        <OutsourcingApplicationLegend
                            redText="новая"
                            greenText="отработанная"
                            yellowText="измененная"
                        />
                        <OutsourcingApplicationPeriod />
                        <OutsourcingApplicationAppointmentCompletionModal
                            isOpen={isAppointmentCompletionModalOpen}
                            onCancel={handleCompletionModalCancel}
                            onSuccess={handleCompletionModalSuccess}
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
