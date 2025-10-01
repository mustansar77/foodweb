import Image from 'next/image';
import React from 'react'
import burger from "../../public/assests/images/burger.jpg"
import "../../app/globals.css"


const MenuCard = ({ name, price, index, image, desc, deleteIndex, updateIndex }) => {

  const handelDelete = (index) => {
    console.log(`the delete index is `, index)
    deleteIndex(index)

  }

  const handelUpdate = (index) => {
    console.log(`the updated index is `, index)
    updateIndex(index)
  }


  return (
    <>
      <div className="card card-side bg-slate-100 shadow-xl overflow-hidden w-[100%] h-[250px]">
        <div className="flex flex-[2.5]">
          <Image
            src={burger}
            alt='this is image'
            width={400}
            height={300}
            className='object-cover'
          />


        </div>
        <div className="card-body gap-3 flex flex-col flex-1">
          <h2 className="card-title">{name}</h2>
          <p className='flex-1  textCollapse'>{desc}</p>
          <p className='flex-grow-0'>{price}</p>
          <div className="w-[100%] flex gap-5">

            <button type="submit" className="btn btn-outline btn-success" onClick={() => handelUpdate(index)}>Edit</button>
            <button type="button" className="btn btn-outline btn-error" onClick={() => handelDelete(index)}>Delete</button>




          </div>
        </div>
      </div>
    </>
  )
}

export default MenuCard;
