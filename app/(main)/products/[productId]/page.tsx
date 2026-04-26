"use client"
import { usePathname ,useRouter} from "next/navigation"
import Link from "next/link";
import { use } from "react"

export default function Productdetails({ params, searchParams }: { params: Promise<{ productId: string }>, searchParams: Promise<{ type: string }> }) {
    const pathname = usePathname();
    const pathroutes = pathname.split("/")
    const productId = use(params).productId
    const type = use(searchParams).type
    const router = useRouter();

    const placeOrder = () => {
        router.push(`/products/${productId}/review`)
    }
    return (
        <div>
            <p>Product {productId} is very nice and unique</p>
            <p>Get All products that are  only electric items</p>
            <button onClick={placeOrder} className="bg-blue-300 text-white p-2">Order</button>

            <Link href={`/products/${productId}?type=${type}`}>{type}</Link>

        </div>)
}