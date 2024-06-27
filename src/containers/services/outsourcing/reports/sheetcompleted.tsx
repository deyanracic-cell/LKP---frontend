import { OutsourcingSheetCompletedReportForm } from 'components/services/outsourcing/report/sheetcompleted'
import { useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'

const OutsourcingSheetCompletedReportContainer: React.FC = () => {
    const user = useSelector((state: IRootState) => state.user)
    return (
        <>
            {user.currentSupplier.value && (
                <OutsourcingSheetCompletedReportForm />
            )}
        </>
    )
}

export default OutsourcingSheetCompletedReportContainer
