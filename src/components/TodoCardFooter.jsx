import React from 'react'

const TodoCardFooter = ({ filter, onFilterChange, itemsLeft, onClearCompleted, hasCompletedTodos }) => {
  return (
    <div className="grid grid-cols-[1fr_auto_1fr] items-center border-t border-gray-200 px-4 py-[9px] text-sm">

        {/* Items Left */}
        <span className="text-gray-600">
            { itemsLeft>1 ? `${itemsLeft} items left!` : `${itemsLeft} item left!`}
        </span>

        {/* Filters */}
        <div className="flex items-center gap-1">

            <button 
                className={`rounded px-2 py-0 cursor-pointer ${
                    filter === 'all'
                    ? 'border border-[#cf7d7d]'
                    : ''
                }`}
                onClick={() => onFilterChange('all')}
            >
            All
            </button>

            <button 
                className={`rounded px-2 py-0 cursor-pointer ${
                    filter === 'active'
                    ? 'border border-[#cf7d7d]'
                    : ''
                }`}
                onClick={() => onFilterChange('active')}
            >
            Active
            </button>

            <button 
                className={`rounded px-2 py-0 cursor-pointer ${
                    filter === 'completed'
                    ? 'border border-[#cf7d7d]'
                    : ''
                }`}
                onClick={() => onFilterChange('completed')}
            >
            Completed
            </button>

        </div>

        {hasCompletedTodos && (
            <button className="justify-self-end" onClick={onClearCompleted}>
                Clear Completed
            </button>
            )
        }
    </div>
  )
}

export default TodoCardFooter
