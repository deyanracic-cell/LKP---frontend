import {connect, shallowEqual, useDispatch, useSelector} from "react-redux"
import {IRootState} from "redux/reducers/state"
import {Dispatch} from "redux"
import { Fragment, useEffect } from "react"
import { LayoutApp } from "components/LayoutApp"
import { selectAuthState } from "selectors"
import { ILayout } from "types"
import {appActions, authActions, commonActions} from "redux/actions"
import './styles.css'


type IAppContainerProps = ReturnType<typeof mapDispatchToProps>

let handleUpdateToken: any

function AppContainer() {

    const authState = useSelector(selectAuthState, shallowEqual)

    const dispatch = useDispatch()
    useEffect(() => {
        dispatch(appActions.initializeApp(null))
    }, [])

    clearInterval(handleUpdateToken);
    handleUpdateToken = setInterval(function() {
        dispatch(authActions.updateTokenFromLS())
    }, 60000)

    const layout: ILayout = {
        supplierInfo: { name: 'Эником ООО_' +authState.expires_in},
        auth: authState
    }

    return (
        <Fragment>
            <LayoutApp supplierInfo={ layout.supplierInfo } auth={ layout.auth }/>                        
        </Fragment>
    )
}

const mapStateToProps = (state: IRootState) => ({

})

const mapDispatchToProps = (dispatch: Dispatch) =>({
    
})

export default connect(mapStateToProps, mapDispatchToProps)(AppContainer)