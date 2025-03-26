/* eslint-disable */

import React, { useState, useCallback, useEffect, useRef } from "react"
import { shallowEqual, useSelector } from "react-redux"
import { IRootState } from "redux/reducers/state"
import { selectUserState } from "selectors/layout"
import { LegitimacyComponent } from "components/services/legitimacy"
import { authActions, appActions } from "redux/actions"
import { openNotification } from "modules/common"
import { useNavigate } from "react-router-dom"
import Reaptcha from "reaptcha"
import { useAppDispatch } from "redux/store"

export const ModalLegitimacy: React.FC = () => {
    const dispatch = useAppDispatch()
    const navigate = useNavigate()
    const userState = useSelector(selectUserState, shallowEqual)
    const visibleModal = useSelector(
        (state: IRootState) => state.app.ModalLegitimacy
    )
    const chk: never[] = []
    const pln: { value: never; label: JSX.Element }[] = []
    userState.objLegitimacy.forEach(({ id, innerHTML, check }) => {
        // check === true ? chk.push(id) : null
        if (check) {
            chk.push(id)
        }
        //чтобы ссылки открывались в новых вкладка
        const parser = new DOMParser()
        let content = parser.parseFromString(innerHTML, "text/html")
        const anchors = content.getElementsByTagName("a")
        Array.from(anchors).forEach((a) => {
            a.setAttribute("target", "_blank")
        })
        pln.push({
            value: id,
            label: (
                <div
                    dangerouslySetInnerHTML={{ __html: content.body.innerHTML }}
                ></div>
            ),
        })
    })
    const [checkedList, setCheckedList] = useState(chk)
    const [indeterminate, setIndeterminate] = useState(true)
    const [checkAll, setCheckAll] = useState(false)
    const [plainOptions] = useState(pln)
    const [reCapthca, setReCapthca] = useState(false)
    const [loading, setLoading] = useState(false)
    const captchaRef = useRef<Reaptcha>(null)

    useEffect(() => {
        if (visibleModal && !reCapthca) {
            setLoading(true)
        }
    }, [reCapthca, visibleModal])

    const onChange = useCallback(
        (list: any) => {
            setCheckedList(list)
            setIndeterminate(!!list.length && list.length < plainOptions.length)
            setCheckAll(list.length === plainOptions.length)
        },
        [plainOptions.length]
    )

    const onCheckAllChange = useCallback(
        (e: any) => {
            setCheckedList(
                e.target.checked ? plainOptions.map((a) => a.value) : []
            )
            setIndeterminate(false)
            setCheckAll(e.target.checked)
        },
        [plainOptions]
    )

    const onSubmit = useCallback(() => {
        setLoading(true)
        if (!reCapthca) {
            openNotification("error", "Ошибка", "Подтвердите, что вы не робот!")
            setLoading(false)
            return
        }
        if (!checkAll) {
            openNotification(
                "error",
                "Ошибка",
                "Выберите все пункты соглашения!"
            )
            setLoading(false)
            return
        }
        dispatch(
            authActions.sendLegitimacy({
                list: checkedList,
                navigate: navigate,
            })
        )
        setLoading(false)
    }, [checkAll, checkedList, dispatch, navigate, reCapthca])

    const setVisibleModal = useCallback(
        (e: boolean) => {
            dispatch(appActions.modalLegitimacy(e))
        },
        [dispatch]
    )

    return (
        <LegitimacyComponent
            user={userState}
            setCheckedList={setCheckedList}
            checkedList={checkedList}
            indeterminate={indeterminate}
            checkAll={checkAll}
            setCheckAll={setCheckAll}
            onChange={onChange}
            onCheckAllChange={onCheckAllChange}
            plainOptions={plainOptions}
            onSubmit={onSubmit}
            setReCapthca={setReCapthca}
            reCapthca={reCapthca}
            visibleModal={visibleModal}
            setVisibleModal={setVisibleModal}
            loading={loading}
            setLoading={setLoading}
            captchaRef={captchaRef}
        />
    )
}
