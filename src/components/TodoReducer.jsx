import React from 'react'

const TodoReducer = ( state , action) => {
  if(action.type === "DELETE_TODO"){
    return {
        ...state,
        todos : state.todos.filter((todo)=>{
            if(todo.id !== action.payload){
                return todo
            }
        })
    }
  }else if(action.type === "EDIT_TODO"){
    return {
        ...state , 
        edit : {todo : action.payload , isEdit : true} 
    }
  }else if(action.type === "ADD_TODO"){
    return {
        ...state ,
        todos : [action.payload , ...state.todos]
    }
  }else if(action.type === 'UPDATE_TODO'){
    return {
        ...state , 
        todos : state.todos.map((todo)=>{
            if(todo.id === action.payload.id){
                return action.payload
            }else{
               return todo
            }
        }),
        edit : { todo : {} , isEdit : false }
    }
  }

   return state; 
}

export default TodoReducer
