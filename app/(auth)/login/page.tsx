export default function Login(){
    return(<div className="flex  flex-col items-center justify-center h-screen gap-2">
        <h1 className="text-blue-400 mb-2 text-xl">Please Login Your Account</h1>
    <div>
        <label className="text-gray-400">Username</label>
        <input type="text" className="p-3 ml-2 border rounded-sm border-blue-200"/>
    </div>
     <div className="">
        <label className="text-gray-400">Password</label>
        <input type="password" className="p-3  ml-2 border rounded-sm border-blue-200" />
    </div>
    </div>)
}