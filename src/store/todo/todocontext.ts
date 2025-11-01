import { createContext } from "react";
import type { TodoStateType } from "./todointerface";

export const TodoContext = createContext<TodoStateType>([])