import {MyProvider} from "./context";
import Users from "./components/Users";

const App = () => {
    return (
        <>
            <MyProvider>
                <Users/>
            </MyProvider>
        </>
    )
}

export default App