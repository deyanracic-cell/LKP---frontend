import { Button, Input, Space } from "antd"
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