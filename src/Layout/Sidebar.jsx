import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChartPie,
  faBriefcase,
  faExclamationCircle,
  faUserGear,
  faUserTie,
  faUsers,
  faUserTag,
  faHandshake,
  faChevronDown,
  faFileInvoice,
  faFileInvoiceDollar,
  faCreditCard,
  faChartBar,
  faBuildingColumns,
  faLock,
  faCog,
  faTachometerAlt,
  faPercent,
  faPlay,
  faCheckCircle,
  faCalendar,
  faBuilding, // Optional: for company icon
} from "@fortawesome/free-solid-svg-icons";
import "./Sidebar.css";

const Sidebar = ({ collapsed, setCollapsed, onMobileToggle }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [userRole, setUserRole] = useState("admin");
  const [openSubmenu, setOpenSubmenu] = useState(null);

  // 🏢 Company selector state
  const [selectedCompany, setSelectedCompany] = useState("");
  const [isCompanyDropdownOpen, setIsCompanyDropdownOpen] = useState(false);
  const [companies, setCompanies] = useState([]);

  useEffect(() => {
    const role = (localStorage.getItem("userRole") || "admin").toLowerCase();
    setUserRole(role);

    // 📦 Mock company data — replace with real API fetch
    if (role === "owner") {
      const mockCompanies = [
        { id: 1, name: "Aspen Homes & Engineering Ltd" },
        { id: 2, name: "Sunview Custom Homes Pvt. Ltd." },
        { id: 3, name: "Brilliance Homes" },
        { id: 4, name: "null" },
      ];
      setCompanies(mockCompanies);
      setSelectedCompany(mockCompanies[0]?.name || "");
    }
  }, []);

  const isActive = (path) => location.pathname === path;

  const handleNavigate = (path) => {
    navigate(path);
    setOpenSubmenu(null);
    setIsCompanyDropdownOpen(false); // Close company dropdown on nav
    if (window.innerWidth <= 768 && onMobileToggle) {
      onMobileToggle();
    }
    if (window.innerWidth <= 768) setCollapsed(true);
  };

  const toggleSubmenu = (menuName) => {
    setOpenSubmenu(openSubmenu === menuName ? null : menuName);
  };

  const allMenus = {
    admin: [
      { name: "Overview", icon: faChartPie, path: "/admin-dashboard" },
      { name: "Jobs Management", icon: faBriefcase, path: "/jobs-management" },
      {
        name: "Manage Users",
        icon: faUsers,
        path: "/manage-users",
        hasDropdown: true,
        submenus: [
          { name: "List", icon: faPlay, path: "/manage-users/list" },
          {
            name: "Permissions",
            icon: faCheckCircle,
            path: "/manage-users/permissions",
          },
        ],
      },

      // { name: "Manage Users", icon: faUsers, path: "/admin-List", hasDropdown: true },
      { name: "Settings", icon: faUserGear, path: "/admin-CeoSettings" },
    ],
    bookkeeper: [
      { name: "Dashboard", icon: faChartPie, path: "/bookkeeper-dashboard" },
      { name: "Invoices", icon: faFileInvoice, path: "/invoices" },
      { name: "Bills", icon: faFileInvoiceDollar, path: "/bill" },
      { name: "Payments", icon: faCreditCard, path: "/bookkeeper-payments" },
      { name: "Reports", icon: faChartBar, path: "/bookkeeper-reports" },
      { name: "Banking", icon: faBuildingColumns, path: "/banking" },
      { name: "Tax/GST", icon: faPercent, path: "/tax-gst" },
    ],
    client: [
      { name: "Overview", icon: faUsers, path: "/client-dashboard" },
      { name: "Selections", icon: faBriefcase, path: "/client-selections" },
      { name: "Schedule", icon: faCog, path: "/client-schedules" },

      // {
      //   name: "Manage Users",
      //   icon: faUsers,
      //   path: "/client-schedules",
      // },
      // { name: "Calendar", icon: faCalendar, path: "/client-calendar" },
      { name: "Payments", icon: faCreditCard, path: "/client-payments" },
    ],
    owner: [
      { name: "Overview", icon: faUserTag, path: "/owner-dashboard" },
      { name: "Project Management", icon: faBriefcase, path: "/project-management-owner" },
      { name: "Jobs Management", icon: faBriefcase, path: "/owner-jobs-management" },
      {
        name: "Manage Users",
        icon: faUsers,
        path: "/manage-users",
        hasDropdown: true,
        submenus: [
          { name: "List", icon: faPlay, path: "/manage-users/list" },
          {
            name: "Permissions",
            icon: faCheckCircle,
            path: "/manage-users/permissions",
          },
        ],
      },
      { name: "Settings", icon: faUserGear, path: "/owner/settings" },
    ],
    ceo: [
      { name: "Overview", icon: faUserTie, path: "/ceo-dashboard" },
      {
        name: "Jobs Management",
        icon: faBriefcase,
        path: "/ceo-jobs-management",
      },
      {
        name: "Manage Users",
        icon: faUsers,
        path: "/ceo-manage-users",
        hasDropdown: true,
        submenus: [
          { name: "List", icon: faPlay, path: "/ceo-manage-users/list" },
          {
            name: "Permissions",
            icon: faCheckCircle,
            path: "/ceo-manage-users/permissions",
          },
        ],
      },
      { name: "Settings", icon: faUserGear, path: "/ceo-settings" },
    ],
    projectmanager: [
      { name: "Dashboard", icon: faTachometerAlt, path: "/project-manager" },
      { name: "Daily Logs", icon: faBriefcase, path: "/daily-logs" },
      { name: "RFIs", icon: faExclamationCircle, path: "/rfis" },
      { name: "Change Orders", icon: faLock, path: "/change-orders" },
      { name: "Selection", icon: faCog, path: "/selection" },
      { name: "Schedule", icon: faCog, path: "/schedule" },
    ],
    salesmanager: [
      { name: "Overview", icon: faChartPie, path: "/sales-manager-overview" },
      { name: "Lead Management", icon: faBriefcase, path: "/lead-management" },
      { name: "Proposals", icon: faUsers, path: "/proposals" },
      { name: "Activities", icon: faUserGear, path: "/activities" },
      { name: "Reports", icon: faChartBar, path: "/sales-reports" },
    ],
    subcontractor: [
      { name: "Overview", icon: faHandshake, path: "/subcontractor-dashboard" },
      { name: "Job Info", icon: faBriefcase, path: "/sub-jobs-management" },
      { name: "To Do", icon: faUserGear, path: "/to-do" },
      { name: "Schedule RFIs", icon: faUsers, path: "/schedule-rfis" },
    ],
  };

  const userMenus = allMenus[userRole] || allMenus.admin;

  // 🏢 Handle company selection
  const handleCompanySelect = (companyName) => {
    setSelectedCompany(companyName);
    setIsCompanyDropdownOpen(false);

    // Optional: save to localStorage or call API
    // localStorage.setItem("selectedCompany", companyName);
    // You can also trigger a global context update or API call here

    // Close mobile sidebar if needed
    if (window.innerWidth <= 768 && onMobileToggle) {
      onMobileToggle();
    }
  };

  return (
    <div
      className={`sidebar-container ${collapsed ? "collapsed" : ""} ${
        window.innerWidth <= 768 && !collapsed ? "active" : ""
      }`}
    >
      <div className="sidebar">
        <ul className="menu-list">
          {userMenus.map((menu, index) => (
            <React.Fragment key={index}>
              <li className="menu-item">
                <div
                  className={`menu-link ${isActive(menu.path) ? "active" : ""}`}
                  onClick={() => {
                    if (menu.hasDropdown) {
                      toggleSubmenu(menu.name);
                    } else {
                      handleNavigate(menu.path);
                    }
                  }}
                  style={{ cursor: "pointer", position: "relative" }}
                >
                  <FontAwesomeIcon
                    icon={menu.icon}
                    className={`menu-icon ${
                      isActive(menu.path) ? "active-icon" : ""
                    }`}
                  />
                  {!collapsed && <span className="menu-text">{menu.name}</span>}
                  {menu.hasDropdown && !collapsed && (
                    <FontAwesomeIcon
                      icon={faChevronDown}
                      className={`dropdown-arrow ${
                        openSubmenu === menu.name ? "rotate" : ""
                      }`}
                    />
                  )}
                </div>
              </li>

              {!collapsed &&
                menu.submenus &&
                openSubmenu === menu.name &&
                menu.submenus.map((sub, subIndex) => (
                  <li
                    key={`sub-${subIndex}`}
                    className="menu-item submenu-item"
                  >
                    <div
                      className={`menu-link submenu-link ${
                        isActive(sub.path) ? "active" : ""
                      }`}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleNavigate(sub.path);
                      }}
                      style={{ paddingLeft: "36px", cursor: "pointer" }}
                    >
                      <FontAwesomeIcon
                        icon={sub.icon}
                        className={`menu-icon ${
                          isActive(sub.path) ? "active-icon" : ""
                        }`}
                        style={{ fontSize: "0.85em" }}
                      />
                      <span className="menu-text">{sub.name}</span>
                    </div>
                  </li>
                ))}
            </React.Fragment>
          ))}
        </ul>

        {/* 🏢 Company Selector - Only for owner */}
        {userRole === "owner" && (
          <div className="sidebar-footer">
            {!collapsed && (
              <div className="company-selector-wrapper">
                <button
                  className="company-selector-button"
                  onClick={() => setIsCompanyDropdownOpen(!isCompanyDropdownOpen)}
                >
                  <FontAwesomeIcon icon={faBuilding} className="company-icon" />
                  <span className="company-name">
                    {selectedCompany || "Select Company"}
                  </span>
                  <FontAwesomeIcon
                    icon={faChevronDown}
                    className={`company-arrow ${
                      isCompanyDropdownOpen ? "rotate" : ""
                    }`}
                  />
                </button>

                {isCompanyDropdownOpen && (
                  <ul className="company-dropdown-menu">
                    {companies.map((company) => (
                      <li
                        key={company.id}
                        className="company-dropdown-item"
                        onClick={() => handleCompanySelect(company.name)}
                      >
                        {company.name}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Sidebar;