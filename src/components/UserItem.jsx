import {useContext} from "react";
import {MyContext} from "../context";

const UserItem = () => {
    const context = useContext(MyContext)
    return (
        <>
            {
                context.active ?
                    context.users.map(item => {
                        return (
                            <div key={item.id}>
                                Name : {item.name}
                            </div>
                        )
                    })
                    : null
            }
            <button onClick={context.setActive}>
                Trigger It!
            </button>
            {/*<button onClick={()=>context.AddUser('lisen',20)}>Add User</button>*/}
            <button onClick={()=>{
                context.setUsers([...context.users,{id:Math.random(),name:'json',age:20}])
            }}>Add User</button>
        </>
    )
}
export default UserItem