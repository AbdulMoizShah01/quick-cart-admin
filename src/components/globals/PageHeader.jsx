import { useState } from "react";
import { MdSettings } from "react-icons/md";
import DashboardSettings from "./DashboardSettings";
import { shallowEqual, useSelector } from "react-redux";

const PageHeader = ({ title, description }) => {
const [settingsOpen,setSettingsOpen]=useState(false);
const {theme}=useSelector((s)=>s?.settings??{},shallowEqual);

  return (
    <div className="page-header-container" style={{background:`var(--${theme?.headerColor})`}}>
      <div className="page-header-content">
        <div className="header-text">
          <h1 className="header-title">{title}</h1>
          <p className="header-description">{description}</p>
        </div>
        <button
        onClick={()=>setSettingsOpen(true)}
        className="settings-btn">
          <MdSettings size={24} />
          <span className="settings-tooltip">Settings</span>
        </button>
        <DashboardSettings isOpen={settingsOpen}
        setisOpen={setSettingsOpen}
        />
      </div>
    </div>
  );
};

export default PageHeader;