import { Space, Typography } from "antd"
import { ISupplierDataByName } from "types"
import { SupplierStatusType } from "types/formSupplier"

const { Text } = Typography

export const getSupplierByNameAutocompleteData = (
    data: { data: ISupplierDataByName }[]
) => {
    return data.map((i, index) => {
        return {
            value: index,
            label: (
                <Space direction="vertical" size={1}>
                    <Text
                        strong
                        delete={
                            i.data.state.status !== SupplierStatusType.active
                                ? true
                                : false
                        }
                    >
                        {i.data.name.short_with_opf}
                    </Text>
                    <Text>
                        {i.data.inn} {i.data.address.value}
                    </Text>
                </Space>
            ),
        }
    })
}
