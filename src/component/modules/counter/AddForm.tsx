import { useState } from "react"
import { useAppDispatch } from "../../../hook/reduxHook"
import { addTask } from "../../../redux/modules/todo/Todo.slice"

const AddForm = () => {

    const [text, setText] = useState("")

    const dispatch = useAppDispatch()

    const submitHandler = (e) => {

        e.preventDefault()
        // console.log(text);

        dispatch(addTask(text))
        setText("")
    }

    return (
        <div>
            <form onSubmit={submitHandler} className="flex gap-2">
                <input value={text} onChange={(e) => setText(e.target.value)} type="text" className="bg-white border border-pink-300 rounded-2xl py-1" />
                <button className="">Add</button>
            </form>
        </div>
    )
}

export default AddForm
