import React, { useContext } from 'react'
import ReviewContext from '../Context/ReviewContext'

const ListItem = ({review}) => {

 const {dispatch} = useContext(ReviewContext)

 const handleRemove = (id) => {
    dispatch({
        type : "REMOVE_REVIEW",
        payload : id

    })
 }


 const handleEdit = (review) => {
   dispatch({
      type : "EDIT_REVIEW" ,
      payload : review
   })
 }



  return (


    <>
 <div className='p-8 bg-amber-50 rounded-2xl shadow-xl/20 relative mt-4 '> 
 <h4 className='mt-0'>{review.rating}</h4>
  <h1 className='font-bold text-2xl '>{review.name}</h1>
  <p className='text-md text-gray-900 '>{review.review}</p>
  <button onClick={() => handleEdit (review)}  className='p-2 bg-yellow-300 rounded-2xl font-bold absolute top-4 right-21   hover:bg-yellow-400 cursor-pointer '>Edit</button>
  <button onClick={()=>handleRemove (review.id)} className='p-2 bg-red-600 rounded-2xl font-bold text-white  absolute top-4 right-3  hover:bg-red-700 cursor-pointer'>Delete</button>
 </div>
  {/* <div className='p-8 bg-amber-50 rounded-2xl shadow-xl/20 mt-4 relative '> 
  <button className='p-2 bg-yellow-300 rounded-2xl font-bold absolute top-4 right-21  hover:bg-yellow-400 cursor-pointer  '>Edit</button>
  <button className='p-2 bg-red-600 rounded-2xl font-bold text-white  absolute top-4 right-3 hover:bg-red-700 cursor-pointer'>Delete</button>
 <h4 className='mt-0'>⭐⭐⭐⭐⭐</h4>
  <h1 className='font-bold text-2xl '>Herry Miya</h1>
  <p className='text-md text-gray-900 '>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Sequi nobis minus eaque repellendus, reiciendis repudiandae voluptate laborum placeat ea voluptates nam veritatis vel ducimus repellat enim natus eius tempora voluptatem.</p>
 </div>
  <div className='p-8 bg-amber-50 rounded-2xl shadow-xl/20 mt-4 relative'> 
  <button className='p-2 bg-yellow-300 rounded-2xl font-bold absolute top-4 right-21 hover:bg-yellow-400 cursor-pointer'>Edit</button>
  <button className='p-2 bg-red-600 rounded-2xl font-bold text-white  absolute top-4 right-3 hover:bg-red-700 cursor-pointer'>Delete</button>
 <h4 className='mt-0'>⭐⭐⭐⭐⭐</h4>
  <h1 className='font-bold text-2xl '>Herry Miya</h1>
  <p className='text-md text-gray-900 '>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Sequi nobis minus eaque repellendus, reiciendis repudiandae voluptate laborum placeat ea voluptates nam veritatis vel ducimus repellat enim natus eius tempora voluptatem.</p>
 </div> */}
    </>
  )
}

export default ListItem