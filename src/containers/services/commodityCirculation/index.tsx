import { CommodityCirculationComponent } from "components/services/commodityCirculation"
import { useSelector } from "react-redux"
import { IRootState } from "redux/reducers/state"

export const CommodityCirculationContainer = () => {
    const user = useSelector((state: IRootState) => {
        return state.user
    })

    return (
        // eslint-disable-next-line react/jsx-no-useless-fragment
        <>{user.currentSupplier?.value && <CommodityCirculationComponent />}</>
    )
}
