import React from 'react'
import { Link } from 'react-router-dom'
import './header.css'

const header = () => {
  return (
     <>
       <div className='header'>
           <div className='logo'>Kopi kap</div>

           <div className='links'>
              <Link to="/home">Cappucino</Link>
              <Link to="/macchiato">Macchiato</Link>
              <Link to="/latte">Latte</Link>
              <Link to="/decaf">Decaf</Link>
           </div>

           <div>
              <input className='search' type="text" placeholder='search'/>
              <button className='btn-profile'>Profile</button>
           </div>
       </div>
     </>
  )
}

export default header