import React from 'react'

const TodoCardFooter = () => {
  return (
    <div className="flex items-center justify-between border-t border-gray-200 px-4 py-3 text-sm">

      {/* Items Left */}
      <span className="text-gray-600">
        2 items left!
      </span>

      {/* Filters */}
      <div className="flex items-center gap-3">

        <button className="rounded border border-[#cf7d7d] px-2 py-1">
          All
        </button>

        <button className="px-1 py-1 hover:text-gray-500">
          Active
        </button>

        <button className="px-1 py-1 hover:text-gray-500">
          Completed
        </button>

      </div>
    </div>
  )
}

export default TodoCardFooter
