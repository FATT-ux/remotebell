import React, { useState } from "react";
import SideBar from "./SideBar/SideBar";
import SideBarWarn from "./SideBar/SideBarWarn";
import SideBarAdd from "./SideBar/SideBarAdd";
import SideBarSound from "./SideBar/SideBarSound";
import { FaBars } from "react-icons/fa";
function Header (){
    const [onSideBar, setOnSideBar] = useState(false)
    const [SideBarDel, setSideBarDel] = useState(true)
    const [SideBarAppend, setSideBarAppend] = useState(false)
    const [warnSideBar, setWarnSideBar] = useState(false)
    return(
        <>
            <header className="header">
                <div className="container flex justify-between items-center">
                <h1 className="header-title">RemoteBell</h1>
                <FaBars className="sidebar-icon" 
                    onClick={() => setOnSideBar(!onSideBar)}/>
                {onSideBar &&
                    <SideBar 
                        setOnSideBar={setOnSideBar} 
                        setWarnSideBar={setWarnSideBar} 
                        warnSideBar={warnSideBar} 
                        SideBarAppend={SideBarAppend} 
                        setSideBarAppend={setSideBarAppend} 
                        SideBarDel={SideBarDel} 
                        setSideBarDel={setSideBarDel}/>}
                </div>
            </header>
            {SideBarDel &&
                <SideBarSound 
                    setWarnSideBar={setWarnSideBar} 
                    warnSideBar={warnSideBar} 
                    SideBarDel={SideBarDel} 
                    setSideBarDel={setSideBarDel}/>}
            {warnSideBar && 
                <SideBarWarn 
                    setWarnSideBar={setWarnSideBar} 
                    warnSideBar={warnSideBar}/>}
        </>
    )
}
export default Header