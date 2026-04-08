import {useContext} from "react";
import {MyContext} from "../context";

const UserItem = ()=>{
    const context = useContext(MyContext)
    {
        context.map(item=>{
            console.log(item)
            return (
                <>
                    <h3>{item.name}</h3>
                </>
            )
        })
    }
}
export default UserItem