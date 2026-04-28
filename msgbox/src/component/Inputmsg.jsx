export default function Inputmsg({textMsg,setTextMsg}){
    return(
        <div className="flex justify-center items-center">
         <input type="text" onChange={setTextMsg} className="border m-10 border-blue-950 bg-blue-200 rounded-md p-2" />
        </div>
    )
}