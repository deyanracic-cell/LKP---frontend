import React from "react"
import { PageHeader } from "@ant-design/pro-layout"
import "./styles.css"
import { TitlePage } from "components/ui/titlePage/titlePage"

interface IDocumentProps {
    title: string
    code: string
}
export const Document: React.FC<IDocumentProps> = (props) => {
    return (
        <div className="Document">
            <PageHeader
                className="document-page-header"
                backIcon={false}
                // title={response?.data.title}
                title={
                    <TitlePage className="font-size-26" title={props.title} />
                }
            />

            <div
                contentEditable="true"
                // eslint-disable-next-line react/no-danger
                dangerouslySetInnerHTML={{
                    __html: props.code,
                }}
            />
        </div>
    )
}
