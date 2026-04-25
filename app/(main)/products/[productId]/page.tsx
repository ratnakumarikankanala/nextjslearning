"use client"
import { usePathname } from "next/navigation"
import Link from "next/link";
import {use} from "react"
export default  function Productdetails({params,searchParams}:{params:Promise<{productId:string}>,searchParams:Promise<{type:string}>}){
    const pathname= usePathname();
    const pathroutes =pathname.split("/")
    const productId =  use(params).productId
     const type = use(searchParams).type
return(
    <div>
<p>Product {productId} is very nice and unique</p>
<p>Get All products that are  only electric items</p>

<Link href={`/products/${productId}?type=${type}`}>{type}</Link>

</div>)
}