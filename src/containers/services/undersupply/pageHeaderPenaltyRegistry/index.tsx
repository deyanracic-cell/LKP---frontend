/* eslint-disable */

import React from 'react';
import { PageHeaderPenaltyRegistryForm } from 'components/services/undersupply/pageHeaderPenaltyRegistry';
import { PageHeaderPenaltyRegistryPropsType } from 'types';

export const PageHeaderPenaltyRegistryContainer: React.FC<PageHeaderPenaltyRegistryPropsType> = (
    props,
) => {
    return (
        <PageHeaderPenaltyRegistryForm
            setParametersVisible={props.setParametersVisible}
            refreshTableContent={props.refreshTableContent}
            user={props.user}
            instruction={props.instruction}
        />
    );
};
