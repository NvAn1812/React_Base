import { useEffect } from "react"
import { useState } from "react"
export default function BaseEffectHook() {
    const [count, setCount] = useState(1)
    const [age, setAge] = useState(20)

    //Effect hook
    // -useEffect sẽ đc gọi sau khi component render


    //1. useEffect(callback)
    //2.useEffect(callback, [])
    //3.useEffect(callback,[dependencies])
    

    //1. useEffect(callback)
    // -mỗi lần component re-render là useEffect sẽ đc gọi
    useEffect(() => {
        console.log("1.useEffect run here!")
    })

    //2.useEffect(callback, [])
    // -useEffect sẽ đc gọi đúng 1 lần DUY NHẤT khi component render lần đầu tiên
    useEffect(() => {
        console.log("2.useEffect có dependency là []")
    }, [])


    //3.useEffect(callback,[dependencies])
    //-useEffect sẽ đc gọi mỗi khi giá trị của depency đc cập nhật / thay đổi 
    useEffect(() => {
        console.log("3.useEffect có dependency là [count]")
    }, [count])

    useEffect(() => {
        console.log("4.useEffect có dependency là [age]")
    }, [age])

    return(
        <>
            {console.log("Render here!")}
            <h1>Base Effect Hook</h1>
            Counting:
            <button onClick={() => setCount(count + 1)}>Count {count}</button>
            <button onClick={() => setAge(age - 1)}>Age {age}</button>
        </>
    )
}