import { Suspense } from "react";
import { BookmarksIcon, ExploreIcon, HomeIcon, ListIcon, MessagesIcon, MoreIcon, NotificationIcon, ProfileIcon } from "../assets/icons";
import { Bookmarks, Explore, Home, Lists, Messages, More, Notifications, Profile } from "../pages";
import { PATH } from "./path";
import { LoadingActive } from "../assets/images";
import PagesLoading from "./PagesLoading";

export const RouteList =[
    {
        id:1,
        path:PATH.main,
        title:"Home",
        element:<Suspense fallback = {<PagesLoading isactive={true}/>} ><Home/></Suspense>,
        icon:<HomeIcon/>,
        iconActive:<HomeIcon active={true}/>
    },
    {
        id:2,
        path:PATH.explore,
        title:"Explore",
        element:<Explore/>,
        icon:<ExploreIcon/>,
         iconActive:<ExploreIcon active={true}/>
    },
    {
        id:3,
        path:PATH.notifications,
        title:"Notifications",
        element:<Notifications/>,
        icon:<NotificationIcon/>,
         iconActive:<NotificationIcon active={true}/>
    },
    {
        id:4,
        path:PATH.messages,
        title:"Messages",
        element:<Messages/>,
        icon:<MessagesIcon/>,
         iconActive:<MessagesIcon active={true}/>
    },
    {
        id:5,
        path:PATH.bookmarks,
        title:"Bookmarks",
        element:<Bookmarks/>,
        icon:<BookmarksIcon/>,
         iconActive:<BookmarksIcon active={true}/>
    },
    {
        id:6,
        path:PATH.lists,
        title:"Lists",
        element:<Lists/>,
        icon:<ListIcon/>,
         iconActive:<ListIcon active={true}/>
    },
    {
        id:7,
        path:PATH.profile,
        title:"Profile",
        element:<Profile/>,
        icon:<ProfileIcon/>,
         iconActive:<ProfileIcon active={true}/>
    },
    {
        id:8,
        path:PATH.more,
        title:"More",
        element:<More/>,
        icon:<MoreIcon/>,
        iconActive:<MoreIcon active={true}/>
    },
]