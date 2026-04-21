export default async function Productdetails({params}:{params: Promise <{productId:string}>}){
    const productId =  (await params).productId
return(<p>Product {productId} is very nice and unique</p>)
}