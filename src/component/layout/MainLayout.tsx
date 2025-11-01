import { useAppSelector } from "../../hook/reduxHook"
import AddForm from "../modules/counter/AddForm"
import TodoItems from "../modules/counter/TodoItems"
import TodoList from "../modules/counter/TodoList"

const MainLayout = () => {

    const todos = useAppSelector(store => store.todo)
    // console.log(todos);

    return (
        <div className="grid grid-cols-3 max-w-screen-md mx-auto bg-gray-300 p-4 mt-10 rounded-2xl">

            <div className="col-span-1">

                <AddForm />

            </div>

            <div className="col-span-2">

                <TodoList>
                    {todos.map(todo => <TodoItems todo={todo} key={todo.id} />)}

                </TodoList>

            </div>

        </div>
    )
}

export default MainLayout
