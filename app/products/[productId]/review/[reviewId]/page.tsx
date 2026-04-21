export default async function ReviewsDetails ({params}:{
    params:Promise<{reviewId:string;productId:string}>
}){
     const { productId,reviewId} = await params;
    return(    
    <div>
        <p> review {reviewId} for product {productId}  </p>
    </div>)
}