import {connect, shallowEqual, useDispatch, useSelector} from "react-redux"
import {IRootState} from "redux/reducers/state"
import './styles.css';
import {Dispatch} from "redux"
import { Fragment, useEffect } from "react"
import { LayoutApp } from "components/LayoutApp"
import { selectAuthState } from "selectors"
import { IAuth, ILayout } from "types"
import { appActions, authActions } from "redux/actions"
import { lsToken } from "modules/local_storage/token"
import _ from "lodash"


type IAppContainerProps = ReturnType<typeof mapDispatchToProps>

const updateTokenInStorage = (authState: any, dispatch: Dispatch<any>) => {
    const token_localStorage = lsToken()
    
    if(!(authState.access_token===token_localStorage.data.access_token
        && authState.refresh_token===token_localStorage.data.refresh_token
        && authState.expires_in===token_localStorage.data.expires_in
        ) && authState.expires_in > 0)
            {
                
                dispatch(authActions.updateTokenFromLS(_.pick(token_localStorage.data, 
                    ['access_token','refresh_token','expires_in']) as IAuth))
            }
}

function AppContainer() {

    const authState = useSelector(selectAuthState, shallowEqual)

    const dispatch = useDispatch()
    useEffect(() => {
        dispatch(appActions.initializeApp(null))
    }, [])

    
    setInterval(() => {
        updateTokenInStorage(authState, dispatch)
    } , 1000)
    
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