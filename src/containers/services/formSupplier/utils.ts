import { UploadFileStatus } from "antd/lib/upload/interface"
import {
    IFileList,
    IFormDataSupplier,
    INormalizedFormData,
} from "api/formSupplier/types"
import { IWaresGroupsComm } from "api/common/types"
import { NO_NUMBER } from "const/constants"
import {
    STATUSES_THAT_CAN_BE_EDITED,
    STATUSES_THAT_CANNOT_BE_EDITED,
} from "components/services/formSupplier/modal/FormSupplierModal"

// нормализация полей, если анкета была ранее отправлена/сохранена
export const normalizeFormValues = (
    formData: IFormDataSupplier,
    waresGroups: IWaresGroupsComm[]
): INormalizedFormData => {
    const selectedGroupForm = formData?.firstStep?.waresGroups.find(
        (group) => group.priority
    )
    const matchingGroup = waresGroups.find(
        (group) => group.groupId === selectedGroupForm?.segmentType
    )

    const normalizedFirstStep = formData?.firstStep
        ? {
              ...formData.firstStep,
              edi: formData.firstStep.edi ? 1 : 0,
              edo: formData.firstStep.edo ? 1 : 0,
              alcoIs: formData.firstStep.alcoIs ? 1 : 0,
              documentManagerNoNumber:
                  formData.firstStep.documentManagerNumber === NO_NUMBER
                      ? 1
                      : 0,
              documentViceManagerNoNumber:
                  formData.firstStep.documentViceManagerNumber === NO_NUMBER
                      ? 1
                      : 0,
              barcodePossibility: formData.firstStep.barcodePossibility ? 1 : 0,
              nds: formData.firstStep.nds ? 1 : 0,
              personalAgree: formData.firstStep.personalAgree ? 1 : 0,
              stm: formData.firstStep.stm ? 1 : 0,
              diadocCounteragents:
                  formData.firstStep.diadocCounteragents?.boxId ?? null,
              documentViceManagerNumber:
                  formData.firstStep.documentViceManagerNumber,
              documentManagerNumber: formData.firstStep.documentManagerNumber,
              dateBeginDover: formData.firstStep.dateBeginDover,
              dateBegin: formData.firstStep.dateBegin,
          }
        : undefined

    const normalizedSecondStep = formData?.secondStep
        ? {
              ...formData.secondStep,
              signingStandardForm: formData.secondStep.signingStandardForm
                  ? 1
                  : 0,
          }
        : null

    const normalizedThirdStep =
        !formData?.secondStep || (formData?.secondStep && !formData?.thirdStep)
            ? {
                  ...formData?.thirdStep,
                  deferment_of_payment: matchingGroup?.paymentDeferment ?? 0,
              }
            : null

    return {
        ...formData,
        firstStep: normalizedFirstStep,
        ...(normalizedSecondStep && { secondStep: normalizedSecondStep }),
        ...(normalizedThirdStep && { thirdStep: normalizedThirdStep }),
    } as INormalizedFormData
}

export const returnFileObj = (data: IFileList) => {
    return {
        uid: data.id,
        response: { modelId: data.id },
        name: data.fileUserName,
        status: "done" as UploadFileStatus,
        url: data.pathAbs,
    }
}

export const checkStatusForShowStatusModal = (
    statusCode: string,
    canEdit: boolean
): boolean => {
    const isEditableStatus = STATUSES_THAT_CAN_BE_EDITED.includes(statusCode)
    const isNonEditableStatus =
        STATUSES_THAT_CANNOT_BE_EDITED.includes(statusCode)

    if (canEdit) {
        return !(!statusCode || statusCode === "1" || isEditableStatus)
    }

    return isEditableStatus || isNonEditableStatus
}

export const checkStatusForDisabledInfoAboutSupplier = (
    statusCode: string,
    canEdit: boolean
) => {
    return !!(statusCode && statusCode !== "1" && canEdit)
}
