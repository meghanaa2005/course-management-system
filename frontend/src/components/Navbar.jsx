
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

function Navbar() {
    const navigate = useNavigate();

    const [academicYear, setAcademicYear] = useState("2025-2026");
    const [notificationsOpen, setNotificationsOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);

    const notificationRef = useRef(null);
    const profileRef = useRef(null);

    // Sample notifications for the UI.
    // These are not yet connected to real backend events.
    const [notifications, setNotifications] = useState([
        {
            id: 1,
            title: "Welcome to EduManage",
            message: "Your academic management dashboard is ready.",
            time: "System message",
            read: false
        },
        {
            id: 2,
            title: "Student Management",
            message: "You can manage student records from the Students page.",
            time: "System message",
            read: false
        },
        {
            id: 3,
            title: "Course Management",
            message: "Check your courses and learning resources.",
            time: "System message",
            read: false
        }
    ]);

    const unreadCount = notifications.filter(
        (notification) => !notification.read
    ).length;

    useEffect(() => {
        const loadAcademicYear = () => {
            const savedSettings = localStorage.getItem("scmSettings");

            if (savedSettings) {
                try {
                    const settings = JSON.parse(savedSettings);
                    setAcademicYear(settings.academicYear || "2025-2026");
                } catch (error) {
                    console.error("Failed to load academic year:", error);
                }
            }
        };

        loadAcademicYear();

        window.addEventListener("scmSettingsUpdated", loadAcademicYear);

        return () => {
            window.removeEventListener(
                "scmSettingsUpdated",
                loadAcademicYear
            );
        };
    }, []);

    // Close menus when clicking outside them
    useEffect(() => {
        const handleOutsideClick = (event) => {
            if (
                notificationRef.current &&
                !notificationRef.current.contains(event.target)
            ) {
                setNotificationsOpen(false);
            }

            if (
                profileRef.current &&
                !profileRef.current.contains(event.target)
            ) {
                setProfileOpen(false);
            }
        };

        document.addEventListener("mousedown", handleOutsideClick);

        return () => {
            document.removeEventListener("mousedown", handleOutsideClick);
        };
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/");
    };

    const openSettings = () => {
        setProfileOpen(false);
        navigate("/settings");
    };

    const markAllAsRead = () => {
        setNotifications((previous) =>
            previous.map((notification) => ({
                ...notification,
                read: true
            }))
        );
    };

    const markAsRead = (id) => {
        setNotifications((previous) =>
            previous.map((notification) =>
                notification.id === id
                    ? { ...notification, read: true }
                    : notification
            )
        );
    };

    return (
        <nav className="navbar">
            <div className="navbar-left">
                <span className="academic-year">
                    Academic Year <strong>{academicYear}</strong>
                </span>
            </div>

            <div className="navbar-right">
                {/* Notifications */}
                <div className="navbar-menu-wrapper" ref={notificationRef}>
                    <button
                        type="button"
                        className={`notification-trigger ${
                            notificationsOpen ? "menu-active" : ""
                        }`}
                        aria-label="Notifications"
                        aria-expanded={notificationsOpen}
                        onClick={() => {
                            setNotificationsOpen((open) => !open);
                            setProfileOpen(false);
                        }}
                    >
                        <span className="notification-bell">🔔</span>

                        {unreadCount > 0 && (
                            <span className="notification-count">
                                {unreadCount}
                            </span>
                        )}
                    </button>

                    {notificationsOpen && (
                        <div className="navbar-dropdown notification-panel">
                            <div className="notification-panel-header">
                                <div>
                                    <h3>Notifications</h3>
                                    <p>
                                        {unreadCount === 0
                                            ? "You're all caught up"
                                            : `${unreadCount} unread`}
                                    </p>
                                </div>

                                {unreadCount > 0 && (
                                    <button
                                        type="button"
                                        className="mark-read-btn"
                                        onClick={markAllAsRead}
                                    >
                                        Mark all read
                                    </button>
                                )}
                            </div>

                            <div className="notification-list">
                                {notifications.map((notification) => (
                                    <button
                                        type="button"
                                        key={notification.id}
                                        className={`notification-item ${
                                            notification.read ? "read" : "unread"
                                        }`}
                                        onClick={() =>
                                            markAsRead(notification.id)
                                        }
                                    >
                                        <span className="notification-dot">
                                            {notification.read ? "✓" : "●"}
                                        </span>

                                        <span className="notification-text">
                                            <strong>
                                                {notification.title}
                                            </strong>
                                            <span>{notification.message}</span>
                                            <small>{notification.time}</small>
                                        </span>
                                    </button>
                                ))}
                            </div>

                            <div className="notification-panel-footer">
                                Sample notifications · Not connected to live events
                            </div>
                        </div>
                    )}
                </div>

                {/* Administrator profile */}
                <div className="navbar-menu-wrapper" ref={profileRef}>
                    <button
                        type="button"
                        className={`admin-profile profile-trigger ${
                            profileOpen ? "menu-active" : ""
                        }`}
                        aria-expanded={profileOpen}
                        onClick={() => {
                            setProfileOpen((open) => !open);
                            setNotificationsOpen(false);
                        }}
                    >
                        <span className="admin-avatar">AD</span>

                        <span className="admin-info">
                            <strong>Admin</strong>
                            <span>Administrator</span>
                        </span>

                        <span className="dropdown-arrow">
                            {profileOpen ? "⌃" : "⌄"}
                        </span>
                    </button>

                    {profileOpen && (
                        <div className="navbar-dropdown profile-dropdown">
                            <div className="profile-dropdown-heading">
                                <div className="admin-avatar">AD</div>
                                <div>
                                    <strong>Administrator</strong>
                                    <span>Academic Portal</span>
                                </div>
                            </div>

                            <div className="profile-dropdown-divider" />

                            <button
                                type="button"
                                className="profile-menu-item"
                                onClick={openSettings}
                            >
                                <span>⚙️</span>
                                Settings
                                <span className="menu-item-arrow">→</span>
                            </button>

                            <button
                                type="button"
                                className="profile-menu-item logout-menu-item"
                                onClick={handleLogout}
                            >
                                <span>↪</span>
                                Logout
                            </button>
                        </div>
                    )}
                </div>

                <button
                    type="button"
                    className="logout-btn"
                    onClick={handleLogout}
                >
                    Logout
                </button>
            </div>
        </nav>
    );
}

export default Navbar;