import React from 'react'
import {connect} from 'react-redux'
import MainForm from 'components/main/mainForm'
import {IRootState} from 'redux/reducers/state'
import './styles.css'
import {Dispatch} from 'redux'


type IMainContainerProps = ReturnType<typeof mapDispatchToProps>

function MainContainer(props: IMainContainerProps) {
    return (
        <div className='main-form-container'>
            Контент главной формы
            <div>
            <MainForm handleSubmit= {console.log } handleError={ console.error } />
            </div> 
        </div>
    )
}

const mapStateToProps = (state: IRootState) => ({

})

const mapDispatchToProps = (dispatch: Dispatch) =>({
    
})

export default connect(mapStateToProps, mapDispatchToProps)(MainContainer)