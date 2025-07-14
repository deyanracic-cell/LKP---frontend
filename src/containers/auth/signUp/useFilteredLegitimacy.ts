import { useMemo } from "react"
import { ILegitimacy } from "api/common/types"

const useFilteredLegitimacy = (data?: ILegitimacy[]) => {
    return useMemo(
        () =>
            data
                ?.filter((item) => item.priority !== 9)
                .sort((a, b) => a.priority - b.priority) || [],
        [data]
    )
}

export default useFilteredLegitimacy
