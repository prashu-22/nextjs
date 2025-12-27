"use client"

import { usePathname } from "next/navigation"

const NotFound = () => {

    const pathName = usePathname();
    console.log("Pathname in review not found page:", pathName);
    const productId = pathName.split('/')[2];
    const reviewId = pathName.split('/')[4];
    console.log("Product ID:", productId);
    console.log("Review ID:", reviewId);
  return (
    <div>
      <h1>Review {reviewId} not found for Product {productId}</h1>
    </div>
  )
}

export default NotFound
