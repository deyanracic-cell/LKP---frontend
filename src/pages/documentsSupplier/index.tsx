import { PADDING_MAIN, LAYOUT_HEIGHT } from "const/constants"
import DocumentContainer from "containers/main/document"

function DocumentsSupplierPage() {
    return (
        <div
            style={{
                padding: PADDING_MAIN,
                height: LAYOUT_HEIGHT,
                overflow: "auto",
            }}
        >
            <DocumentContainer code="documentsSupplier" />
        </div>
    )
}

export default DocumentsSupplierPage
