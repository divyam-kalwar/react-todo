import React from 'react'

const TodoInput = () => {
  return (
    <div className='mx-auto w-full min-w-[400px]'>
      <input
        type='text'
        placeholder='What needs to be done?'
        className='h-[65px] w-full border border-transparent bg-white px-14 font-light italic text-[#4d4d4d] shadow-md outline-none placeholder:text-2xl placeholder:text-[#999]
        focus:border-[#cf7d7d]
        focus:shadow-[0_0_8px_rgba(207,125,125,0.35),0_2px_4px_rgba(0,0,0,0.2)]'
      />
    </div>
  )
}

export default TodoInput