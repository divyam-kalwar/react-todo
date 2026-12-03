import React from 'react'
import TodoCardFooter from './TodoCardFooter';

const TodoList = ({ todos, onToggleTodo, onDeleteTodo, filter, onFilterChange, itemsLeft, onClearCompleted, hasCompletedTodos }) => {
    
    return (
        <div className='mx-auto w-full min-w-[400px] bg-white shadow-md'>

            {todos.map((todo) => (
                <div
                    key={todo.id}
                    className='group flex items-center gap-4 border-b border-gray-200 px-5 py-4'>
                    <input 
                        type='checkbox'
                        checked={todo.completed}
                        className='todo-checkbox'
                        onChange={() => onToggleTodo(todo.id)}
                    />

                    <span className={`flex-1 text-2xl font-light ${todo.completed ? 
                        'text-gray-300 line-through' 
                        : 'text-[#4d4d4d]'
                    }`}>
                        {todo.title}
                    </span>

                    <button 
                        className='invisible  ml-auto text-3xl font-light text-[#e1dbdb] group-hover:visible hover:text-[#e1dbdb]'
                        onClick={() => onDeleteTodo(todo.id)}
                    >
                        x
                    </button>
                </div>
            ))}

            <TodoCardFooter 
                filter={filter}
                onFilterChange={onFilterChange}
                itemsLeft={itemsLeft}
                onClearCompleted={onClearCompleted}
                hasCompletedTodos={hasCompletedTodos}
            />
        </div>
    )
}

export default TodoList
