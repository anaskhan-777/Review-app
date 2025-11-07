import React, { useContext, useEffect, useState } from 'react'
import ReviewContext from '../Context/ReviewContext'

const Form = () => {

const  {dispatch , edit , reviews } = useContext(ReviewContext) 

const [rating , setRating ] = useState("")
const [name , setName ] = useState("")
const [review , setReview ] = useState("")


const handleSumbit = (e) => {
  e.preventDefault()

  ! edit.isEdit ?
  dispatch({
    type : "ADD_REVIEW" ,
    payload : {id : crypto.randomUUID(), rating , name , review }
  })
  
  :
  dispatch({
    type: "UPDATE_REVIEW",
    payload :{id : edit.review.id , name,rating,review}
  })

   setName("")
    setRating("")
    setReview("")
}

useEffect(() => {
  setName(edit.review.name)
  setRating(edit.review.rating)
  setReview(edit.review.review)

},[edit])
 



   const totalReviews = reviews.length;
  const averageRating = reviews.reduce((a,c)=>a+c.rating / reviews.length,0)

  console.log(averageRating)

  return (

<>

         <div className=' p-4 outline-dashed outline-white rounded-2xl '>
        <h1 className='font-bold text-2xl text-center text-white mb-2'>Add Your Review</h1>
        <form onSubmit={handleSumbit} className=' rounded-xl '>
        <input onChange={e => setRating(e.target.value)} value={rating} className='  p-2 bg-white w-full rounded-xl shadow-xl/20' type="text" placeholder='Enter Your Name' />
          <input onChange={e => setName(e.target.value)} value={name} className=' bg-white p-2 w-full  mt-4 rounded-xl 
          shadow-xl/20 ' type="number" min="1" max="5"  placeholder='Select Rating ★ ★ ★ ★ ★' />
        <textarea onChange={e => setReview(e.target.value)} value={review} className=' bg-white p-2 w-full rounded-xl mt-4 pb-50 shadow-xl/20 ' placeholder='Enter Your Review.....'></textarea>
        <button className='bg-blue-600 p-2 font-bold text-white rounded-md w-full mt-4 text-xl shadow-xl/20 cursor-pointer hover:bg-blue-700'>{edit.isEdit ? "Upadate Review" : "Submit"}</button> 
        </form>
      </div>
      <div className='p-4 outline-dashed outline-white rounded-2xl mt-4 '> 
        <h1 className='font-bold text-2xl text-white text-center shadow-2xl'>Total Review : {totalReviews} </h1>
      </div>
       <div className='p-4 outline-dashed outline-white rounded-2xl mt-4 '> 
        <h1 className='font-bold text-2xl text-white text-center shadow-2xl'>Averange Rating : {averageRating}</h1>
      </div>

    </>
  )
}

export default Form