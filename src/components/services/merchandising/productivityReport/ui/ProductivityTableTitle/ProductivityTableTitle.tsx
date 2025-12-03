import React, { memo } from 'react';

import { Button, Flex, Typography } from 'antd';

const AntText = Typography.Text;

export const ProductivityTableTitle = memo(
    ({
        period,
        allGroupsExpanded,
        onToggleExpandAll,
    }: {
        period: string;
        allGroupsExpanded: boolean;
        onToggleExpandAll: () => void;
    }) => {
        return (
            <Flex align="center" justify="space-between" style={{ paddingRight: 8 }}>
                <AntText strong>период&nbsp;&nbsp;{period}</AntText>
                <Button size="small" onClick={onToggleExpandAll}>
                    {allGroupsExpanded ? 'Свернуть всё' : 'Развернуть всё'}
                </Button>
            </Flex>
        );
    },
);
