import { Link, useLocation } from "react-router-dom"
import { sidebarLinks } from "../../config";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";
import { shallowEqual, useSelector } from "react-redux";


const Sidebar = ({ isOpen, setisOpen }) => {
    const { pathname } = useLocation();
    const toggle = () => setisOpen(prev => !prev);
    const settings=useSelector((s)=>s?.settings??{},shallowEqual);

    return (
        <>
            {/* Desktop Sidebar */}
            <div className={`sidebar ${isOpen ? "sidebar-open" : "sidebar-closed"}`}
            style={{background:`var(--${settings?.theme?.sidebarColor})`}}
            >
                <div className="sidebar-header">
                    <button onClick={toggle} className="sidebar-toggle">
                        {isOpen ? <FaChevronLeft size={20} /> : <FaChevronRight size={20} />}
                    </button>
                    <img
                        src="/togglelogo.png"
                        alt="Logo"
                        className="sidebar-logo"
                    />
                </div>

                <div className="sidebar-links">
                    {sidebarLinks?.map((item, index) => {
                        let Icon = item?.icon;

                        return (
                            <Link
                                key={index}
                                className={`sidebar-link ${pathname === item?.path ? "active" : ""}`}
                                to={item?.path}
                            >
                                <div className="sidebar-icon">
                                    <Icon size={22} />
                                </div>
                                {isOpen && <span className="sidebar-link-text">{item?.title}</span>}
                            </Link>
                        );
                    })}
                </div>
            </div>

            {/* Mobile Bottom Navigation */}
            <div className="mobile-bottom-nav"   style={{background:`var(--${settings?.theme?.sidebarColor})`}}>
                <div className="mobile-nav-links">
                    {sidebarLinks?.map((item, index) => {
                        let Icon = item?.icon;

                        return (
                            <Link
                                key={index}
                                className={`mobile-nav-link ${pathname === item?.path ? "mobile-active" : ""}`}
                                to={item?.path}
                            >
                                <div className="mobile-nav-icon">
                                    <Icon size={22} />
                                </div>
                                <span className="mobile-nav-text">{item?.title}</span>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </>
    );
};

export default Sidebar;