function starCase(n) {
    if (n <= 0) return -1;
    let result = [];
    for (let i = 1; i <= n; i++) {
        result.push(
            Array(n - i).fill(' ').join('')
            + Array(i).fill('#').join('')
        );
        console.log(" ".repeat(n - i) + "#".repeat(i));
    }

    return result;
}

module.exports = starCase;