import React from 'react'
import Header from './components/Header'
import Content from './components/Content'
import Blogs from './components/Blogs'
const App = () => {
  return (
    <div className='mx-45 mt-10'>
      <Header />
      <Content />
      <Blogs />
    </div>
  )
}

export default App