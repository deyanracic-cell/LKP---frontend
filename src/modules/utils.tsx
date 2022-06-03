import { Button, Input, Space, Spin } from "antd"
import { SearchOutlined } from '@ant-design/icons'

let searchInput: any


const handleSearch = (
    selectedKeys: string[],
    confirm: () => void,
    dataIndex: string
) => {
    confirm()
    // setSearchText(selectedKeys[0])
    // setSearchedColumn(dataIndex)
}

const handleReset = (
    clearFilters: () => void,
    confirm: () => void) => {
    clearFilters()
    confirm()
    // setSearchText('')
}  

export const getColumnSearchProps = (dataIndex: string, title?: string) => ({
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
    }) => (
        <div className="div-search">
            <Input
                className="input-search"
                ref={(node) => {
                    searchInput = node
                }}
                placeholder={`Поиск ${title}`}
                value={selectedKeys[0]}
                onChange={(e) =>
                    setSelectedKeys(e.target.value ? [e.target.value] : [])
                }
                onPressEnter={() =>
                    handleSearch(selectedKeys, confirm, dataIndex)
                }
            />
            <Space>
                <Button
                    className="button-search"
                    type="primary"
                    onClick={() =>
                        handleSearch(selectedKeys, confirm, dataIndex)
                    }
                    icon={<SearchOutlined />}
                    size="small"
                >
                    Поиск
                </Button>
                <Button
                    className="button-search"
                    onClick={() => handleReset(clearFilters, confirm)}
                    size="small"
                >
                    Сбросить
                </Button>
            </Space>
        </div>
    ),
    filterIcon: (filtered: boolean) => (
        <SearchOutlined
            className={filtered ? 'search-outlined' : undefined}
        />
    ),
    //@ts-ignore
    onFilter: (value: string, record: any) =>
        record[dataIndex]
            ? record[dataIndex]
                  .toString()
                  .toLowerCase()
                  .includes(value.toLowerCase())
            : '',
    onFilterDropdownVisibleChange: (visible: boolean) => {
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
export function getScrollPaginationTable(classParent: string, idTable: string, listClassAfter?: string, idParent?: string){
    const divCom = idParent ? document.getElementById(idParent) : document.getElementsByClassName(classParent)[0]
    const divTbl = document.getElementById(idTable)
    let yTblHead = 0
    let yDivComm = 0
    let yDivAfter = 0
    let yDivPag = 0
    let yDivSummary = 0
    let divTr
    let pagination 
    let heightScroll
    if (divCom && divCom.getBoundingClientRect().bottom>0) {
        yDivComm = divCom.getBoundingClientRect().bottom
        if (divTbl) {
            yTblHead = divTbl
                .getElementsByClassName('ant-table-thead')[0]
                .getBoundingClientRect().bottom
            divTr = divTbl.getElementsByClassName('ant-table-row')
        }
        const divPag= divCom.getElementsByClassName('ant-table-pagination')[0]
        if (divPag){
            yDivPag= divPag.getBoundingClientRect().height 
        }
        const divSummary= divCom.getElementsByClassName('ant-table-summary')[0]
        if (divSummary){
            yDivSummary= divSummary.getBoundingClientRect().height 
        }
        if (listClassAfter){
            listClassAfter.split('/').forEach((value: string)=>{
                let divAfter= divCom.getElementsByClassName(value)[0]
                if (divAfter){
                    yDivAfter += divAfter.getBoundingClientRect().height 
                }
            })
        }
        heightScroll = yDivComm - yTblHead - yDivPag-yDivAfter-yDivSummary
        // setScroll(heightScroll)
        if (divTr && divTr?.length) {
            const hTr = divTr[0].clientHeight
            pagination = Math.floor((heightScroll - 10) / hTr)
        }
    }
    return {pagination: pagination, scroll: heightScroll}
}

export function noWrapTitle(title: string){
    return <span style={{whiteSpace: "nowrap"}}>{title}</span>
}
