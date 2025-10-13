import { FC } from 'react';

import { PageHeader } from '@ant-design/pro-layout';
import { TitlePage } from 'components/ui/titlePage/titlePage';

import './styles.css';

interface IDocumentProps {
    title: string;
    innerHTML: string;
}

export const Document: FC<IDocumentProps> = ({ title, innerHTML }) => {
    return (
        <div className="Document">
            <PageHeader
                className="document-page-header"
                backIcon={false}
                title={<TitlePage className="font-size-26 text-wrap-auto" title={title} />}
            />

            <div
                // eslint-disable-next-line react/no-danger
                dangerouslySetInnerHTML={{ __html: innerHTML }}
            />
        </div>
    );
};
