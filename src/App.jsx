import { useState } from 'react'
import './App.css'
import Header from './components/Header';
import TodoInput from './components/TodoInput';
import TodoFooter from './components/TodoFooter';

function App() {

  return (
    <main className='min-h-screen bg-[#f5f5f5] text-[#4d4d4d]'>
      <section className="mx-auto w-full max-w-[550px] pt-2">
        <Header />
        <TodoInput />
        <TodoFooter />
      </section>  
    </main>  
  )
}

export default App
