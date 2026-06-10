import {
  MdDashboard,
  MdPeople,
  MdEventNote,
  MdAttachMoney,
  MdSettings,
  MdLogout
} from "react-icons/md";

import { NavLink } from "react-router-dom";

import "./../styles/sidebar.css";

function Sidebar() {

  const menu = [
    {
      icon: <MdDashboard />,
      label: "Dashboard",
      path: "/"
    },
    {
      icon: <MdPeople />,
      label: "Employees",
      path: "/employees"
    },
    {
      icon: <MdEventNote />,
      label: "Leave",
      path: "/leave"
    },
    {
      icon: <MdAttachMoney />,
      label: "Payslips",
      path: "/payslips"
    },
    {
      icon: <MdSettings />,
      label: "Settings",
      path: "/settings"
    }
  ];

  const logout = () => {

  localStorage.removeItem("user");

  window.location.href="/login";

  };

  return (

    <div className="sidebar">

      <div>

        {/* Logo */}

        <div className="logo">

          <div className="logo-circle"></div>

          <div>

            <h3>Employee MS</h3>

            <p>Management System</p>

          </div>

        </div>

        {/* Admin */}

        <div className="admin-card">

         

          <div>

            <h4>Admin</h4>

            <span>Administrator</span>

          </div>

        </div>

        {/* Navigation */}

        <div className="menu">

          <p>NAVIGATION</p>

          {

            menu.map((item, index) => (

              <NavLink

                key={index}

                to={item.path}

                end={item.path === "/"}

                className={({ isActive }) =>
                  isActive
                    ? "menu-item active"
                    : "menu-item"
                }

              >

                <span className="menu-icon">

                  {item.icon}

                </span>

                <span>

                  {item.label}

                </span>

              </NavLink>

            ))

          }

        </div>

      </div>

      {/* Logout */}

      <div className="logout" onClick={logout}>

        <MdLogout/>

        Log out

        </div>

    </div>

  );

}

export default Sidebar;