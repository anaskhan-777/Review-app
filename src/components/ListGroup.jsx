import React, { useContext } from 'react'
import ListItem from './ListItem'
import ReviewContext from '../Context/ReviewContext'

const ListGroup = () => {

const {reviews} = useContext(ReviewContext) 



  return (
    <>
<div className='p-8 w-full'>
{
    reviews.map(review => <ListItem key={review.id } review={review} />)
}
</div>
    
    </>
  )
}

export default ListGroup