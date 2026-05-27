import ComponentC from "./ComponentC"

export default function ComponentB() {
    return(
        <div className = "box">
            <h1>Component B
                <ComponentC />
            </h1>
        </div>
    )
}