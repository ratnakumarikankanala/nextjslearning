"use client"
import { usePathname } from "next/navigation"
export default function Notfound(){
    const pathname =usePathname();
    const productid =pathname.split("/")[2]
    return(<p>review was not found for th given product {productid} </p>)
}