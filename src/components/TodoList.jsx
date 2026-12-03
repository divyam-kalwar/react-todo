import React from 'react'
import TodoCardFooter from './TodoCardFooter';

const TodoList = () => {
    const todos = [
        { id: 1, title: 'Learn React', completed: false },
        { id: 2, title: 'Build TodoMVC', completed: true },
        { id: 3, title: 'Practice Tailwind CSS', completed: false },
    ]
    return (
        <div className='mx-auto w-full min-w-[400px] bg-white shadow-md'>

            {todos.map((todo) => (
                <div
                    key={todo.id}
                    className='flex items-center gap-4 border-b border-gray-200 px-5 py-4'>
                    <input 
                        type='checkbox'
                        checked={todo.completed}
                        onChange={() => toggleTodo(todo.id)}
                    />

                    <span className={`flex-1 text-2xl font-light ${todo.completed ? 
                        'text-gray-300 line-through' 
                        : 'text-[#4d4d4d]'
                    }`}>
                        {todo.title}
                    </span>

                    <button className='text-2xl text-red-400'>
                        x
                    </button>
                </div>
            ))}

            <TodoCardFooter />
        </div>
    )
}

export default TodoList
