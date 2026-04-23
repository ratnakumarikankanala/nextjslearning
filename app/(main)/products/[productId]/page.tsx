"use client"
import { usePathname } from "next/navigation"
export default async function Productdetails({params}:{params: Promise <{productId:string}>}){
    const pathname= usePathname();
    const pathroutes =pathname.split("/")
    console.log(pathroutes,"pathname")
    const productId =  (await params).productId
return(<p>Product {productId} is very nice and unique</p>)
}