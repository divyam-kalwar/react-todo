
import React, { useState } from 'react'

const TodoInput = ({ onAddTodo, onToggleAll, hasTodos }) => {
    const [title, setTitle] = useState('');

    return (
        <div className='relative mx-auto w-full min-w-[400px]'>
            {hasTodos && (
                <button
                type="button"
                onClick={onToggleAll}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl text-gray-400"
            >
                <span className="inline-block rotate-90">❯</span>
            </button>
        )}

            <input
                type='text'
                placeholder='What needs to be done?'
                className='h-[65px] w-full border border-transparent bg-white px-14 font-light text-[#4d4d4d] shadow-md outline-none text-2xl placeholder:text-2xl placeholder:italic placeholder:text-[#999] focus:border-[#cf7d7d] focus:shadow-[0_0_8px_rgba(207,125,125,0.35),0_2px_4px_rgba(0,0,0,0.2)]'
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                onKeyDown={(e) => {
                    if (e.key === 'Enter' && title.trim()) {
                        onAddTodo(title.trim());
                        setTitle('');
                    }
                }}
            />
        </div>
    )
}

export default TodoInput
