import { useState, useEffect } from 'react'
import './App.css'
import Header from './components/Header';
import TodoInput from './components/TodoInput';
import TodoFooter from './components/TodoFooter';
import TodoList from './components/TodoList';
import { v4 as uuidv4 } from 'uuid';

function App() {
  const [filter, setFilter] = useState('all');

  const [todos, setTodos] = useState(() => {
    try {
      const savedTodos = localStorage.getItem('todos');
      return savedTodos ? JSON.parse(savedTodos) : [];
    } catch {
        return [];
    }
  });

  useEffect(() => {
      localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (title) => {
    const newTodo = {
      "id": uuidv4(),
      "title": title,
      "completed": false
    };
    setTodos((prevTodos) => [...prevTodos, newTodo]);
  }

  const toggleTodo = (id) => {
    setTodos(prevTodos =>
      prevTodos.map(todo =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  }

  const deleteTodo = (id) => {
    setTodos(prevTodos =>
      prevTodos.filter(todo =>
        todo.id !== id
      )
    );
  }

  const toggleAll = () => {
    setTodos(prevTodos => {
      if (prevTodos.length === 0) return prevTodos;
  
      const allCompleted = prevTodos.every(todo => todo.completed);
  
      return prevTodos.map(todo => ({
        ...todo,
        completed: !allCompleted
      }));
    });
  };

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') {
        return !todo.completed;
    }

    if (filter === 'completed') {
        return todo.completed;
    }

    return true;
  });

  const itemsLeft = todos.filter(todo => !todo.completed).length;

  const clearCompleted = () => {
    setTodos(prevTodos =>
      prevTodos.filter(todo => !todo.completed)
    );
  };

  const completedTodos = todos.filter(todo => todo.completed);

  const updateTodo = (id, newTitle) => {
    setTodos(prevTodos =>
        prevTodos.map(todo =>
            todo.id === id
                ? { ...todo, title: newTitle }
                : todo
        )
    );
  };

  return (
    <main className='min-h-screen border-t-[3px] border-[#333] bg-[#f5f5f5] font-[Arial,sans-serif] text-[#4d4d4d]'>
      <section className="mx-auto w-full max-w-[550px] px-4 pt-2 sm:px-0">
        <Header />
        <TodoInput 
          onAddTodo={addTodo}
          onToggleAll={toggleAll}
          hasTodos={todos.length > 0}
        />
        <TodoList
          todos={filteredTodos}
          onToggleTodo={toggleTodo}
          onDeleteTodo={deleteTodo}
          filter={filter}
          onFilterChange={setFilter}
          itemsLeft={itemsLeft}
          onClearCompleted={clearCompleted}
          hasCompletedTodos={completedTodos.length > 0}
          onUpdateTodo={updateTodo}
          hasTodos={todos.length > 0}
        />
        <TodoFooter />
      </section>  
    </main>  
  )
}

export default App
