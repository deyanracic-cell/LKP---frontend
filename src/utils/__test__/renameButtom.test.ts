import { renameButton } from "../renameButtom"

describe("renameButton", () => {
    const testCases = [
        {
            in: {
                key: "next",
                name: "Default",
            },
            expected: "Далее",
        },
        {
            in: {
                key: "pre",
                name: "Default",
            },
            expected: "Назад",
        },
        {
            in: {
                key: "submit",
                name: "Default",
            },
            expected: "Зарегистрировать",
        },
        {
            in: {
                key: "unknown",
                name: "Default",
            },
            expected: "Default",
        },
        {
            in: {
                key: null,
                name: "Default",
            },
            expected: "Default",
        },
        {
            in: {
                key: 42,
                name: "Default",
            },
            expected: "Default",
        },
    ]

    testCases.forEach((test) => {
        it(`in : (key: ${test.in.key}, name: ${test.in.name}), expected: ${test.expected}`, () => {
            return expect(renameButton(test.in.key, test.in.name)).toBe(
                test.expected
            )
        })
    })
})
