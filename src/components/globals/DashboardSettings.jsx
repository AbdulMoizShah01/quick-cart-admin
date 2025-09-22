import { useState } from "react"
import { Card, Container, Offcanvas, OffcanvasBody, OffcanvasHeader, Row } from "reactstrap"
import { defaultThemes } from "../../config"
import { shallowEqual, useDispatch, useSelector } from "react-redux"
import { setSettings } from "../../redux/actions"

const DashboardSettings = ({ isOpen, setisOpen }) => {
    const settings = useSelector((s) => s?.settings ?? {}, shallowEqual);
    const dispatch = useDispatch();
    const applyTheme = (themeToApply) => {
        let obj = { ...settings };
        obj.theme = themeToApply;
        dispatch(setSettings(obj))
    }



    return (
        <Offcanvas isOpen={isOpen} toggle={() => setisOpen((prev) => !prev)}>
            <OffcanvasHeader>Dashboard Settings</OffcanvasHeader>
            <OffcanvasBody>
                <h5>Dashboard Themes</h5>

                <div className="d-flex flex-row gap-2 flex-wrap">
                    {defaultThemes?.map((item, at) =>
                        <div>
                            <p>Theme {at + 1}</p>
                            <Card
                                onClick={() => applyTheme(item)}
                                className="d-flex border-0 flex-row p-0 dashboard-theme-select">
                                <div style={{ width: "50px", height: 100, background: `var(--${item?.sidebarColor})` }}></div>
                                <div className="flex-1" style={{ width: "100%" }}>
                                    <div style={{ background: `var(--${item?.headerColor})`, height: 30 }}></div>
                                    <div style={{ background: `var(--${item?.bodyColor})`, height: 70 }} ></div>
                                </div>
                            </Card>
                        </div>)

                    }
                </div>




            </OffcanvasBody>
        </Offcanvas>
    )
}

export default DashboardSettings