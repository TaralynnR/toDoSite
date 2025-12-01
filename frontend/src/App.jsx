import { useState, useEffect } from 'react'
import Button from "@mui/material/Button";
import './App.css'
import TextField from '@mui/material/TextField';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Radio from '@mui/material/Radio';
import Checkbox from '@mui/material/Checkbox';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

function App() {
const [todos, setTodos] = useState([])
const [input, setInput] = useState('')
const [editId, setEditId] = useState(null)
const [editText, setEditText] = useState('')
const [ filter, setFilter] = useState('all')

const [mode, setMode] = useState('light');

useEffect(() => {
  if (mode === 'dark') {
    document.body.classList.add('dark-mode');
  }else {
    document.body.classList.remove('dark-mode');
  }
}, [mode]);


const addTodo = () => {
  if (input.trim()) {
    const newTodo = {
      id: Date.now(),
      text: input,
      completed: false,
      createdAt: new Date().toLocaleDateString()
    }
    setTodos([...todos, newTodo])
    setInput('')
  }
}

//takes id for todo to delete
const deleteTodo = (id) => {
  //creates new array with todo deleted
  setTodos(todos.filter(todo => todo.id !== id))
}

const toggleComplete = (id) => {
  //creates a new array where if the todo is completed it copies the 
  // todo properties and changes the statues to completed
  setTodos(todos.map(todo =>
    todo.id === id ? {...todo, completed: !todo.completed} : todo
  ))
}

const startEdit = (todo) => {
  //set the edit to the todo we want to edit
  setEditId(todo.id)
  //put the current text in the edit field
  setEditText(todo.text)
}

const saveEdit = () => {
  setTodos(todos.map(todo =>
    todo.id === editId ? {...todo, text: editText} : todo
  ))
  //exits edit mode
  setEditId(null)
  //clears the edit text
  setEditText('')
}

//cancels edit mode without saving
const cancelEdit = () => {
  setEditId(null)
  setEditText('')
}

//removes all cokmpleted todos
const clearCompleted = () => {
  //keeps the todos that are not completed
  setTodos(todos.filter(todo => !todo.completed))
}

//allows the user to press the enter key to add a todo
const handleKeyPress = (e) => {
  //checks if the enter key was pressed
  if (e.key === "Enter") {
    addTodo()
  }
}

const filteredTodos = todos.filter(todo => {
  switch (filter) {
    //returns todos that are not completed
    case 'active':
      return !todo.completed
      //returns todos that are completed
    case 'completed':
      return todo.completed
    default:
      //return all todos
      return true
  }
})

//returns the total number of todos
const totalTodos = todos.length
//returns the number of completed todos and gets the length of the array
const completedTodos = todos.filter(todo => todo.completed).length
//returns the number of active todos by subtracting both
const activeTodos = totalTodos - completedTodos



  return (


//start of app

    <div className="App">
        <FormControl>
      <FormLabel>Theme</FormLabel>
      <RadioGroup
      aria-label="Theme"
      name='theme-toggle'
      value={mode}
      onChange={(event) => setMode(event.target.value)}
      row
      >
        <FormControlLabel value="dark" control={<Radio />} label="Dark" />
        <FormControlLabel value="light" control={<Radio />} label="Light" />
      </RadioGroup>
    </FormControl>
      <div className="todo-container">
        <h1>My Todo List</h1>
        <div className="add-todo">
          <TextField
          type="text"
          //make input get controlled by state
          value={input}
          onChange={(e) => setInput(e.target.value)}
          //on enter key press add todo
          onKeyDown={handleKeyPress}
          label="What needs to be done?"
          color='primary'
          variant="filled"
          className="todo-input"
          focused
          />
          {/* //calls addTodo function */}
          <Button onClick={addTodo} className="add-btn" variant="contained">Add Task</Button>
        </div>
        <div className="filters">
        {/* adds active class only if the filter is selected */}
          <Button className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          // set the filter to all when its clicked
          onClick={() => setFilter('all')}
          >All ({totalTodos})</Button>
        </div>
        <div className="todo-list">
          {filteredTodos.length === 0 ? (
            <p className="empty-message">
              {filter == 'completed'
              ? 'No completed tasks!'
              : filter == 'active'
              ?'No active tasks - great job'
              : 'No tasks yet, Add one to get started!'}
            </p>
          ) : (
            filteredTodos.map(todo => (
              <div key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>

              <Checkbox
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleComplete(todo.id)}
              className="checkbox"
              />
              {/* if the todo is being edited show the edit fields */}
              {editId === todo.id ? (
                <div className="edit-section">
                  <TextField
                  type="text"
                  //binds the text to the editText state
                  value={editText}
                  //updated the text on change
                  onChange={(e) => setEditText(e.target.value)}
                  className="edit-input"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') saveEdit()
                    if (e.key === 'Escape') cancelEdit()
                  }}
                  //auto focuses on input
                  autoFocus
                  />
                  <Button
                  variant="contained"
                  color="success"
                  onClick={saveEdit}>Save</Button>
                  <Button
                  variant='outlined'
                  color='error'
                  onClick={cancelEdit}>Cancel</Button>
                </div>
              ) : (
                <span
                  className="todo-text"
                  //allows editing by double clicking
                  onDoubleClick={() => startEdit(todo)}
                  >{todo.text}</span>
              )}
                {/* only shows actions if the todo is not being edited */}
              {editId !== todo.id && (
                <div className="todo-actions">
                  <Button

                  className="edit-btn"
                  title="Edit"
                  //calls the startEdit function when clicked
                  onClick={() => startEdit(todo)} >
                    <EditIcon />
                  </Button>
                  <Button
                  variant="contained"
                  color='error'
                  //calls the deleteTodo function when clicked
                  className="delete-btn"
                  title="Delete"
                  onClick={() => deleteTodo(todo.id)}
                  >
                    <DeleteIcon />
                  </Button>
                </div>
            )}
            {/* only shows clear btn if there are completed todos */}
            {completedTodos > 0 && (
              <div className='clear-section'>
                <Button 
                //calls the clears completed function when clicked
                onClick={clearCompleted}
                className='clear-btn'>
                  Clear completed ({completedTodos})
                </Button>
              </div>
            )}
            </div>
            ))

          )}
        </div>
        
      </div>
    </div>


  )
}

export default App
