import {connect, shallowEqual, useDispatch, useSelector} from "react-redux"
import {IRootState} from "redux/reducers/state"
import {Dispatch} from "redux"
import React, { useEffect } from "react"
import { LayoutApp } from "components/LayoutApp"
import { selectAuthState } from "selectors"
import { ILayout } from "types"
import {appActions, authActions} from "redux/actions"
import './styles.css'
import { selectUserState } from "selectors/layout"


// type IAppContainerProps = ReturnType<typeof mapDispatchToProps>

let handleUpdateToken: any

export default  function AppContainer() {

    const userState = useSelector(selectUserState, shallowEqual)
    const dispatch = useDispatch()

    useEffect(() => {
        dispatch(appActions.initializeApp(null))
    }, [])

    clearInterval(handleUpdateToken);
    handleUpdateToken = setInterval(function() {
        dispatch(authActions.updateTokenFromLS())
    }, 60000)

    return (
            <LayoutApp supplierInfo={ { name: 'Эником ООО_' + userState.name} } user={ userState} />
        )
}

// const mapStateToProps = (state: IRootState) => ({

// })

// const mapDispatchToProps = (dispatch: Dispatch) =>({
    
// })

// export default connect(mapStateToProps, mapDispatchToProps)(AppContainer)