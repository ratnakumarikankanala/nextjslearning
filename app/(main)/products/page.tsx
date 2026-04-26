export default async function ProductsList() {
     await new Promise((resolve)=>{
        setTimeout(()=>{
            resolve("delay")
        },2000)
    })
    return(<div>
        <h1>Products List</h1>
        <p>product1</p>
        <p>product2</p>
        <p>product3</p>
        <p>product4</p>
    </div>)
}
