import { createContext, useReducer } from "react";
import TodoReducer from "./TodoReducer";

let TodoContext = createContext();

 export let TodoProvider = ({children}) =>{
    let initialState = {
        todos : [
            { id : 1 , text : 'Wake up'},
            { id : 2 , text : 'ready'},
            { id : 3 , text : 'Office'},
            { id : 4 , text : 'Code'},
            { id : 5 , text : 'Dinner'},
            { id : 6 , text : 'Repeat'},
        ],
        edit : {todo : {} , isEdit : false}
    }

    let [state , dispatch]= useReducer( TodoReducer , initialState)




    return (
        <TodoContext.Provider value={{...state , dispatch}}>
            {children}
        </TodoContext.Provider>
    )
}

export default TodoContext;