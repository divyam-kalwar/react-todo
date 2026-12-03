
import { useEffect, useRef, useState } from 'react';
import TodoCardFooter from './TodoCardFooter';

const TodoList = ({
    todos,
    onToggleTodo,
    onDeleteTodo,
    filter,
    onFilterChange,
    itemsLeft,
    onClearCompleted,
    hasCompletedTodos,
    onUpdateTodo,
    hasTodos
}) => {

    const [editingId, setEditingId] = useState(null);
    const [editTitle, setEditTitle] = useState('');
    const inputRef = useRef(null);

    useEffect(() => {
        if (editingId !== null) {
            inputRef.current?.focus();
            const cursorPosition = inputRef.current?.value.length ?? 0;
            inputRef.current?.setSelectionRange(cursorPosition, cursorPosition);
        }
    }, [editingId]);

    if (!hasTodos) return null;

    return (
        <div className="todo-list-card mx-auto w-full bg-white shadow-md">

            {todos.map((todo) => (
                <div
                    key={todo.id}
                    className="group"
                >
                    {editingId === todo.id ? (
                        // EDIT MODE
                        <div className="border-t border-gray-200 pl-9">
                            <input
                                ref={inputRef}
                                type="text"
                                value={editTitle}
                                onChange={(e) => setEditTitle(e.target.value)}
                                onBlur={() => {
                                    setEditingId(null);
                                    setEditTitle('');
                                }}
                                className="h-[62px] w-full border border-[#cf7d7d] bg-white px-4 text-2xl font-light text-[#4d4d4d] outline-none shadow-[0_0_8px_rgba(207,125,125,0.35),0_2px_4px_rgba(0,0,0,0.2)]"
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                        e.currentTarget.blur();
                                        if (editTitle.trim()) {
                                            onUpdateTodo(todo.id, editTitle.trim());
                                        } else {
                                            onDeleteTodo(todo.id);
                                        }

                                        setEditingId(null);
                                    }

                                    if (e.key === 'Escape') {
                                        e.currentTarget.blur();
                                        setEditingId(null);
                                        setEditTitle('');
                                    }
                                }}
                            />
                        </div>
                    ) : (
                        // NORMAL MODE
                        <div className="flex items-center gap-5 border-t border-gray-200 px-2 py-[14px] leading-8">
                            <input
                                type="checkbox"
                                checked={todo.completed}
                                className="todo-checkbox"
                                onChange={() => onToggleTodo(todo.id)}
                            />

                            <span
                                onDoubleClick={() => {
                                    setEditingId(todo.id);
                                    setEditTitle(todo.title);
                                }}
                                className={`flex-1 text-2xl leading-8 font-light ${
                                    todo.completed
                                        ? 'text-gray-300 line-through'
                                        : 'text-[#4d4d4d]'
                                }`}
                            >
                                {todo.title}
                            </span>

                            <button
                                className="invisible ml-auto text-3xl leading-8 font-light text-[#cc9a9a] group-hover:visible hover:text-[#af5b5e]"
                                onClick={() => onDeleteTodo(todo.id)}
                            >
                                ×
                            </button>
                        </div>
                    )}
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
    );
};

export default TodoList;
