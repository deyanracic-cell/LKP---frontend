/* eslint-disable */

import { Card } from "antd"
import { NavLink } from "react-router-dom"
import "./styles.css"

interface LegatimacyProps {
    setVisibleModal(e: boolean): any
}

export const BannerLegitimacy: React.FC<LegatimacyProps> = (props) => {
    const space = <span>&nbsp;</span>
    return (
        <Card size="small" type="inner" className="legitimacy">
            <div className="report-heading-name">
                <p>ЮРИДИЧЕСКАЯ ЛЕГИТИМНОСТЬ</p>
            </div>
            <table cellPadding={4}>
                <thead>
                    <tr>
                        <td>
                            Для доступа во все сервисы необходимо указать
                            соответствующие {space}
                            <NavLink
                                className="link"
                                to="#"
                                onClick={() => {
                                    return props.setVisibleModal(true)
                                }}
                            >
                                разрешения
                            </NavLink>
                        </td>
                    </tr>
                </thead>
            </table>
        </Card>
    )
}
