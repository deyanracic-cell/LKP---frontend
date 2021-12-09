import { useState} from 'react'
import { Button, Input, Space, Tabs} from 'antd'
import { SearchOutlined } from '@ant-design/icons'
import {  TabsScheduleDeliveryContainerPropsType } from 'types'
import { TableScheduleFormContainer } from './common'
import { TableScheduleConditionsContainer } from './conditions'
const { TabPane } = Tabs;
export function TabsScheduleDeliveryContainer (
    props: TabsScheduleDeliveryContainerPropsType
    ) {
    const [searchText, setSearchText] = useState('')
    const [searchedColumn, setSearchedColumn] = useState('')        

    const handleSearch = (
        selectedKeys: string[],
        confirm: () => void,
        dataIndex: string
    ) => {
        confirm()
        setSearchText(selectedKeys[0])
        setSearchedColumn(dataIndex)
    }

    const handleReset = (
        clearFilters: () => void,
        confirm: () => void) => {
        clearFilters()
        confirm()
        setSearchText('')
    }   

    const getHeightSCroll = (idTbl: string) =>{
        let divCom= document.getElementById('div-common')
        let divTbl= document.getElementById(idTbl)
        let yTblHead = 0
        let yDivComm = 0
        if(divTbl){
            yTblHead = divTbl.getElementsByClassName("ant-table-thead")[0].getBoundingClientRect().bottom  
        }  
        if(divCom){
            yDivComm = divCom.getBoundingClientRect().bottom  
        }
        return yDivComm-yTblHead
    }
    let searchInput: any

    const getColumnSearchProps = (dataIndex: string, title: string) => ({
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


    return (        
            <Tabs defaultActiveKey="1">
                <TabPane tab="ГРАФИК" key="1">
                    <TableScheduleFormContainer
                        tableContent={props.tableCommContent}
                        getHeightSCroll={getHeightSCroll}
                        loading={props.loadingComm}
                        getColumnSearchProps={getColumnSearchProps}
                        period={props.period}
                    />
                </TabPane>
                <TabPane tab="УСЛОВИЯ" key="2">
                    <TableScheduleConditionsContainer
                        tableContent={props.tableConditionsContent}
                        loading={props.loadingConditions}
                        getHeightSCroll={getHeightSCroll}
                        getColumnSearchProps={getColumnSearchProps}
                    />
                </TabPane>
            </Tabs>
    )
}

