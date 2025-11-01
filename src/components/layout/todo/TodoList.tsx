
import { useState } from "react";
import AddTask from "./AddTask";
import TodoItem from "./TodoItem";
import type { TodoStateType } from "../../../store/todo/todointerface";


function TodoList() {

    const [todos, setToDos] = useState<TodoStateType>([])




    const handleAddTodo = (text: string) => {
        setToDos([
            ...todos, {
                id: todos.length + 1,
                title: text,
                status: "Doing"
            }
        ])

    }
    const handleUpdateTodo = (id: number, title: string) => {

        const updateTodo = todos.map(todo => {
            if (todo.id == id) {
                return {
                    ...todo,
                    title: title
                }
            } return todo
        })

        setToDos(updateTodo);

    }
    const handleDeleteTodo = (id: number) => {
        const updateTodo = todos.filter(todo => todo.id != id)

        setToDos(updateTodo)

    }
    const handleStatusChangeTodo = (id: number) => {
        const updateTodo = todos.map(todo => {
            if (todo.id == id) {
                return {
                    ...todo,
                    status: todo.status === "Done" ? "Doing" : "Done"
                }
            } else {
                return todo
            }
        })

        setToDos(updateTodo)



    }
    return (
        <div className="container max-w-2xl mx-auto p-2 my-5 ">
            <h1 className="py-5 text-3xl text-center font-bold">To do list</h1>

            <AddTask onAddTask={handleAddTodo} />

            <div className="rounded border border-gray-300 shadow-sm">



                <table className="min-w-full divide-y-2 divide-gray-200 table-fixed">
                    <thead className="ltr:text-left rtl:text-right">
                        <tr className="*:font-medium *:text-gray-900">
                            <th className="px-3 py-2">#</th>
                            <th className="px-3 py-2">Task</th>
                            <th className="px-3 py-2">Status</th>
                            <th className="px-3 py-2 ">Action</th>

                        </tr>
                    </thead>

                    <tbody className="divide-y divide-gray-200">
                        {todos.map(todo => <TodoItem todo={todo}
                            onUpdateTodo={handleUpdateTodo}
                            onDeleteTodo={handleDeleteTodo}
                            onStatusChangeTodo={handleStatusChangeTodo}
                            key={todo.id} />)}


                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default TodoList;