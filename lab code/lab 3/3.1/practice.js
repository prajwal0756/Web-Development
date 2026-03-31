const data = [12, 2, 3, 4, 7, 56]

const sumFunc = array => array.reduce((prev, current) => prev + current, 0)

console.log(sumFunc(data))