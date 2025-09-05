import { FC } from 'react';

import { Spin } from 'antd';
import { commonApi } from 'api/common/api';
import NotFound from 'components/common/notFound/notFound';
import { Document } from 'components/main/documents';

import './styles.css';

interface IDocumentContainerProps {
    code: string;
}

export const DocumentContainer: FC<IDocumentContainerProps> = ({ code }) => {
    const { data: response, isFetching: loading } = commonApi.endpoints.getDocuments.useQuery(
        code,
        { refetchOnMountOrArgChange: true },
    );

    return (
        <div className="DocumentContainer">
            <Spin spinning={loading} className="DocumentContainer__spin">
                {response?.data?.innerHTML ? (
                    <Document
                        title={response?.data.title || ''}
                        innerHTML={response?.data.innerHTML}
                    />
                ) : (
                    <NotFound />
                )}
            </Spin>
        </div>
    );
};
