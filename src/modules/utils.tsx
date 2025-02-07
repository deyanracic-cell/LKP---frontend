/* eslint-disable */

import dayjs, { Dayjs } from "dayjs"
import { Button, Input, Space, Spin } from "antd"
import { SearchOutlined } from "@ant-design/icons"

let searchInput: any

const handleSearch = (
    selectedKeys: string[],
    confirm: () => void,
    close: () => void,
    dataIndex: string,
    confirmUser?: (value: string, dataIndex: string) => void
) => {
    if (confirmUser) {
        confirmUser(selectedKeys[0], dataIndex)
        close()
    } else {
        confirm()
    }
}

const handleReset = (
    clearFilters: () => void,
    confirm: () => void,
    close: () => void,
    dataIndex: string,
    confirmUser?: (value: string, dataIndex: string) => void
) => {
    clearFilters()
    if (confirmUser) {
        confirmUser("", dataIndex)
        close()
    } else {
        confirm()
    }
}

export const getColumnSearchProps = (
    dataIndex: string,
    title?: string,
    confirmUser?: (value: string, dataIndex: string) => void,
    inputType?: string,
    componentIcon?: JSX.Element,
    filteredUser?: boolean
) => ({
    // @ts-ignore
    filterDropdown: ({
        // @ts-ignore
        setSelectedKeys,
        // @ts-ignore
        selectedKeys,
        // @ts-ignore
        confirm,
        // @ts-ignore
        clearFilters,
        // @ts-ignore
        close,
    }) => (
        <div className="div-search" onKeyDown={(e) => e.stopPropagation()}>
            <Input
                className="input-search"
                type={inputType ? inputType : "text"}
                ref={(node) => {
                    searchInput = node
                }}
                placeholder={`Поиск ${title}`}
                value={selectedKeys[0]}
                onChange={(e) =>
                    setSelectedKeys(e.target.value ? [e.target.value] : [])
                }
                onPressEnter={() =>
                    handleSearch(
                        selectedKeys,
                        confirm,
                        close,
                        dataIndex,
                        confirmUser
                    )
                }
            />
            <Space>
                <Button
                    className="button-search"
                    type="primary"
                    onClick={() =>
                        handleSearch(
                            selectedKeys,
                            confirm,
                            close,
                            dataIndex,
                            confirmUser
                        )
                    }
                    icon={<SearchOutlined rev={undefined} />}
                    size="small"
                >
                    Поиск
                </Button>
                <Button
                    className="button-search"
                    onClick={() =>
                        handleReset(
                            clearFilters,
                            confirm,
                            close,
                            dataIndex,
                            confirmUser
                        )
                    }
                    size="small"
                >
                    Сбросить
                </Button>
            </Space>
        </div>
    ),
    filterIcon: (filtered: boolean) =>
        componentIcon ? (
            componentIcon
        ) : (
            <SearchOutlined
                style={{ fontSize: "18px" }}
                className={
                    filtered || filteredUser ? "search-outlined" : undefined
                }
                rev={undefined}
            />
        ),
    //@ts-ignore
    onFilter: (value: string, record: any) =>
        record[dataIndex]
            ? record[dataIndex]
                  .toString()
                  .toLowerCase()
                  .includes(value.toLowerCase())
            : "",
    onFilterDropdownOpenChange: (visible: boolean) => {
        if (visible) {
            setTimeout(() => searchInput.select(), 100)
        }
    },
})

export const filterSearch = (input: any, record: any) => {
    return record.text.toUpperCase().includes(input.toUpperCase())
}

export const filterList = (arrayValues: string[] | null, loading?: boolean) => {
    return !loading && arrayValues
        ? arrayValues.map((t: string) => ({ text: t, value: t }))
        : [{ text: <Spin size="small" spinning={true}></Spin> }]
}
export function getScrollPaginationTable(
    classParent: string,
    idTable: string,
    listClassAfter?: string,
    idParent?: string
) {
    const divCom = idParent
        ? document.getElementById(idParent)
        : document.getElementsByClassName(classParent)[0]
    const divTbl = document.getElementById(idTable)
    let yTblHead = 0
    let yDivComm = 0
    let yDivAfter = 0
    let yDivPag = 0
    let yDivSummary = 0
    let divTr
    let pagination
    let heightScroll
    if (divCom && divCom.getBoundingClientRect().bottom > 0) {
        yDivComm = divCom.getBoundingClientRect().bottom
        if (divTbl) {
            yTblHead = divTbl
                .getElementsByClassName("ant-table-thead")[0]
                .getBoundingClientRect().bottom
            divTr = divTbl.getElementsByClassName("ant-table-row")
        }
        const divPag = divCom.getElementsByClassName("ant-table-pagination")[0]
        if (divPag) {
            yDivPag = divPag.getBoundingClientRect().height
        }
        const divSummary = divCom.getElementsByClassName("ant-table-summary")[0]
        if (divSummary) {
            yDivSummary = divSummary.getBoundingClientRect().height
        }
        if (listClassAfter) {
            listClassAfter.split("/").forEach((value: string) => {
                let divAfter = divCom.getElementsByClassName(value)[0]
                if (divAfter) {
                    yDivAfter += divAfter.getBoundingClientRect().height
                }
            })
        }
        heightScroll = yDivComm - yTblHead - yDivPag - yDivAfter - yDivSummary
        // setScroll(heightScroll)
        if (divTr && divTr?.length) {
            const hTr = divTr[0].clientHeight
            pagination = Math.floor((heightScroll - 10) / hTr)
        }
    }
    return { pagination: pagination, scroll: heightScroll }
}

export function noWrapTitle(title: string) {
    return <span style={{ whiteSpace: "nowrap" }}>{title}</span>
}

export const dateToISO = (date: Date): string => {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(
        2,
        "0"
    )}-${String(date.getDate()).padStart(2, "0")}T00:00:00`
}

export const checkTimeCrossing = (
    busyStartTime: string,
    busyEndTime: string,
    newStartTime: string,
    newEndTime: string
): boolean => {
    let newStart = dayjs(newStartTime, "HH:mm:ss")
    let newEnd = dayjs(newEndTime, "HH:mm:ss")
    let busyStart = dayjs(busyStartTime, "HH:mm:ss")
    let busyEnd = dayjs(busyEndTime, "HH:mm:ss")

    // учитываем случаи когда конец времени меньше начала что указывает на пересечение полуночи
    if (newEnd.isBefore(newStart)) {
        newEnd = newEnd.add(1, "day")
    }
    if (busyEnd.isBefore(busyStart)) {
        busyEnd = busyEnd.add(1, "day")
    }

    // проверка на пересечение
    const overlap = newStart.isBefore(busyEnd) && busyStart.isBefore(newEnd)
    return overlap
}
