import { FC } from 'react';
import { NavLink } from 'react-router-dom';

import { Card } from 'antd';

import './styles.css';

interface IBannerLegitimacyProps {
    onOpenModalLegitimacy: (e: boolean) => void;
}

const BannerLegitimacy: FC<IBannerLegitimacyProps> = ({ onOpenModalLegitimacy }) => {
    return (
        <Card size="small" type="inner" className="legitimacy">
            <div className="report-heading-name">
                <p>ЮРИДИЧЕСКАЯ ЛЕГИТИМНОСТЬ</p>
            </div>
            <table cellPadding={4}>
                <thead>
                    <tr>
                        <td>
                            Для доступа во все сервисы необходимо указать соответствующие &nbsp;
                            <NavLink
                                className="link"
                                to="#"
                                onClick={() => onOpenModalLegitimacy(true)}
                            >
                                разрешения
                            </NavLink>
                        </td>
                    </tr>
                </thead>
            </table>
        </Card>
    );
};

export default BannerLegitimacy;
