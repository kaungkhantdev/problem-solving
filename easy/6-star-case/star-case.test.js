const starCase = require('./star-case');

describe("Star Case", () => {
    test('Zero case', () => {
        expect(starCase(0)).toBe(-1);
    })

    test('Single case', () => {
        expect(starCase(4)).toEqual([ '   #', '  ##', ' ###', '####' ]);
    })

    test('Multiple cases', () => {
        expect(starCase(5)).toEqual([ '    #', '   ##', '  ###', ' ####', '#####']);
    })
})