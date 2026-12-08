const arr = [1, [2, 3], [4, [5, 6]]];
// Output: [1, 2, 3, 4, 5, 6]

const stack = [...arr]
const result = []

while (stack.length > 0) {
    const a = stack.shift()

    if(Array.isArray(a)){
        stack.unshift(...a)
    } else {
        result.push(a)
    }
}
console.log('stack', stack)
console.log(result)