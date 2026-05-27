import { useState } from "react"

export default function StateComponent() {
    // StateHook
    // const [state, setState] = useState(initialState);

    const [count, setCount] = useState(100)
    const [text, setText] = useState("demo")
    const [studentProfile, setStudentProfile] = useState({
        studentId: "SE000000",
        studentName: "Nguyen Van A",
        email: "a@gmail.com"
    })

    function handleClick() {
        // setCount(count + 1)
        setCount(prev => prev + 1)
        setCount(prev => prev + 1)
        setCount(prev => prev + 1)
    }

    return (
        <>
            <h1>Student Profile</h1>
            <p>
                StudentID:
                <input value={studentProfile.studentId} onChange={(e) => setStudentProfile({
                    ...studentProfile,
                    studentId: e.target.value
                })} />
            </p>
            <p>
                FullName:
                <input value={studentProfile.studentName} onChange={(e) => setStudentProfile({
                    ...studentProfile,
                    studentName: e.target.value
                })} />
            </p>
            <p>
                Email:
                <input value={studentProfile.email} onChange={(e) => setStudentProfile({
                    ...studentProfile,
                    email: e.target.value
                })} />
            </p>
            <label>{studentProfile.studentId} - {studentProfile.studentName} - {studentProfile.email}</label>


            <h1>Update State using input</h1>
            <input value={text} onChange={(e) => setText(e.target.value)} />
            <p>
                Value of Text : {text}
            </p>

            <h1>Counting : {count}</h1>
            <button onClick={handleClick}>increase</button>
        </>
    )
}