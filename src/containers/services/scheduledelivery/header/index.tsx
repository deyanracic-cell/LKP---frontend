import PageHeaderScheduleDeliveryForm from 'components/services/scheduledelivery/header'
import {
    PageHeaderScheduleDeliveryContainerPropsType,
} from 'types'
import { useDispatch } from 'react-redux'

function PageHeaderScheduleDeliveryContainer(
    props: PageHeaderScheduleDeliveryContainerPropsType
) {
    const dispatch = useDispatch()

    const onChangeUpload = (info: any) => {
        info.fileList.length = 0
    }

    return (
        <PageHeaderScheduleDeliveryForm
            setParametersVisible={props.setParametersVisible}
            refreshTableContent={props.refreshTableContent}
            onChangeUpload={onChangeUpload}
            user={props.user}
        />
    )
}

export default PageHeaderScheduleDeliveryContainer
