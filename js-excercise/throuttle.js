function throuttle(fn , delay){
    let last;

    return function(...args){
        const now = Date.now()

        if((last - now) < delay){
            return
        }

        last = now

        return fn(...args)
    }
}

const displayMessage = function(msg){
    console.log(msg)
}

// displayMessage('Hi')
// displayMessage('Hello there')
// displayMessage('Hello there 101')

const displayMessageWithThrouttle = throuttle(displayMessage, 300)

displayMessageWithThrouttle('Hi')
displayMessageWithThrouttle('Hello there')
displayMessageWithThrouttle('Hello there 101')