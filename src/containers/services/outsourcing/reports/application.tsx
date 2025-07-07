import React from "react"
import OutsourcingApplicationForm from "components/services/outsourcing/reports/application"
import { useSelector } from "react-redux"
import { IRootState } from "redux/reducers/state"

const OutsourcingApplicationsContainer = () => {
    const user = useSelector((state: IRootState) => state.user)

    return (
        <>
            {user.currentSupplier.value ? <OutsourcingApplicationForm /> : null}
        </>
    )
}

export default OutsourcingApplicationsContainer
