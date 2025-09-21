import React, { useContext } from 'react'
import Listitems from './Listitems'
import TodoContext from './components/TodoContext'

const Listgroup = () => {

    let {todos} = useContext(TodoContext)
    return (
        <>
            <ul className=' w-full h-[405px] flex  items-center flex-col overflow-scroll  '>
                {
                    todos.map((todo)=>{
                        return <Listitems key={todo.id} todo = {todo} />
                    })
                }


            </ul>
        </>
    )
}

export default Listgroup
