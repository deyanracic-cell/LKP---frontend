import React, {useState, useCallback } from 'react'
import { shallowEqual, useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'
import { selectUserState } from 'selectors/layout'
import LegitimacyComponent from 'components/services/legitimacy'
import { useDispatch } from 'react-redux'
import { authActions, appActions } from 'redux/actions'
import { openNotification } from 'modules/common'

export const ModalLegitimacy: React.FC = () => {
    const userState = useSelector(selectUserState, shallowEqual)
    const visibleModal = useSelector(
        (state: IRootState) => state.app.ModalLegitimacy
    )
    const chk = new Array()
    const pln = new Array()
    userState.objLegitimacy.map(({ id, innerHTML, check }) => (
        check === true ? chk.push(id) : null,
        pln.push({value: id, label: <div dangerouslySetInnerHTML={{ __html:innerHTML}}></div>
        }) 
    ))
    const [checkedList, setCheckedList] = useState(chk);
    const [indeterminate, setIndeterminate] = useState(true);
    const [checkAll, setCheckAll] = useState(false);
    const [plainOptions] = useState(pln);
    const [reCapthca, setReCapthca] = useState(false);

    const onChange = (list: any) => {
        setCheckedList(list);
        setIndeterminate(!!list.length && list.length < plainOptions.length);
        setCheckAll(list.length === plainOptions.length);
    };

    const onCheckAllChange = (e: any) => {
        setCheckedList(e.target.checked ? plainOptions.map(a => a.value) : []);
        setIndeterminate(false);
        setCheckAll(e.target.checked);
    };

    const dispatch = useDispatch()
    const onSubmit = () => {
        if (!reCapthca){
            openNotification('error', 'Ошибка', 'Подтвердите, что вы не робот!')
            return
        }
        if (!checkAll){
            openNotification('error', 'Ошибка', 'Выберите все пункты соглашения!')
            return
        }
        dispatch(authActions.sendLegitimacy(checkedList))
    };

    const setVisibleModal = useCallback((e: boolean) => {
        dispatch(appActions.modalLegitimacy(e))
    }, [dispatch])

    // dispatch(appActions.modalLegitimacy(true))
    // setVisibleModal(true)
    return <LegitimacyComponent user={userState}
    setCheckedList={setCheckedList} checkedList={checkedList} 
    indeterminate={indeterminate} checkAll={checkAll} 
    setCheckAll={setCheckAll} onChange={onChange} 
    onCheckAllChange={onCheckAllChange}
    plainOptions={plainOptions} onSubmit={onSubmit}
    setReCapthca={setReCapthca} reCapthca={reCapthca}
    // logout={logoutCallback}
    visibleModal={visibleModal} setVisibleModal={setVisibleModal}
    />
}
