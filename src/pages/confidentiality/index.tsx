import { PADDING_MAIN, LAYOUT_HEIGHT } from "const/constants"
import DocumentContainer from "containers/main/document"

const ConfidentialityPage = () => {
    return (
        <div
            style={{
                padding: PADDING_MAIN,
                height: LAYOUT_HEIGHT,
                overflow: "auto",
            }}
        >
            <DocumentContainer code="confidentiality" />
        </div>
    )
}

export default ConfidentialityPage
