import { ChangeEvent, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { shallowEqual, useSelector } from 'react-redux';
import { Outlet, useNavigate } from 'react-router-dom';

import { ConfigProvider, Layout } from 'antd';
import locale from 'antd/locale/ru_RU';
import Fallback from 'components/common/fallback';
import FooterApp from 'components/LayoutApp/footer';
import { HeaderApp } from 'components/LayoutApp/HeaderApp';
import LogoutModal from 'components/main/logoutModal';
import { LAYOUT_COLOR, TABLE_HEADER_COLOR, TABLE_ROW_HOWER_COLOR } from 'const/constants';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import isBetween from 'dayjs/plugin/isBetween';
import isoWeek from 'dayjs/plugin/isoWeek';
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter';
import Mark from 'mark.js';
import { authActions } from 'redux/actions';
import { useAppDispatch } from 'redux/store';
import { selectUserState } from 'selectors/layout';

import { ModalLegitimacy } from 'containers/services/legitimacy';
import { MenuContainer } from 'containers/services/menu';

import './styles.css';
import 'components/main/banners/styles.css';

import 'dayjs/locale/ru';

dayjs.extend(isSameOrAfter);
dayjs.extend(isBetween);
dayjs.extend(isoWeek);
dayjs.extend(customParseFormat);

const { Content } = Layout;

const LayoutContainer = () => {
    const [searchText, setSearchText] = useState('');
    const contentRef = useRef<HTMLDivElement>(null);
    const markInstanceRef = useRef<Mark | null>(null);

    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const userState = useSelector(selectUserState, shallowEqual);
    const [isActiveModalUserNoUuid, setIsActiveModalUserNoUuid] = useState<boolean>(false);
    const [showNotApprovedUserModal, setShowNotApprovedUserModal] = useState<boolean>(false);

    useEffect(() => {
        if (userState) {
            setIsActiveModalUserNoUuid(!userState.uuid && !userState.currentSupplier);
            setShowNotApprovedUserModal(userState.roles?.length === 0 && userState.isSupplier);
        }
    }, [
        userState,
        userState.uuid,
        userState.currentSupplier,
        userState.roles,
        userState.isSupplier,
    ]);

    useEffect(() => {
        if (contentRef.current && !markInstanceRef.current) {
            markInstanceRef.current = new Mark(contentRef.current);
        }
    }, []);

    const logoutCallback = useCallback(() => {
        dispatch(authActions.logout({ navigate, reason: 'manual' }));
        setIsActiveModalUserNoUuid(false);
        setShowNotApprovedUserModal(false);
    }, [dispatch, navigate]);

    const handleSearch = useCallback(
        (event: ChangeEvent<HTMLInputElement>) => {
            const { value } = event.target;
            setSearchText(value);

            const markInstance = markInstanceRef.current;
            if (!markInstance) return;

            if (value.trim() === '') {
                markInstance.unmark();
                return;
            }

            markInstance.unmark({
                done: () => {
                    markInstance.mark(value);
                },
            });
        },
        [setSearchText],
    );

    return (
        <ConfigProvider
            locale={locale}
            theme={{
                components: {
                    Layout: {
                        siderBg: LAYOUT_COLOR,
                        bodyBg: LAYOUT_COLOR,
                    },
                    Menu: {
                        colorBgContainer: LAYOUT_COLOR,
                        itemSelectedBg: LAYOUT_COLOR,
                    },
                    Table: {
                        headerBg: TABLE_HEADER_COLOR,
                        rowHoverBg: TABLE_ROW_HOWER_COLOR,
                    },
                },
            }}
        >
            <Layout ref={contentRef}>
                <MenuContainer />
                <Layout>
                    <HeaderApp searchText={searchText} handleSearch={handleSearch} />
                    <Content className="site-layout-content">
                        <div className="a-content">
                            {userState &&
                                userState.type !== 'outsourcing' &&
                                userState.currentSupplier &&
                                userState.needChkLegitimacy && (
                                    <div>
                                        <ModalLegitimacy />
                                    </div>
                                )}
                            {userState &&
                                userState.type !== 'outsourcing' &&
                                !userState.uuid &&
                                !userState.currentSupplier &&
                                !userState.questionnaireRequired && (
                                    <div>
                                        <LogoutModal
                                            show={isActiveModalUserNoUuid}
                                            closeModal={() => setIsActiveModalUserNoUuid(false)}
                                            text="Пользователь ещё не согласован, попробуйте позднее"
                                            logout={logoutCallback}
                                        />
                                    </div>
                                )}

                            {userState && userState.roles?.length === 0 && userState.isSupplier && (
                                <LogoutModal
                                    show={showNotApprovedUserModal}
                                    closeModal={() => setShowNotApprovedUserModal(false)}
                                    text="Пользователь еще не согласован. Если анкета поставщика была отправлена ранее по данному ИНН контрагента, то дождитесь согласования или обратитесь в тех. поддержку"
                                    logout={logoutCallback}
                                />
                            )}
                            <Suspense fallback={<Fallback />}>
                                <Outlet />
                            </Suspense>
                        </div>
                    </Content>
                    <FooterApp />
                </Layout>
            </Layout>
        </ConfigProvider>
    );
};

export default LayoutContainer;
