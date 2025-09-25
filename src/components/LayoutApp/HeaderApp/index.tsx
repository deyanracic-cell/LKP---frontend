import { ChangeEvent, FC, memo } from 'react';

import { Input, Layout } from 'antd';
import { ReactComponent as SearchIcon } from 'icons/search.svg';

import './styles.css';

const { Header } = Layout;

interface IHeaderAppProps {
    searchText: string;
    handleSearch: (event: ChangeEvent<HTMLInputElement>) => void;
}

export const HeaderApp: FC<IHeaderAppProps> = memo(({ searchText, handleSearch }) => {
    return (
        <Header className="HeaderApp">
            <div className="HeaderApp__content">
                <Input
                    value={searchText}
                    className="HeaderApp__input"
                    size="large"
                    placeholder="Поиск"
                    prefix={<SearchIcon className="HeaderApp__search-icon" />}
                    onChange={(e) => handleSearch(e)}
                    allowClear
                />
                <div className="HeaderApp__containerLogo">
                    <div className="HeaderApp__logoIcon HeaderApp__logoIcon_zero" />
                    <div className="HeaderApp__logoIcon HeaderApp__logoIcon_one" />
                    <div className="HeaderApp__logoIcon HeaderApp__logoIcon_two" />
                    <div className="HeaderApp__logoIcon HeaderApp__logoIcon_three" />
                    <div className="HeaderApp__logoIcon HeaderApp__logoIcon_four" />
                    <div className="HeaderApp__logoIcon HeaderApp__logoIcon_five" />
                </div>
            </div>
        </Header>
    );
});
