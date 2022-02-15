import { PageHeader } from 'antd'
import React, { Fragment } from 'react'
import { IDocument } from 'types/documents'
import './styles.css'

export const Document: React.FC<IDocument> = (props: IDocument) => {

    if (!props)
        return <Fragment />

    return (
        <div className="document">
            
            <PageHeader
                className="document-page-header"
                backIcon={false}
                title={props.title}
            />
            <div contentEditable='true'  dangerouslySetInnerHTML={{ __html:props.innerHTML}}></div>
        </div>
    )
}
