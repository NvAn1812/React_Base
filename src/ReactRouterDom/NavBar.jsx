import { NavLink } from "react-router-dom"


export default function NavBar(){
    return(
        <div>
          <NavLink to = "/home">Home</NavLink>
          <NavLink to = "/about">About</NavLink>
          <NavLink to = "/contact">Contact</NavLink>
          <NavLink to = "/jobs">Jobs</NavLink>
        </div>
    )
}