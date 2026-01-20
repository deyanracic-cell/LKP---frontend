import { BarProps } from 'recharts';

const CustomBarShape = ({ x, y, width, height, fill }: BarProps) => {
    const safeHeight = Math.max(0, height ? height - 15 : 0);

    return <rect x={x} y={y} width={width} height={safeHeight} rx={14} ry={14} fill={fill} />;
};

export default CustomBarShape;
