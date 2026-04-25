"use client"
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header (){
    const pathname=usePathname();
    console.log(pathname,"pathname")
   const isActive =(urlpath: string)=>{
    if(pathname === urlpath){
        return "text-gray-500 font-bold"
    }else{
        return "text-white"
    }
    }

    return(<div>
        <ul className="flex flex-row gap-3 justify-end bg-blue-500 p-3 text-white text-2xl">
           <li> <Link href="/" className={isActive("/")}>Home</Link></li>
             <li> <Link href="/about" className={isActive("/about")}>About</Link></li>
              {/* <li> <Link href="/contact">Contcat</Link></li> */}
               <li> <Link href="/blog" className={isActive("/blog")}>Blog</Link></li>
                <li> <Link href="/products" className={isActive("/products")}>Products</Link></li>
        </ul>
    </div>)
}