/* eslint-disable */
import { ReactNode } from 'react';
import { notification } from 'antd';
import { isString } from 'lodash';

export const openNotification = (
    type: 'success' | 'info' | 'error' | 'warning',
    message: string,
    description: string | ReactNode,
) => {
    notification.open({
        type,
        message,
        description:
            typeof description === 'string' ? (
                <div>
                    {description.split('\n').map((line, index) => (
                        <div key={index}>{line}</div>
                    ))}
                </div>
            ) : (
                description
            ),
    });
};

export const checkFetchErrorMessage = (error: any) => {
    let errorMsg = '';
    if (isString(error)) {
        errorMsg = error;
    } else if ('data' in error) {
        if ('messages' in error.data) {
            errorMsg = error.data.messages[0];
        } else if ('detail' in error.data) {
            errorMsg = error.data.detail;
        } else {
            errorMsg = error.data;
        }
    } else if ('error' in error) {
        errorMsg = error.error;
    }
    return errorMsg;
};
