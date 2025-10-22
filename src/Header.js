import React from 'react'
import './index.css'

const Header = () => {
    const headerStyle = {
         backgroundColor: 'navy',
        color: 'white'
    }

  return (
    <header style={headerStyle} >
        <h1>Groceries List</h1>
    </header>
  )
}

export default Header