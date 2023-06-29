import React from 'react'
import MainRouter from 'routers/main'
import { HeaderApp } from 'components/LayoutApp/HeaderApp'
import { selectUserState, selectMenuFoldState } from 'selectors/layout'
import { shallowEqual, useSelector } from 'react-redux'
import { MenuContainer } from 'containers/services/menu'
import { ModalLegitimacy } from 'containers/services/legitimacy'
import { ConfigProvider, Layout } from 'antd'
import FooterApp from 'components/LayoutApp/footer'
import './styles.css'
import 'components/main/banners/styles.css'
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter';
import isBetween from 'dayjs/plugin/isBetween';
import isoWeek from 'dayjs/plugin/isoWeek';
// import dayjs from 'dayjs'
// import 'dayjs/locale/ru'
// import ruRU from "antd/lib/locale-provider/ru_RU";
import 'dayjs/locale/ru';
import locale from 'antd/locale/ru_RU';
import dayjs from 'dayjs'
// var isSameOrAfter = require('dayjs/plugin/isSameOrAfter')
// var isBetween = require('dayjs/plugin/isBetween')
// var isoWeek = require('dayjs/plugin/isoWeek')
dayjs.extend(isSameOrAfter)
dayjs.extend(isBetween)
dayjs.extend(isoWeek)

const { Content } = Layout
// dayjs.locale('ru')

const LayoutContainer: React.FC = () => {
    const userState = useSelector(selectUserState, shallowEqual)
    const menuFoldState = useSelector(selectMenuFoldState, shallowEqual)

    return (
        <Layout>
            <ConfigProvider locale={locale}>
            {/* <ConfigProvider> */}
                <MenuContainer />
                <Layout>
                    <HeaderApp
                        name={userState.currentSupplier.value}
                        menuFold={menuFoldState}
                    />
                    <Content className="site-layout-content">
                        <div className="a-content">
                            {userState &&
                            userState.needChkLegitimacy === true ? (
                                <div>
                                    <ModalLegitimacy />
                                </div>
                            ) : (
                                ''
                            )}
                            <div>
                                <MainRouter />
                            </div>
                        </div>
                    </Content>
                    <FooterApp />
                </Layout>
            </ConfigProvider>
        </Layout>
    )
}

export default LayoutContainer
