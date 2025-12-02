import { Badge, Flex } from 'antd';

import styles from './MerchandisingScheduleLegend.module.scss';

const legends = [
    {
        label: 'Прошедший период запрещен к редактированию',
        color: 'var(--MERCHANDISING_SCHEDULE_CELL_BG_DISABLED)',
    },
    {
        label: 'Ожидается поставка',
        color: 'var(--MERCHANDISING_SCHEDULE_CELL_BG_DELIVERY)',
    },
];

export const MerchandisingScheduleLegend = () => {
    return (
        <Flex className={styles.MerchandisingScheduleLegend} gap={16}>
            {legends.map((legend) => (
                <Badge key={legend.label} color={legend.color} text={legend.label} />
            ))}
        </Flex>
    );
};
