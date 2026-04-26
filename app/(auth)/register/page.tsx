export default function Register (){
    return(<div className="flex  flex-col items-center justify-center h-screen gap-2">
        <h1 className="text-blue-300">Please Register your Details</h1>
    <div>
        <label>Username</label>
        <input type="text" className="p-3 ml-2 border rounded-sm border-blue-200"/>
    </div>
     <div className="">
        <label>password</label>
        <input type="password" className="p-3  ml-2 border rounded-sm border-blue-200" />
    </div>
     <div className="">
        <label>Confirm Password</label>
        <input type="password" className="p-3  ml-2 border rounded-sm border-blue-200" />
    </div>
    </div>)
}