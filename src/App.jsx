import React from 'react'
import Config from './pages/Config'
import FirstPage from './views/FirstPage'
import "./App.css"

const App = () => {
  return (
    <div className='w-full h-screen overflow-x-hidden overflow-y-hidden bg-gradient-to-b from-white to-blue-50 pb-5'>
      <FirstPage/>
    </div>
  )
}

export default App