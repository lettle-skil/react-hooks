import {useRef} from "react";

export const UseRefComponent = ()=>{
    const inputRef = useRef(null)
    const triggerHandler = ()=>{
        console.log(inputRef.current.value)
    }
    return(
        <>
            <h3>Form:</h3>
            <input type="text" ref={inputRef}/>
            <button onClick={triggerHandler}>
                Trigger Handler
            </button>
        </>
    )
}