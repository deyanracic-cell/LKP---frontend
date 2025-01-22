/* eslint-disable */

import React, { useCallback, useEffect, useState } from "react"
import { GroupComponent } from "components/services/priceChange/application/group"
import {
    IChangeData,
    IChangePriceData,
    IGroupContainersProps,
    IGroupData,
    IWaresLists,
} from "types"
import { Form } from "antd"
import { CommentComponent } from "components/services/priceChange/application/comment"
import { openNotification } from "modules/common"
import { GroupCopyComponent } from "components/services/priceChange/application/groupCopy"

export const GroupContainer: React.FC<IGroupContainersProps> = (
    props: IGroupContainersProps
) => {
    const [selectedRowKeys, setSelectedRowKeys] = useState([] as string[])
    const [selectedCopyRowKeys, setSelectedCopyRowKeys] = useState(
        [] as string[]
    )

    const [form] = Form.useForm()
    const [formComment] = Form.useForm()
    const [loading, setLoading] = useState(false)
    const [visibleComment, setVisibleComment] = useState(false)
    const [visibleGroupCopy, setVisibleGroupCopy] = useState(false)
    const [commentParams, setCommentParams] = useState(
        {} as { rowIndex: number }
    )
    const [data, setData] = useState([] as IGroupData[])
    const [copyParams, setCopyParams] = useState(
        {} as { field: string; value: string }
    )
    const [fieldValue, setFieldValue] = useState(["price", "comment"])

    useEffect(() => {
        setLoading(true)
        setData(
            props.data.map((i: IWaresLists) => ({
                id: i.id,
                name: i.name,
                price: "",
                comment: "",
            }))
        )
        setLoading(false)
    }, [props.data])

    const onInputChange = useCallback(
        (key: string, records: { index: number; value: string | number }[]) => {
            const newData = [...data]
            let newSelectedRows = [...selectedRowKeys]
            records.forEach((record) => {
                //@ts-ignore
                newData[record.index][key] = record.value
                const recordId = newData[record.index].id
                if (record.value && !newSelectedRows.includes(recordId)) {
                    newSelectedRows = newSelectedRows.concat(recordId)
                } else if (
                    !record.value &&
                    newSelectedRows.includes(recordId)
                ) {
                    newSelectedRows = newSelectedRows.filter(
                        (id) => id !== recordId
                    )
                }
            })
            setData(newData)
            setSelectedRowKeys(newSelectedRows)
        },
        [data, selectedRowKeys]
    )

    function nameNewPrice(id: string) {
        return "newPrice" + id
    }

    const closeModalGroup = useCallback(() => {
        props.setVisibleGroup(false)
        setSelectedRowKeys([])
        form.resetFields()
        setFieldValue(form.getFieldValue("field"))
    }, [form, props])

    const applyParametersGroup = useCallback(() => {
        form.validateFields()
            .then((values) => {
                setLoading(true)
                if (!selectedRowKeys.length) {
                    openNotification(
                        "error",
                        "Ошибка при сохранении заявки",
                        "Нет данных для изменения"
                    )
                    setLoading(false)
                    return false
                }
                const newPrice = {}
                const changePrice: IChangePriceData[] = []
                const changeComment: IChangeData[] = []
                data.forEach((record: IGroupData, rowIndex: number) => {
                    if (selectedRowKeys.includes(record.id)) {
                        if (values.field?.includes("price")) {
                            values.region.forEach((regId: string) => {
                                Object.assign(newPrice, {
                                    [props.nameNewPriceCommon(
                                        record.id,
                                        regId
                                    )]: record.price,
                                })
                                changePrice.push({
                                    index: rowIndex,
                                    value: record.price,
                                    regionId: regId,
                                    recordId: record.id,
                                })
                            })
                        }
                        if (values.field?.includes("comment")) {
                            values.region.forEach((regId: string) => {
                                changeComment.push({
                                    // index: rowIndex,
                                    value: record.comment,
                                    regionId: regId,
                                    recordId: record.id,
                                })
                            })
                        }
                    }
                })
                props.changeGroupApplication(changePrice, changeComment)
                props.formApplication.setFieldsValue({
                    ...newPrice,
                })
                closeModalGroup()
                setLoading(false)
            })

            .catch((errorInfo) => {})
    }, [closeModalGroup, data, form, props, selectedRowKeys])

    const copyPriceClick = useCallback(
        (recordId: string) => {
            const value = form.getFieldValue(nameNewPrice(recordId))
            setCopyParams({ field: "price", value: value ? value : "" })
            setSelectedCopyRowKeys([recordId])
            setVisibleGroupCopy(true)
        },
        [form]
    )

    const copyCommentClick = useCallback((recordId: string, value: string) => {
        setCopyParams({ field: "comment", value: value ? value : "" })
        setSelectedCopyRowKeys([recordId])
        setVisibleGroupCopy(true)
    }, [])

    const onSelectFieldChange = useCallback((value: string[]) => {
        setFieldValue(value)
    }, [])

    /* COMMENT */
    const closeModalComment = useCallback(() => {
        setVisibleComment(false)
        setCommentParams({} as { rowIndex: number })
        formComment.resetFields()
    }, [formComment])

    const applyParametersComment = useCallback(() => {
        formComment
            .validateFields()
            .then((values) => {
                onInputChange("comment", [
                    { index: commentParams.rowIndex, value: values.comment },
                ])
                closeModalComment()
            })
            .catch((error) => {})
    }, [closeModalComment, commentParams.rowIndex, formComment, onInputChange])

    const openCommentModal = useCallback(
        (rowIndex: number, text: string) => {
            formComment.setFieldsValue({ comment: text })
            setCommentParams({ rowIndex: rowIndex })
            setVisibleComment(true)
        },
        [formComment]
    )

    /*GROUP COPY */

    const closeModalGroupCopy = useCallback(() => {
        setSelectedCopyRowKeys([])
        setVisibleGroupCopy(false)
    }, [])

    const applyGroupCopy = useCallback(() => {
        const dataChg: {
            index: number
            value: string | number
            recordId: string
        }[] = []
        data.forEach((record, index) => {
            if (selectedCopyRowKeys.includes(record.id)) {
                dataChg.push({
                    index: index,
                    value: copyParams.value,
                    recordId: record.id,
                })
            }
        })
        if (copyParams.field === "price") {
            const newPrice = dataChg.reduce(
                (a, v) => ({ ...a, [nameNewPrice(v.recordId)]: v.value }),
                {}
            )
            form.setFieldsValue({
                ...newPrice,
            })
        }
        onInputChange(copyParams.field, dataChg)
        closeModalGroupCopy()
    }, [
        closeModalGroupCopy,
        copyParams.field,
        copyParams.value,
        data,
        form,
        onInputChange,
        selectedCopyRowKeys,
    ])

    return (
        <>
            <GroupComponent
                form={form}
                loading={loading}
                closeModal={closeModalGroup}
                visible={props.visibleGroup}
                applyParameters={applyParametersGroup}
                data={data}
                selectedRowKeys={selectedRowKeys}
                setSelectedRowKeys={setSelectedRowKeys}
                regions={props.regions}
                openCommentModal={openCommentModal}
                onInputChange={onInputChange}
                nameNewPrice={nameNewPrice}
                copyPriceClick={copyPriceClick}
                copyCommentClick={copyCommentClick}
                onSelectFieldChange={onSelectFieldChange}
                fieldValue={fieldValue}
            />
            <CommentComponent
                form={formComment}
                closeModal={closeModalComment}
                visible={visibleComment}
                applyParameters={applyParametersComment}
            />
            <GroupCopyComponent
                data={data}
                closeModal={closeModalGroupCopy}
                visible={visibleGroupCopy}
                applyParameters={applyGroupCopy}
                selectedRowKeys={selectedCopyRowKeys}
                setSelectedRowKeys={setSelectedCopyRowKeys}
                copyParams={copyParams}
            />
        </>
    )
}
