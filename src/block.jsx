import {useEffect} from "react";

const Block = () => {
    useEffect(() => {
        console.log("run is block")
        // 模拟异步操作
        return () => {
            console.log("block is remove")
        }
    })
    return (
        <div style={{
            backgroundColor: "red",
            // width: "100px",
            objectFit:"cover",
            height: "30px",
            borderRadius: "10px",
            textAlign:"center"
        }}>
            this is a block
        </div>
    )
}

export default Block