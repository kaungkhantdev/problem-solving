const miniMaxSum = require("./mini-max-sum");

describe("miniMaxSum", () => {
    test("empty case", () => {
        expect(miniMaxSum([])).toBe(-1);
    })

    test("single case", () => {
        let arr = [1,3,5,7,9]
        expect(miniMaxSum(arr)).toEqual([16, 24]);
    })

    test("multiple cases", () => {
        let arr = [1, 2, 3, 4, 5]
        expect(miniMaxSum(arr)).toEqual([10, 14])
    })

    test("multiple cases", () => {
        let arr = [7, 69, 2, 221, 8974]
        expect(miniMaxSum(arr)).toEqual([299, 9271])
    })
})