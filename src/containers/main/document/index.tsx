import React from "react"
import { Document } from "components/main/documents"
import { Spin } from "antd"
import { commonApi } from "api/common/api"
import "./styles.css"
import NotFound from "components/common/notFound/notFound"

export const DocumentContainer: React.FC<{ code: string }> = (props: {
    code: string
}) => {
    const { data: response, isFetching: loading } =
        commonApi.endpoints.getDocuments.useQuery(props.code)
    return (
        <div className="DocumentContainer">
            <Spin spinning={loading} className="DocumentContainer__spin">
                {response?.data.innerHTML ? (
                    <Document
                        code={response?.data.innerHTML}
                        title={response?.data.title || ""}
                    />
                ) : (
                    <NotFound />
                )}
            </Spin>
        </div>
    )
}
