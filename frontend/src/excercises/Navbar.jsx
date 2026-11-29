import { memo } from "react"

const Navbar = ({getRef}) => {
    console.log('Welscome to useCallback child')
    // console.log('Navbar rendered', Date.now())

    return (
        <h1>Welcome to navbar child</h1>
    )
}

export default memo(Navbar)