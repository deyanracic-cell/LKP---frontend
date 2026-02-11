import { useCallback, useEffect, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import { useBlocker, useNavigate } from 'react-router-dom';

import OutsourcingApplicationLegend from 'components/services/outsourcing/body/applications/legend/legend';
import OutsourcingApplicationPeriod from 'components/services/outsourcing/body/applications/period/OutsourcingApplicationPeriod';
import OutsourcingApplicationAppointmentCompletionModal from 'components/services/outsourcing/modal/OutsourcingApplicationAppointmentCompletionModal/OutsourcingApplicationAppointmentCompletionModal';
import OutsourcingApplicationsFilterModal from 'components/services/outsourcing/modal/OutsourcingApplicationsFilterModal/OutsourcingApplicationsFilterModal';
import { TAB_KEYS_OUTSORSING } from 'const/constants';
import { openNotification } from 'modules/common';
import { authActions, outsourcingActions } from 'redux/actions';
import { IRootState } from 'redux/reducers/state';
import { useAppDispatch } from 'redux/store';

import { OutsourcingApplicationsContainer } from './body/applications';
import { OutsourcingEmployeesContainer } from './body/employees';
import { OutsourcingEmployeeAddContainer } from './body/employees/add';
import { PageHeaderOutsourcingContainer } from './header';

type PendingActionType =
    | 'navigation'
    | 'filters'
    | 'tabChange'
    | 'logout'
    | 'supplierPortalNavigation'
    | null;

export const OutsourcingContainer = () => {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const [isFiltersModalOpen, setIsFiltersModalOpen] = useState<boolean>(true);
    const [isAppointmentCompletionModalOpen, setIsAppointmentCompletionModalOpen] =
        useState<boolean>(false);
    const [activeTab, setActiveTab] = useState(TAB_KEYS_OUTSORSING.APPLICATIONS);
    const { viewAppointmentCompletion, appointmentCompletionPendingAction } = useSelector(
        (state: IRootState) => state.outsourcing,
    );
    const { currentSupplier } = useSelector((state: IRootState) => state.user);
    const appointmentBlocker = useBlocker(viewAppointmentCompletion);
    const [pendingActionType, setPendingActionType] = useState<PendingActionType>(null);
    const pendingActionRef = useRef<(() => void) | null>(null);
    const prevSupplierIdRef = useRef<string | null>(null);

    useEffect(() => {
        return () => {
            dispatch(outsourcingActions.setApplicationsData(null));
            dispatch(
                outsourcingActions.setApplicationsPagination({
                    pageNumber: 1,
                    pageSize: 10,
                }),
            );
            dispatch(outsourcingActions.setApplicationsSortParam(null));
        };
    }, [dispatch]);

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
        if (!appointmentCompletionPendingAction) {
            return;
        }

        if (appointmentCompletionPendingAction.type === 'logout') {
            pendingActionRef.current = () => {
                dispatch(authActions.logout({ navigate, reason: 'manual' }));
            };
            setPendingActionType('logout');
            setIsAppointmentCompletionModalOpen(true);
        }

        if (appointmentCompletionPendingAction.type === 'supplierPortalNavigation') {
            const { link, isNewTab } = appointmentCompletionPendingAction;
            pendingActionRef.current = () => {
                if (isNewTab) {
                    const newWindow = window.open(link, '_blank', 'noopener,noreferrer');
                    newWindow?.focus();
                    return;
                }

                const isExternal = /^https?:\/\//i.test(link);
                if (isExternal) {
                    window.location.assign(link);
                    return;
                }

                navigate(link);
            };
            setPendingActionType('supplierPortalNavigation');
            setIsAppointmentCompletionModalOpen(true);
        }

        dispatch(outsourcingActions.setAppointmentCompletionPendingAction(null));
    }, [appointmentCompletionPendingAction, dispatch, navigate]);

    useEffect(() => {
        if (
            !viewAppointmentCompletion &&
            pendingActionType &&
            pendingActionType !== 'navigation' &&
            pendingActionType !== 'logout' &&
            pendingActionType !== 'supplierPortalNavigation'
        ) {
            clearPendingAction();
        }
    }, [clearPendingAction, pendingActionType, viewAppointmentCompletion]);

    useEffect(() => {
        if (!viewAppointmentCompletion && pendingActionType !== 'logout') {
            setIsAppointmentCompletionModalOpen(false);
        }
    }, [pendingActionType, viewAppointmentCompletion]);

    const runPendingAction = useCallback(() => {
        setIsAppointmentCompletionModalOpen(false);
        if (pendingActionRef.current) {
            pendingActionRef.current();
        }

        clearPendingAction();
    }, [clearPendingAction]);

    useEffect(() => {
        const supplierId = currentSupplier?.id ?? null;

        if (!supplierId) {
            prevSupplierIdRef.current = null;
            return;
        }

        if (prevSupplierIdRef.current && prevSupplierIdRef.current !== supplierId) {
            setIsFiltersModalOpen(true);
        }

        prevSupplierIdRef.current = supplierId;
    }, [currentSupplier?.id]);

    const handleCompletionModalCancel = useCallback(() => {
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

    const handleSetActiveTab = useCallback(
        (nextTab: string) => {
            if (nextTab === activeTab) {
                return;
            }

            if (nextTab === TAB_KEYS_OUTSORSING.EMPLOYEES && viewAppointmentCompletion) {
                pendingActionRef.current = () => setActiveTab(nextTab);
                setPendingActionType('tabChange');
                setIsAppointmentCompletionModalOpen(true);
                return;
            }

            setActiveTab(nextTab);
        },
        [
            activeTab,
            pendingActionRef,
            setActiveTab,
            setIsAppointmentCompletionModalOpen,
            setPendingActionType,
            viewAppointmentCompletion,
        ],
    );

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
                    setActiveTab={handleSetActiveTab}
                    onOpenFiltersModal={handleOpenFiltersModal}
                    onOpenAppointmentCompletionModal={() =>
                        setIsAppointmentCompletionModalOpen(true)
                    }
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
