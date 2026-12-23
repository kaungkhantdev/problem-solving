function birthdayCakeCandle (candles) {
    if (candles.length === 0) return -1;
    let highestNumber = Math.max(...candles);
    let count = 0;

    for (let i = 0; i < candles.length; i++) {
        if (candles[i] === highestNumber) count++;
    }

    return count;
}

module.exports = birthdayCakeCandle;


