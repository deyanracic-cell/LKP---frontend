import React, { useEffect } from 'react'
import {connect} from 'react-redux'
import HomeForm from 'components/home/homeForm'
import {IRootState} from 'redux/reducers/state'
import './styles.css'
import {Dispatch} from 'redux'
import {IHome} from 'types'
import {homeActions} from 'redux/actions'
import { useSelector } from 'react-redux'
import { useFetch } from 'hooks'
import { HOME_TEST2 } from 'modules/endpoints'


type IHomeContainerProps = ReturnType<typeof mapDispatchToProps>

function HomeContainer(props: IHomeContainerProps) {
    const Result = useSelector((state: IRootState) => state.home.Result)
    const {response, performFetch} = useFetch(HOME_TEST2)
    const { data } = response;

    useEffect(() => {
        performFetch(undefined)
    }, [performFetch])
    
    const Result2 =  data ? 'Результат из контейнерной компоненты после загрузки компоненты: ' + JSON.stringify(data.data): ''

    return (
        <div className='home-form-container'>
            <div>
                <HomeForm handleSubmit={props.home} handleError={console.error } Result = {Result} Result2 = {Result2} />
            </div>
            <br/>

            <div style={{fontSize: 14, color: 'blue'}}>
                Диспатч результата запроса на сервер из контейнерной компоненты:
                <br/>
            </div>
            { Result2 }
        </div>
    )
}

const mapStateToProps = (state: IRootState) => ({

})

const mapDispatchToProps = (dispatch: Dispatch) =>({
    home: (payload: IHome) => dispatch(homeActions.setHome(payload)),
    result: (payload: string) => dispatch(homeActions.setResult(payload))
})

export default connect(mapStateToProps, mapDispatchToProps)(HomeContainer)