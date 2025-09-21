import React, { useContext } from 'react'
import { FaTrash, FaEdit } from 'react-icons/fa'
import TodoContext from './components/TodoContext'

const Listitems = ({todo}) => {

    let {dispatch} = useContext(TodoContext)

    let DeleteTodo = (id) =>{
        dispatch({
            type : 'DELETE_TODO',
            payload : id
        })
    }

    let EditTodo = (todo) =>{
        dispatch({
            type : 'EDIT_TODO',
            payload : todo
        })
    }




  return (
   <>
   <li className='border border-slate-200 w-[700px] h-[80px] rounded-md relative bg-slate-200 m-3 hover:scale-105 duration-200 py-3.5 pl-10'>
              <h1 className='m-2 font-bold text-xl hidden'>ID : {todo.id}</h1>
              <p className='m-2 font-bold text-xl'> {todo.text}</p>

              <button onClick={()=>EditTodo(todo)} className='bg-orange-500   text-white text-xl   absolute right-17 bottom-0 h-full p-6'><FaEdit /></button>

              <button onClick={()=>DeleteTodo(todo.id)} className='bg-red-500 rounded-r-md  text-white text-xl  absolute right-0 bottom-0 h-full p-6'><FaTrash /></button>

            </li>
   </>
  )
}

export default Listitems
