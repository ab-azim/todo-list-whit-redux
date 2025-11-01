import TodoList from "./components/layout/todo/TodoList";
import { TodoContext } from "./store/todo/todocontext";
import type { TodoStateType } from "./store/todo/todointerface";

function App() {
    const Todos: TodoStateType = [{
        id: 1,
        title: "this is me",
        status: "Done"
    }]
    return (
        <TodoContext value={Todos}>
            <TodoList />
        </TodoContext>
    );
}

export default App;