import {useRef} from "react";

export const UseRefComponent = ()=>{
    const textInput = useRef(null)
    const triggerHandler = ()=>{
        console.log(textInput.current.value)
    }
    return (
        <>
           <h1>form:</h1>
            {/*<input type="text" ref={textInput}/>*/}
            <InputComponent ref={textInput}/>
            <button onClick={triggerHandler}>
                Trigger handler
            </button>
        </>
    )
}

const InputComponent = ({ref})=>{
    return (
        <input type="text" ref={ref}/>
    )
}