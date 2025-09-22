import { useEffect } from "react"
import { useNavigate } from "react-router-dom"


const Redirector = () => {
const navigateTo=useNavigate()

useEffect(()=>{
  setTimeout(()=>  navigateTo("/"),1000)
},[])
  return (
    <div>404 Page not found</div>
  )
}

export default Redirector