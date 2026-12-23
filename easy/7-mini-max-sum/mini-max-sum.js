function miniMaxSum(arr) {
    if (arr.length === 0) return -1;
    let n = arr.length  - 1 ;
    let arrList = [];
    let count = 0;
    let result = [];

    for (let i = 0; i <= n; i++) {
        let temp = arr.toSpliced(count, 1)
        arrList.push(temp);
        count ++;
    }
    arrList.forEach(item => result.push(item.reduce((a, b) => a + b)));

    let min = Math.min(...result);
    let max = Math.max(...result);
    console.log(min, max);
    return [min, max];
}

module.exports = miniMaxSum;
