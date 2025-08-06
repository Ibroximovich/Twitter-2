
// import Home from "./Dashboart/Home";
import Explore from "./Dashboart/Explore";
import Notifications from "./Dashboart/Notifications";
import Messages from "./Dashboart/Messages";
import Bookmarks from "./Dashboart/Bookmarks";
import Lists from "./Dashboart/Lists";
import Profile from "./Dashboart/Profile";
import More from "./Dashboart/More";
import { lazy } from "react";

const Login = lazy(() => new Promise((resolive) =>{
    return  setTimeout(() => resolive(import("./Auth/Login")),2000)
}))
const Home = lazy(() => new Promise((resolive) =>{
    return  setTimeout(() => resolive(import("./Dashboart/Home")),2000)
}))

export {Login,Home,Explore,Notifications,Messages,Bookmarks,Lists,Profile,More}