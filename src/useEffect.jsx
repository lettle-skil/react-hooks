import {useEffect, useState} from "react";
import BlockComponent from './block.jsx'
export const UseEffectComponent = () => {
    const [count, setCount] = useState(0);
    const [animal, setAnimal] = useState("dog");
    const [isLoading, setIsLoading] = useState(false);
    // 所有的依赖项都会重新执行
    // useEffect(() => {
    //     console.log("run is useEffect")
    // });
    // 仅第一次执行
    // useEffect(() => {
    //     console.log("run is useEffect")
    // },[]);
    // 监听count
    // useEffect(() => {
    //     console.log(count)
    // },[count]);
    // 监听animal
    // useEffect(() => {
    //     console.log(animal)
    // },[animal]);
    return (
        <>
            {/*<h3>{count}</h3>*/}
            {/*<button onClick={() => setCount(count + 1)}>Add Count + 1</button>*/}
            {/*<button onClick={() => setCount(count - 1)}>Subtract Count - 1</button>*/}
            {/*<button onClick={() => setCount(0)}>Reset</button>*/}
            {/*<hr/>*/}
            {/*<h3>{animal}</h3>*/}
            {/*<button onClick={() => setAnimal("cat")}>Change animal to cat</button>*/}
            {
                isLoading?(
                    <BlockComponent />
                ):null
            }
            <button onClick={() => setIsLoading(!isLoading)}>Toggle loading</button>
        </>
    )
}