import { CommodityCirculationComponent } from "components/services/commodityCirculation";
import { useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'

export const CommodityCirculationContainer = () => {
    const user = useSelector((state: IRootState) => state.user)
    
    return (
        <>
            {user.currentSupplier?.value &&  <CommodityCirculationComponent />}
        </>
    )
}
 
