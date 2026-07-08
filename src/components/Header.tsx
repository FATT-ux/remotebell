import React, { useState } from "react";
import SideBar from "./SideBar/SideBar";
import SideBarWarn from "./SideBar/SideBarWarn";
import SideBarAdd from "./SideBar/SideBarAdd";
import SideBarSound from "./SideBar/SideBarSound";
import { FaBars } from "react-icons/fa";
import DeleteSoundDialog from "./SideBar/DeleteSoundDialog";
function Header (){
    const [onSideBar, setOnSideBar] = useState<boolean>(false)
    const [sideBarDel, setSideBarDel] = useState(true)
    const [sideBarAppend, setSideBarAppend] = useState(false)
    const [warnSideBar, setWarnSideBar] = useState(false)
    return(
        <>
            <header className="header">
                <div className="container flex justify-between items-center">
                <h1 className="header-title">RemoteBell</h1>
                <FaBars className="sidebar-icon" 
                    onClick={() => setOnSideBar(!onSideBar)}/>
                {onSideBar &&
                    <SideBar isOpen = {onSideBar} onClose={() => setOnSideBar(false)} />}
                </div>
            </header>
            {sideBarDel &&
                <DeleteSoundDialog 
                    isOpen = {sideBarDel}
                    onClose={() => setSideBarDel(false)}
                />}
            {warnSideBar && 
                <SideBarWarn 
                    setWarnSideBar={setWarnSideBar} 
                    warnSideBar={warnSideBar}/>}
        </>
    )
}
export default Header