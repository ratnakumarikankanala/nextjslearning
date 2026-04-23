export default function Login(){
    return(<div className="flex  flex-col items-center justify-center h-screen gap-2">
    <div>
        <label>Username</label>
        <input type="text" className="p-3 ml-2 border rounded-sm border-blue-200"/>
    </div>
     <div className="">
        <label>password</label>
        <input type="password" className="p-3  ml-2 border rounded-sm border-blue-200" />
    </div>
    </div>)
}