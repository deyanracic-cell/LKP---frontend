import { BarProps } from "recharts"

// eslint-disable-next-line react/destructuring-assignment
export const сustomBarShape = ({ x, y, width, height, fill }: BarProps) => {
    return (
        <rect
            x={x}
            y={y}
            width={width}
            height={height ? height - 15 : 0}
            rx={14}
            ry={14}
            fill={fill}
        />
    )
}
