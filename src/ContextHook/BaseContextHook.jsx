import {createContext, useState} from "react";
import ComponentA from "./ComponentA";

export const NameContext = createContext()

export default function BaseContextHook() {
    const [name, setName] = useState("Me")

    return(
        <div className = "box">
            <h1>Base Context Hook</h1>
            <h2></h2>

            <NameContext.Provider value = {name}>
                <ComponentA />
            </NameContext.Provider>    
        </div>
    )
}    