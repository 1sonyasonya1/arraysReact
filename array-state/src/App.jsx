import { useState } from 'react'

import './App.css'
import Notes from './Notes'
import TaskList from './TaskList'
import UserList from './UserList'

function App() {

  return (
    <>
      <Notes/>
      <TaskList/>
      <UserList/>
    </>
  )
}

export default App
