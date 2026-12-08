const a = [10, 10, 5, 8, 1, 3]

let secondLowest = Infinity
let lowest = Infinity
for (let i = 0; i < a.length; i++) {
    if(a[i] < lowest){
        secondLowest = lowest
        lowest = a[i]
    } else if(a[i] < secondLowest &&  a[i] !== lowest){
        secondLowest = a[i]
    }
}

console.log(lowest, secondLowest)