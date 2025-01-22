import { PADDING_MAIN, LAYOUT_HEIGHT } from "const/constants"
import { OutsourcingContainer } from "containers/services/outsourcing"

const Outsourcing = () => {
    return (
        <div
            id="outsourcing-content"
            style={{
                padding: PADDING_MAIN,
                height: LAYOUT_HEIGHT,
                overflow: "auto",
            }}
        >
            <OutsourcingContainer />
        </div>
    )
}

export default Outsourcing
