import { IWaresGroupsComm } from "api/common/types"
import { useCallback, useEffect, useState } from "react"
import { ISignUpFormService, IValueLabel } from "types"

export const useSignUpFormFilters = (
    servicesData: IValueLabel[] | undefined,
    waresGroupData: IWaresGroupsComm[] | undefined,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    formMapRef: React.MutableRefObject<React.MutableRefObject<any>[]>
) => {
    const [filteredServices, setFilteredServices] = useState<
        ISignUpFormService[]
    >([])
    const [filteredWaresGroups, setFilteredWaresGroups] = useState<
        IWaresGroupsComm[]
    >([])
    const [selectedType, setSelectedType] = useState<string | undefined>(
        undefined
    )

    const handleTypeChange = useCallback((value: string) => {
        setSelectedType(value)
    }, [])

    const filterServices = (
        selectedTypeValue: string,
        services: IValueLabel[] | undefined
    ): IValueLabel[] => {
        let filtered: IValueLabel[] | undefined
        switch (selectedTypeValue) {
            case "outsourcing":
                filtered =
                    services?.filter((s) => {
                        return s.value === "outsourcing"
                    }) || []
                break
            case "tc":
                filtered = []
                break
            case "customer":
                filtered = []
                break
            case "supplier":
                filtered =
                    services?.filter((s) => {
                        return s.value !== "outsourcing"
                    }) || []
                break
            default:
                filtered = services || []
        }
        return filtered
    }

    const filterWaresGroups = (
        selectedTypeValue: string,
        waresGroup: IWaresGroupsComm[] | undefined
    ): IWaresGroupsComm[] => {
        let filtered: IWaresGroupsComm[] | undefined
        switch (selectedTypeValue) {
            case "supplier":
                filtered = waresGroup || []
                break
            default:
                filtered = []
        }
        return filtered
    }

    useEffect(() => {
        if (selectedType) {
            const newFilteredServices = filterServices(
                selectedType,
                servicesData
            )
            setFilteredServices(newFilteredServices)

            const newFilteredWaresGroups = filterWaresGroups(
                selectedType,
                waresGroupData
            )
            setFilteredWaresGroups(newFilteredWaresGroups)
            formMapRef.current[2]?.current.setFieldsValue({
                waresGroup: [],
                services: [],
            }) // сбрасываем в форме сервисы и группы после смены типа компании
        }
    }, [selectedType])
    return {
        filteredServices,
        filteredWaresGroups,
        handleTypeChange,
    }
}
