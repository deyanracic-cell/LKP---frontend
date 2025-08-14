/* eslint-disable */
import { useState } from "react"
import { Spin } from "antd"
import { FormSupplierContainer } from "containers/services/formSupplier"
import ServiceAvailability from "components/serviceAvailability/serviceAvailability"
import { authApi } from "api/auth/api"

const FormSupplierPage = () => {
    // TODO удалить  flag и сделать показ сообщения о недоступности сервиса в зависимости от ответа checkBitrixPortal
    const [flag, setFlag] = useState<boolean>(true)
    const { data, isLoading } = authApi.endpoints.checkBitrixPortal.useQuery()

    return (
        <Spin spinning={isLoading}>
            {flag ? (
                <FormSupplierContainer />
            ) : (
                <ServiceAvailability title="Извините, сервис Битрикс недоступен" />
            )}
        </Spin>
    )
}

export default FormSupplierPage
