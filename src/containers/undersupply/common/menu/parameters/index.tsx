import ParametersForm from "../../../../../components/undersupply/common/menu/parameters";
import {useDispatch, useSelector} from "react-redux";
import {AppStateType} from "../../../../../redux/store";
import {commonActions} from "../../../../../redux/actions";

function ParametersContainer(props: any) {

    const dispatch = useDispatch()
    const suppliers = useSelector((state: AppStateType) => state.common.suppliers)
    const currentSupplier = useSelector((state: AppStateType) => state.common.currentSupplier)

    const changeCurrentSupplier = (newSupplier: any) => {
        if (newSupplier.id !== currentSupplier.id) {
            dispatch(commonActions.changeCurrentSupplier(newSupplier))
        }
    }

    return (
       <ParametersForm
           parametersVisible={props.parametersVisible}
           setParametersVisible={props.setParametersVisible}
           suppliers={suppliers}
           currentSupplier={currentSupplier}
           changeCurrentSupplier={changeCurrentSupplier}
       />
    );
}

export default ParametersContainer;