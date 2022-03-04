import React, {useCallback, Fragment } from 'react'
import {BannerLegitimacy} from "components/main/legitimacy"
import { useDispatch, useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'
import { appActions } from 'redux/actions'


export const LegitimacyContainer: React.FC = () => {  
    const dispatch = useDispatch() 
    const needChkLegitimacy = useSelector(
        (state: IRootState) => state.user.needChkLegitimacy
    )   

    const setVisibleModal = useCallback((e: boolean) => {
        dispatch(appActions.modalLegitimacy(e))
    }, [dispatch])
    return (<Fragment>    
                {needChkLegitimacy && (
                    <BannerLegitimacy setVisibleModal={setVisibleModal} />
                )}
        </Fragment>
    )
}