/* eslint-disable */

import React from "react"
import { Document } from "components/main/documents"

const DocumentContainer: React.FC<{ code: string }> = (props: {
    code: string
}) => <Document code={props.code} />

export default DocumentContainer
