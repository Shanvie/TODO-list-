import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import TodoInput from './components/TodoInput';
import TodoList from './components/TodoList';

function App() {
  const [listTodo, setListTodo] = useState([]);
  let addList = (inputText) =>{
    // [1, 2, 3, 4] + 5 = [1, 2, 3, 4, 5]
    setListTodo([...listTodo, inputText]);
  }
  let deleteItem = (key) =>{
    let newListTodo = [...listTodo]; //DUP from Orig
    newListTodo.splice(key, 1); //Delete from DUP list
    setListTodo([...newListTodo]); //Reassign to the Orig list
  }
  return (
    <div className='main-container'>
      <div className='center-container'>
        <TodoInput addList={addList}/>
        <h1 className='app-heading'>TODO</h1>
        <hr/>
        {listTodo.map((listItem, i)=>{
          return (
            <TodoList key={i} index={i} item={listItem} deleteItem={deleteItem}/>
          )
        })}
      </div>
    </div>
  )
}

export default App
