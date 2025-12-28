import React from 'react'
import ListTasks from './components/ListTasks'
import Search from './components/Search'
import AddTasks from './components/AddTasks'

const App = () => {
  return (
    <div> 
      <h1 className='text-4xl font-semibold text-center py-6'>Task Tracker</h1>
      <Search />
      <AddTasks />
      <ListTasks/>
    </div>
  )
}

export default App
