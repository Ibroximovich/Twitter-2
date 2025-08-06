import { useCookies } from "react-cookie"
import { DashboartRoutes, LoginRoutes } from "./routes"



function App() {
  
  const [cokkies] =  useCookies(["token"])

  return  cokkies?.token ? <DashboartRoutes/> : <LoginRoutes/> 
}

export default App
