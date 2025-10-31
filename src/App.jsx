import { useState, useCallback, useEffect} from "react"

function App() {
  // Adding use state that are required for the project in the start only 
let [length, SetLength] = useState(6)
const [allowno, Setallowno] = useState(false)
const [allowchar, Setallowchar] = useState(false)
let [pass, Setpass] = useState("pass")

// UseCallback yaha par use kar rhe hai taake react ko maloom ho ke cache me password change hoga abhi ye poori tareeke se clear nahi hai but yahi idea hai ke iss liye use krte hai taake password Generator function ko dobara run kare jab bhi iski dependencies change ho
const passGenerator = useCallback(()=>{
  let password = ""
  let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

  if(allowno){
    str += "1234567890"
  }
  if(allowchar){
    str += "!@#$%^&*()_+"
    console.log("allow char is called")
  }

  for (let i = 0 ; i<length ; i++){
    let a = Math.floor(Math.random()*str.length)
    password += str[a]
  }
  Setpass(password)


}, [length, allowno, allowchar])

//Ab hum declare krte hai use effect ke UI update karne ke kaam aaye jab bhi uski dependencies change ho
useEffect(()=>{
  passGenerator()
},[length, allowno, allowchar])

  return (
    <>
      <div className="bg-gray-300 w-full  h-screen flex justify-center">
        <div className="bg-gray-50 h-60 w-200 m-10 rounded-3xl flex justify-center flex-col">
          <span className="font-bold text-gray-700 text-3xl m-5 ml-50">Password Generator By Frz</span>
          <input className="ml-10 pl-4 bg-blue-50 w-172 p-2 "
          type="text"
          value={pass}
          placeholder="Password"
          readOnly/>
            <div className=" flex">
              <div className=" flex flex-col">
                  <input className="w-50 mt-6 ml-10 cursor-pointer"
                  type="range"
                  min={6}
                  max={40}
                  value={length}
                  onChange={(e)=>{SetLength(e.target.value)}}
                  />
                  <label className="pl-10 ">Length : {length}</label>
                </div>
                <div className="flex items-center w-120 justify-around">
              <div className=" flex items-center ml-10">
              <input className="cursor-pointer mr-2"
              type="checkbox"
              value={allowchar}
              onChange={()=>{
                if(allowchar){
                  Setallowchar(false)
                }
                else{
                  Setallowchar(true)
                }
              }}
              />
              <label className="font-light">Include Character</label>
              </div>
              <div className=" flex items-center">
              <input className="cursor-pointer mr-2"
              type="checkbox"
              value={allowno}
              onChange={()=>{
                if(allowno){
                  Setallowno(false)
                }
                else{
                  Setallowno(true)
                }
              }}
              />
              <label className="font-light">Include Number</label>
              </div>
              </div>
            </div>
          </div>    
          
      </div>
    </>
  )
}

export default App
