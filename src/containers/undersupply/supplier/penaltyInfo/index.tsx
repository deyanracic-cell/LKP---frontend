import PenaltyInfoForm from "components/undersupply/supplier/penaltyInfo";
import React, {useState, useEffect} from 'react';
import {PenaltyInfoContainerPropsType} from "types";
import api from "modules/api";
import {UNDERSUPPLY_PENALTY_INFORMATION_SUPPLIER} from "../../../../modules/endpoints";



function PenaltyInfoContainer(props: PenaltyInfoContainerPropsType) {

    const [penaltyInfo, setPenaltyInfo] = useState(penaltyInfoDefault)

    useEffect(() => {
        if (props.currentSupplier.id !== '') {
            setPenaltyInformation(props.currentSupplier.id);
        }
    }, [props.currentSupplier.id]);

    function penaltyInfoDefault() {
        return {
            reportingDate: '--',
            undersupplyAmount: '--',
            fineAmount: '--',
            pureServiceLevel: '--'
        }
    }

    async function getPenaltyInformation(supplierCode: string) {
        let info = penaltyInfoDefault();
        await api.fetch(UNDERSUPPLY_PENALTY_INFORMATION_SUPPLIER, [supplierCode])
            .then((resp) => {
                info.reportingDate = resp.data.reportingDate
                info.undersupplyAmount = resp.data.undersupplyAmount
                info.fineAmount = resp.data.fineAmount
                info.pureServiceLevel = resp.data.pureServiceLevel
            })
            .catch(() => {
            });
        return info
    }

    function setPenaltyInformation(supplierCode: string) {
        getPenaltyInformation(supplierCode)
            .then((info) => setPenaltyInfo(info))
    }

    return <PenaltyInfoForm
        penaltyInfo={penaltyInfo}
    />
}

export default PenaltyInfoContainer