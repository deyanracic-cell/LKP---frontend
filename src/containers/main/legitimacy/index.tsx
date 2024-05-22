import React, {useCallback, Fragment } from 'react'
import {BannerLegitimacy} from "components/main/legitimacy"
import { useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'
import { appActions } from 'redux/actions'
import { useAppDispatch } from 'redux/store'


export const LegitimacyContainer: React.FC = () => {  
    const dispatch = useAppDispatch() 
    const needChkLegitimacy = useSelector(
        (state: IRootState) => state.user.needChkLegitimacy
    )   
    const currentSupplier = useSelector(
        (state: IRootState) => state.user.currentSupplier
    )   

    const setVisibleModal = useCallback((e: boolean) => {
        dispatch(appActions.modalLegitimacy(e))
    }, [dispatch])
    return (<Fragment>    
                {needChkLegitimacy && currentSupplier && (
                    <BannerLegitimacy setVisibleModal={setVisibleModal} />
                )}
        </Fragment>
    )
}