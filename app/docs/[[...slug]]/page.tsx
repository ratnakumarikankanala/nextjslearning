export default async function Docs({params} :
    {params:{slug:string[]}})
    {
         const {slug} = await params
        console.log('slug',slug)
        if(slug?.length>2){
            return(<p>document ready  concept {slug[1]} or feature {slug[2]}</p>)
        }else if(slug?.length>1){
             return(<p>document ready  concept {slug[0]}  feature {slug[1]}</p>)
        }
    return(     
    <div>
        <h1>Documentaion ready</h1>
        
    </div>)
}