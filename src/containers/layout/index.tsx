import { ChangeEvent, useCallback, useEffect, useRef, useState } from 'react';
import { shallowEqual, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import { ConfigProvider, Layout } from 'antd';
import locale from 'antd/locale/ru_RU';
import FooterApp from 'components/LayoutApp/footer';
import { HeaderApp } from 'components/LayoutApp/HeaderApp';
import { ModalUserNoUuid } from 'components/main/modalUserNoUuid';
import { LAYOUT_COLOR, TABLE_HEADER_COLOR, TABLE_ROW_HOWER_COLOR } from 'const/constants';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import isBetween from 'dayjs/plugin/isBetween';
import isoWeek from 'dayjs/plugin/isoWeek';
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter';
import Mark from 'mark.js';
import { authActions } from 'redux/actions';
import { useAppDispatch } from 'redux/store';
import MainRouter from 'routers/main';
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
    // const menuFoldState = useSelector(selectMenuFoldState, shallowEqual)
    const [isActiveModalUserNoUuid, setIsActiveModalUserNoUuid] = useState<boolean>(false);

    useEffect(() => {
        if (userState) {
            setIsActiveModalUserNoUuid(!userState.uuid && !userState.currentSupplier);
        }
    }, [userState.uuid, userState.currentSupplier, userState]);

    useEffect(() => {
        if (contentRef.current && !markInstanceRef.current) {
            markInstanceRef.current = new Mark(contentRef.current);
        }
    }, []);

    const logoutCallback = useCallback(() => {
        dispatch(authActions.logout({ navigate }));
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
                        //   headerBg: HEADER_LAYOUT_COLOR,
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
                    <HeaderApp
                        // name={userState.currentSupplier?.value}
                        // menuFold={menuFoldState}
                        searchText={searchText}
                        handleSearch={handleSearch}
                    />
                    <Content className="site-layout-content">
                        <div className="a-content">
                            {userState &&
                            userState.type !== 'outsourcing' &&
                            userState.currentSupplier &&
                            userState.needChkLegitimacy === true ? (
                                <div>
                                    <ModalLegitimacy />
                                </div>
                            ) : (
                                ''
                            )}
                            {userState &&
                            userState.type !== 'outsourcing' &&
                            !userState.uuid &&
                            !userState.currentSupplier &&
                            !userState.questionnaireRequired ? (
                                <div>
                                    <ModalUserNoUuid
                                        isActiveModalUserNoUuid={isActiveModalUserNoUuid}
                                        setIsActiveModalUserNoUuid={setIsActiveModalUserNoUuid}
                                        logout={logoutCallback}
                                    />
                                </div>
                            ) : (
                                ''
                            )}
                            <MainRouter />
                        </div>
                    </Content>
                    <FooterApp />
                </Layout>
            </Layout>
        </ConfigProvider>
    );
};

export default LayoutContainer;
