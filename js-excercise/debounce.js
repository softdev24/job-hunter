function debounce(fn, delay){
    let timer;

    return function(...args){
        clearTimeout(timer)

        timer = setTimeout(()=>{
            fn(...args)
        }, delay)
    }
}

const displayMessage = (msg) => {
    console.log(msg)
}

const displayMessageWithDebounce = debounce(displayMessage, 300)

displayMessageWithDebounce('Hi')
displayMessageWithDebounce('Hello there')
displayMessageWithDebounce('Hello there 101')