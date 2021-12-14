import PageHeaderScheduleDeliveryForm from 'components/services/scheduledelivery/header'
import {
    PageHeaderScheduleDeliveryContainerPropsType
} from 'types'

function PageHeaderScheduleDeliveryContainer(
    props: PageHeaderScheduleDeliveryContainerPropsType
) {
    return (
        <PageHeaderScheduleDeliveryForm
            setParametersVisible={props.setParametersVisible}
            refreshTbls={props.refreshTbls}
            user={props.user}
        />
    )
}

export default PageHeaderScheduleDeliveryContainer
