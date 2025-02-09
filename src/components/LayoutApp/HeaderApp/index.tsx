import logo from "assets/images/logo.png"
import { ISupplierInfo } from "types"
import { Layout, Input } from "antd"
import { memo } from "react"
import { ReactComponent as SearchIcon } from "../../../assets/icons/search-icon.svg"
import "./styles.css"

const { Header } = Layout

export const HeaderApp: React.FC<ISupplierInfo> = memo(
    (props: ISupplierInfo) => {
        return (
            <Header className="HeaderApp">
                <div className="HeaderApp__content">
                    <Input
                        value={props.searchText}
                        className="HeaderApp__input"
                        size="large"
                        placeholder="Поиск"
                        prefix={
                            <SearchIcon className="HeaderApp__search-icon" />
                        }
                        onChange={(e) => {
                            props.handleSearch(e)
                        }}
                        allowClear
                    />

                    <img className="HeaderApp__logo" src={logo} alt="logo" />
                </div>
            </Header>
        )
    }
)
