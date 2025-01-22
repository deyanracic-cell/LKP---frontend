import { PADDING_MAIN, LAYOUT_HEIGHT } from "const/constants"
import DocumentContainer from "containers/main/document"

const CommercialSecretyPage = () => {
    return (
        <div
            style={{
                padding: PADDING_MAIN,
                height: LAYOUT_HEIGHT,
                overflow: "auto",
            }}
        >
            <DocumentContainer code="commercialSecret" />
        </div>
    )
}

export default CommercialSecretyPage
