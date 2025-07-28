import { IFileData } from "api/formSupplier/types"

const requiredFileCodesByCompanyType: Record<string, string[]> = {
    "Юридическое лицо": [
        "0",
        "4",
        "5",
        "6",
        "7",
        "8",
        "9",
        "10",
        "11",
        "12",
        "13",
        "14",
    ],
    "Индивидуальный предприниматель": [
        "0",
        "1",
        "2",
        "3",
        "4",
        "5",
        "6",
        "7",
        "8",
        "9",
        "10",
    ],
    "Крестьянско-фермерское хозяйство": [
        "0",
        "1",
        "2",
        "3",
        "4",
        "5",
        "6",
        "7",
        "8",
        "9",
        "10",
    ],
    "Частное лицо": ["0", "2", "3", "4", "5", "7", "10", "15"],
}

export const useFilterRequiredFiles = (
    fileList: IFileData[],
    companyType: string
): IFileData[] => {
    if (!companyType) return fileList

    const requiredFileCodes = requiredFileCodesByCompanyType[companyType] || []
    return fileList.filter((file) => requiredFileCodes.includes(file.code))
}
