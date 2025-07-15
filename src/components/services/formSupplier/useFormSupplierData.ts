import { formSupplierApi } from "api/formSupplier/api"
import { registrationApi } from "api/registrartion/api"

export const useFormSupplierData = () => {
    // этот метод пока не доступен
    //   const { data: waresGroupsResponse, isFetching: loadingWaresGroup } =
    //     commonApi.endpoints.getWaresGroupsComm.useQuery();

    // используем этот метод для получения группы товаров
    const { data: waresGroupsResponse, isFetching: loadingWaresGroup } =
        registrationApi.endpoints.getWaresGroups.useQuery()

    const {
        data: citiesTransportSchemeResponse,
        isFetching: loadingCitiesTransportScheme,
    } = formSupplierApi.endpoints.getCitiesTransportScheme.useQuery()

    const {
        data: organizationTypesResponse,
        isFetching: loadingOrganizationTypes,
    } = formSupplierApi.endpoints.getOrganizationTypes.useQuery()

    const {
        data: organizationStatusTMResponse,
        isFetching: loadingOrganizationStatusTM,
    } = formSupplierApi.endpoints.getOrganizationStatusTrademark.useQuery()

    const {
        data: commercialOfferTypesResponse,
        isFetching: loadingCommercialOfferTypes,
    } = formSupplierApi.endpoints.getCommercialOfferTypes.useQuery()

    const { data: methodSendingResponse, isFetching: loadingMethodSending } =
        formSupplierApi.endpoints.getMethodOfSendingGoods.useQuery()

    const {
        data: transferOfOwnershipResponse,
        isFetching: loadingTransferOfOwnership,
    } = formSupplierApi.endpoints.getTransferOfOwnership.useQuery()

    const {
        data: conditionsSendingResponse,
        isFetching: loadingConditionsSending,
    } = formSupplierApi.endpoints.getConditionsOfSendingGoods.useQuery()

    const { data: freeDeliveryResponse, isFetching: loadingFreeDelivery } =
        formSupplierApi.endpoints.getFreeDeliveryTypes.useQuery()

    const { data: tempModesResponse, isFetching: loadingTempModes } =
        formSupplierApi.endpoints.getTempModes.useQuery()

    const { data: citiesResponse, isFetching: loadingCities } =
        formSupplierApi.endpoints.getCities.useQuery()

    const { data: taxSystemsResponse, isFetching: loadingTaxSystems } =
        formSupplierApi.endpoints.getTaxSystems.useQuery()

    const { data: filesResponse, isFetching: loadingFiles } =
        formSupplierApi.endpoints.getFiles.useQuery()

    const { data: contactListResponse, isFetching: loadingContactList } =
        formSupplierApi.endpoints.getContacts.useQuery()

    const {
        data: commercialRulesResponse,
        isFetching: loadingCommercialRules,
    } = formSupplierApi.endpoints.getCommercialTermsRules.useQuery()

    const { data: formatsResponse, isFetching: loadingFormats } =
        formSupplierApi.endpoints.getFormats.useQuery()

    const { data: standardFormsResponse, isFetching: loadingStandardForms } =
        formSupplierApi.endpoints.getStandardForms.useQuery()

    const { data: legitimacy, isFetching: loadingLegitimacy } =
        registrationApi.endpoints.getLegitimacy.useQuery()

    return {
        waresGroupsResponse,
        loadingWaresGroup,
        citiesTransportSchemeResponse,
        loadingCitiesTransportScheme,
        organizationTypesResponse,
        loadingOrganizationTypes,
        organizationStatusTMResponse,
        loadingOrganizationStatusTM,
        commercialOfferTypesResponse,
        loadingCommercialOfferTypes,
        methodSendingResponse,
        loadingMethodSending,
        transferOfOwnershipResponse,
        loadingTransferOfOwnership,
        conditionsSendingResponse,
        loadingConditionsSending,
        freeDeliveryResponse,
        loadingFreeDelivery,
        tempModesResponse,
        loadingTempModes,
        citiesResponse,
        loadingCities,
        taxSystemsResponse,
        loadingTaxSystems,
        filesResponse,
        loadingFiles,
        contactListResponse,
        loadingContactList,
        commercialRulesResponse,
        loadingCommercialRules,
        formatsResponse,
        loadingFormats,
        standardFormsResponse,
        loadingStandardForms,
        legitimacy,
        loadingLegitimacy,
    }
}
