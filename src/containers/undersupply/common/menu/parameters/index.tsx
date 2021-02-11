import ParametersForm from "../../../../../components/undersupply/common/menu/parameters";
import {useDispatch, useSelector} from "react-redux";
import {undersupplyActions} from "../../../../../redux/actions";
import React from "react";
import {IRootState} from "../../../../../redux/reducers/state";

function ParametersContainer(props: any) {

    const dispatch = useDispatch()
    const suppliers = useSelector((state: IRootState) => state.user.suppliers)
    const currentSupplier = useSelector((state: IRootState) => state.undersupply.currentSupplier)

    const changeCurrentSupplier = (newSupplier: any) => {
        if (newSupplier.id !== currentSupplier.id) {
            dispatch(undersupplyActions.changeCurrentSupplier(newSupplier))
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