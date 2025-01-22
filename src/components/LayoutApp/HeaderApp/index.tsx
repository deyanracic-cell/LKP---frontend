import logo from "assets/images/logo.png"
import { ISupplierInfo } from "types"
import { Layout, Input } from "antd"
import { ReactComponent as SearchIcon } from "../../../assets/icons/search-icon.svg"
import "./styles.css"

const { Header } = Layout

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const HeaderApp: React.FC<ISupplierInfo> = (props: ISupplierInfo) => {
    return (
        <Header
            className="HeaderApp"
            // title={'Личный кабинет поставщика'}
        >
            <div className="HeaderApp__content">
                <Input
                    className="HeaderApp__input"
                    size="large"
                    placeholder="Найти параметр"
                    prefix={<SearchIcon className="HeaderApp__search-icon" />}
                />

                <img className="HeaderApp__logo" src={logo} alt="logo" />
            </div>
        </Header>
    )
}
