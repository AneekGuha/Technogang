import React from 'react'
import { FaEthereum } from 'react-icons/fa'
import {Link} from 'react-router-dom'
const Navbar = () => {
  return (
    <div className='flex items-center bg-emerald-950 h-[4.5rem] fixed w-[100%] text-white top-0 justify-between pb-3'>
      <div className='flex gap-2 items-center ml-4 font-semibold'>
        <h1 className='relative text-2xl w-fit block '>TechnoGang</h1>
        <FaEthereum color='lightGreen' size={"30"}/>
      </div>
      <ul className='flex gap-7 mr-10'>
        <li className="relative text-xl w-fit block after:block after:content-[''] after:absolute after:h-[3px] after:bg-green-300 after:w-full after:scale-x-0 after:hover:scale-x-100 after:transition after:duration-300 after:origin-center"><Link to='/'>Home</Link></li>
        <li className="relative text-xl w-fit block after:block after:content-[''] after:absolute after:h-[3px] after:bg-green-300 after:w-full after:scale-x-0 after:hover:scale-x-100 after:transition after:duration-300 after:origin-center"><Link to='/coins'>Coins</Link></li>
      </ul>
    </div>
  )
}

export default Navbar
