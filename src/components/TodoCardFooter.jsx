import React from 'react'

const TodoCardFooter = ({ filter, onFilterChange, itemsLeft, onClearCompleted, hasCompletedTodos }) => {
  return (
    <div className="flex items-center justify-between border-t border-gray-200 px-4 py-3 text-sm">

        {/* Items Left */}
        <span className="text-gray-600">
            { itemsLeft>1 ? `${itemsLeft} items left!` : `${itemsLeft} item left!`}
        </span>

        {/* Filters */}
        <div className="items-center gap-3">

            <button 
                className={`px-2 py-1 rounded cursor-pointer ${
                    filter === 'all'
                    ? 'border border-[#cf7d7d]'
                    : ''
                }`}
                onClick={() => onFilterChange('all')}
            >
            All
            </button>

            <button 
                className={`px-2 py-1 rounded cursor-pointer ${
                    filter === 'active'
                    ? 'border border-[#cf7d7d]'
                    : ''
                }`}
                onClick={() => onFilterChange('active')}
            >
            Active
            </button>

            <button 
                className={`px-2 py-1 rounded cursor-pointer ${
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
            <button onClick={onClearCompleted}>
                Clear Completed
            </button>
            )
        }
    </div>
  )
}

export default TodoCardFooter
