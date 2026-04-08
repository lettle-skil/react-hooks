import {createContext, useState} from "react";

const MyContext = createContext()

const MyProvider = (props) => {
    const [users, setUsers] = useState([
        {id: "1", name: "Tom", age: 18},
        {id: "2", name: "Jerry", age: 16},
        {id: "3", name: "Mike", age: 19}
    ])
    return (
        <MyContext.Provider value={users}>
            {props.children}
        </MyContext.Provider>
    )
}
export {MyContext, MyProvider}