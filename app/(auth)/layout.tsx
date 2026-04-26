"use client"
import Header from "@/app/_lib/header/page"
import "../globals.css"

export default function Authlayout ( {children} :{children:React.ReactNode}){
 
    return(<html
          lang="en"
        >
          <body>
            {children}
            </body>
        </html>)
}