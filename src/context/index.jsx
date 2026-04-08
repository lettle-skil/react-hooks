import {createContext, useState} from "react";

const MyContext = createContext()

const MyProvider = (props) => {
    const [active, setActive] = useState(false)
    const [users, setUsers] = useState([
        {id: "1", name: "Tom", age: 18},
        {id: "2", name: "Jerry", age: 16},
        {id: "3", name: "Mike", age: 19}
    ])
    const AddUser = (name, age) => {
        setUsers([...users, {id: Math.random(), name, age}])
    }
    return (
        <MyContext.Provider value={{
            users,
            AddUser,
            setUsers,
            active,
            setActive: () => setActive(!active)
        }}>
            {props.children}
        </MyContext.Provider>
    )
}
export {MyContext, MyProvider}