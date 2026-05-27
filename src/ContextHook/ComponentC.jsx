import {useContext} from 'react'
import {NameContext} from './BaseContextHook'

export default function ComponentC() {
    const name = useContext(NameContext)

    return(
        <div className = "box">
            <h1>Component C</h1>
            <h2>Name: {name}</h2>
        </div>
    )
}    