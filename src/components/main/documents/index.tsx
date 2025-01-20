import React from "react"
import { Spin } from "antd"
import { PageHeader } from "@ant-design/pro-layout"
import { commonApi } from "api/common/api"
import NotFound from "components/common/notFound/notFound"
import "./styles.css"
interface IProps {
    code: string
}
export const Document: React.FC<IProps> = (props: IProps) => {
    const { data: response, isFetching: loading } =
        commonApi.endpoints.getDocuments.useQuery(props.code)

    if (loading) return <Spin spinning={loading}></Spin>
    if (!response?.data.innerHTML) return <NotFound />

    return (
        <div className="document">
            <PageHeader
                className="document-page-header"
                backIcon={false}
                title={response?.data.title}
            />
            <div
                contentEditable="true"
                dangerouslySetInnerHTML={{ __html: response?.data.innerHTML }}
            ></div>
        </div>
    )
}
