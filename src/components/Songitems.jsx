import React, { useContext } from 'react'
import { PlayerContext } from '../context/Playercontext'

const Songitems = (props) => {

const {playWithId}= useContext(PlayerContext)

  return (
    <div onClick={()=>playWithId(props.id)} className='max-w-[200px] min-h-[100px] p-2 px-3 rounded cursor-pointer hover:bg-[#ffffff26]'>
      <img className='rounded w-20 h-20 object-cover' src={props.image} alt="" />
      <p className="font-bold mt-2 mb-1">{props.name}</p>
       <p className="text-slate-200 text-sm">{props.desc}</p>
    </div>
  )
}

export default Songitems
