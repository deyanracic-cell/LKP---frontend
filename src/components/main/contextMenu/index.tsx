import "./styles.css"

export type Props = {
    visible: boolean
    x: number
    y: number
}
const ContextMenu = (props: Props) =>
    props.visible ? (
        <ul
            className="popup"
            style={{ left: `${props.x}px`, top: `${props.y}px` }}
        >
            <li>Like it</li>
        </ul>
    ) : (
        <span></span>
    )

export default ContextMenu
