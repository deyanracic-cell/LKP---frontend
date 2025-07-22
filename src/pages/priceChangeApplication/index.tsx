import { Fragment } from "react"
import { Divider, Spin } from "antd"
import { useSelector } from "react-redux"
import { IRootState } from "redux/reducers/state"
import { ApplicationContainer } from "containers/services/priceChange/application"
import "./styles.css"

const PriceChangeApplicationPage = () => {
    const priceChangeState = useSelector(
        (state: IRootState) => state.priceChange
    )
    const applicationIds = priceChangeState.editApplicationId
    // console.log(
    //     "priceChangeState.editApplicationId",
    //     priceChangeState.editApplicationId
    // )
    // const applicationIds = [
    //     "18893caa-a095-11eb-80e0-005056bfd25b",
    //     "6fc99344-95dc-11eb-80df-005056bfd25b",
    // ]

    return (
        <div id="ApplicationPage" className="ApplicationPage">
            <Spin size="large" spinning={priceChangeState.loading}>
                {(applicationIds || []).map((id, idx) => (
                    <Fragment key={id || idx}>
                        <ApplicationContainer applicationId={id} />
                        {applicationIds.length - 1 !== idx && (
                            <Divider type="horizontal" />
                        )}
                    </Fragment>
                ))}
            </Spin>
        </div>
    )
}

export default PriceChangeApplicationPage
