import React from "react";
import MainRouter from "routers/main";
import ServicesRouter from "routers/services";
import { HeaderApp } from "components/LayoutApp/HeaderApp";
import { selectUserState, selectMenuFoldState } from "selectors/layout";
import { shallowEqual, useSelector } from "react-redux";
import { MenuContainer } from "containers/services/menu";
import { ModalLegitimacy } from "containers/services/legitimacy";
import { ConfigProvider, Layout } from "antd";
import FooterApp from "components/LayoutApp/footer";
import "./styles.css";
import "components/main/banners/styles.css";
import moment from "moment";
import "moment/locale/ru";
import ruRU from "antd/lib/locale-provider/ru_RU";

const { Content } = Layout;
moment.locale("ru");
// console.log(moment.locale())
const LayoutContainer: React.FC = () => {
  const userState = useSelector(selectUserState, shallowEqual);
  const menuFoldState = useSelector(selectMenuFoldState, shallowEqual);

  return (
    <Layout>
      <ConfigProvider locale={ruRU}>
        <MenuContainer />
        <Layout>
          <HeaderApp
            name={userState.currentSupplier.value}
            menuFold={menuFoldState}
          />
          <Content className="site-layout-content">
            <div className="a-content">
              {userState && userState.needChkLegitimacy === true ? (
                <div>
                  <ModalLegitimacy />
                </div>
              ) : (
                ""
              )}
              <div>
                <MainRouter />
                <ServicesRouter />
              </div>
            </div>
          </Content>
          <FooterApp />
        </Layout>
      </ConfigProvider>
    </Layout>
  );
};

export default LayoutContainer;
