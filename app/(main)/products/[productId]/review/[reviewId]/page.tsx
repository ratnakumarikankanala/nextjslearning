import { notFound } from "next/navigation";

export default async function ReviewsDetails ({params}:{
    params:Promise<{reviewId:string;productId:string}>
}){
     const { productId,reviewId} = await params;
     if(Number(reviewId)>100){
        notFound()
     }
    return(    
    <div>
        <p> review {reviewId} for product {productId}  </p>
    </div>)
}