const birthdayCateCandle = require('./birthday-cate-candle.js');

describe('Birthday Cake Candle', () => {
    test('empty case', () => {
        expect(birthdayCateCandle([])).toBe(-1);
    })

    test('single case', () => {
        expect(birthdayCateCandle([4, 4, 1, 3])).toBe(2);
        expect(birthdayCateCandle([3, 2, 1, 3])).toBe(2);
    })
})