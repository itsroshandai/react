import { NavLink } from "react-router-dom"

function Navbar(){
    return(
        <header>
            <NavLink to='/'>Home</NavLink>
            <NavLink to='/about'>About</NavLink>
            <NavLink to='/contact'>Contact</NavLink>
            <NavLink to='/product'>Product</NavLink>
        </header>

    )
}
export default Navbar