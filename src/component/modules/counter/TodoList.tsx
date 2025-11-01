import type { ReactNode } from "react"




const TodoList = ({ children }: { children: ReactNode }) => {
    return (
        <ul>
            {children}
        </ul>
    )
}

export default TodoList
