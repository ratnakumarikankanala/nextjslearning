import Link from "next/link";

export default function Header (){
    return(<div>
        <ul className="flex flex-row gap-3 justify-end bg-blue-500 p-3 text-white text-2xl">
           <li> <Link href="/">Home</Link></li>
             <li> <Link href="/about">About</Link></li>
              {/* <li> <Link href="/contact">Contcat</Link></li> */}
               <li> <Link href="/blog">Blog</Link></li>
                <li> <Link href="/product">Products</Link></li>
        </ul>
    </div>)
}