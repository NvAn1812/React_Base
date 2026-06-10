import { useNavigate } from "react-router-dom"
export default function Homepage() {
    const navigate = useNavigate()
    return(
        <>
            <h1>Homepage</h1>
            <h5>Day la trang home</h5>
            <p>
                <button onClick = {() => navigate('/register')}>Register</button>
            </p>
        </>
    )
}

export function AboutPage(){
    return(
        <>
            <h1>About Page</h1>
            <h5>Day la About</h5>
        </>
    )
}

export function ContactPage(){
    return(
        <>
            <h1>Contact Page</h1>
            <h5>Day la trang Contact</h5>
        </>
    )
}

export function RegistrationPage() {
    return(
        <>
            <h1>Registration Page</h1>
            <h5>Day la trang dang ky</h5>
        </>
    )
}