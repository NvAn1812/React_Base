import { useState } from "react"
import { useEffect } from "react"
export default function OnlineStatus() {

    const [isOnline, setIsOnline] = useState(navigator.onLine)

    function updateOnlineStatus() {
        console.log("AddEventListener here...")
        setIsOnline(navigator.onLine)
    }

    //2. useEffect(callback, [])
    useEffect(() => {
        window.addEventListener("online", updateOnlineStatus)
        window.addEventListener("offline", updateOnlineStatus)

        //Hàm clean up of useEffect
        return() => {
            //Xử lý logic dọn dẹp các tài nguyên đc tạo trong effect
            window.removeEventListener("online", updateOnlineStatus)
            window.removeEventListener("offline", updateOnlineStatus)

        }
    }, [])

    return(
        <>
            <h1>useEffect-Online Status</h1>
            Status:
            <h3>{isOnline ? 'Online' : 'Offline'}</h3>
        </>
    )
}