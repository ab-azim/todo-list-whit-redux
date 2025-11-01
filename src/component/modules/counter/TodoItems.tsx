import { useState } from "react"
import { useAppDispatch } from "../../../hook/reduxHook"
import { deleteTask, updateTask } from "../../../redux/modules/todo/Todo.slice"

const TodoItems = ({ todo }: { todo: { id: number, task: string } }) => {

    const [isEdit, setIsEdit] = useState(false);

    const [text, setText] = useState(todo.task)

    const dispatch = useAppDispatch();


    const handleDelete = (id: number) => {

        dispatch(deleteTask(id))
    };

    const handleEdit = () => {

        setIsEdit(true)
    }

    const handleSummit = (e) => {
        e.preventDefault()
        dispatch(updateTask({
            id: todo.id,
            task: text
        }))
        setIsEdit(false)
    }

    return (
        <li className="bg-white flex p-2 mb-2 rounded-2xl ">
            <span>#{todo.id}</span>
            {isEdit
                ? <form onSubmit={handleSummit}> <input value={text} onChange={e => setText(e.target.value)} className="border-1 rounded-md" /> <button>Save</button> </form>
                : <span>{todo.task}</span>}
            <div className="ml-auto flex gap-2">
                <button onClick={handleEdit}>Edit</button>
                <button onClick={() => handleDelete(todo.id)} className="text-red-400">Dilate</button>
            </div>
        </li>
    )
}

export default TodoItems
