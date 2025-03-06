import { renameButton } from "../renameButtom"

describe("renameButton", () => {
    it('возвращает "Далее" при key = "next"', () => {
        const result = renameButton("next", "Default")
        expect(result).toBe("Далее")
    })

    it('возвращает "Назад" при key = "pre"', () => {
        const result = renameButton("pre", "Default")
        expect(result).toBe("Назад")
    })

    it('возвращает "Зарегистрировать" при key = "submit"', () => {
        const result = renameButton("submit", "Default")
        expect(result).toBe("Зарегистрировать")
    })

    it("возвращает переданное имя при неподдерживаемом ключе", () => {
        const result = renameButton("unknown", "Default")
        expect(result).toBe("Default")
    })

    it("возвращает переданное имя при ключе = null", () => {
        const result = renameButton(null, "Default")
        expect(result).toBe("Default")
    })

    it("работает при числовом ключе", () => {
        const result = renameButton(42, "Default")
        expect(result).toBe("Default")
    })
})
