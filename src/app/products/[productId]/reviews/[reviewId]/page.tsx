import { notFound } from "next/navigation"
import { parse } from "path"

export default async function IndividualReview({params}:{params:Promise<{productId:string,reviewId:string}>}){

const {productId,reviewId} = await params
if(parseInt(reviewId) > 100){
  notFound()
}


//instead of going to not found page we can also return custom message



//fetch review data from external API
// const res = await fetch(`https://api.example.com/products/${productId}/reviews/${reviewId}`)
// if(!res.ok){
//   <div>
// <h1>Review {reviewId} for Product {productId} not found</h1>

//</div>

// }


return <div>this is individaul review {reviewId} for the Productid:- {productId}</div>
}