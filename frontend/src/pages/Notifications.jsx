import { useState } from "react";
import {
  Bell,
  CalendarDays,
  ClipboardList,
  Users,
  CheckCheck,
  Trash2,
  Check
} from "lucide-react";

function Notifications() {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "New Event Announcement",
      message: "Drone Cargo Challenge registration is now open.",
      type: "event",
      time: "10 minutes ago",
      isRead: false
    },
    {
      id: 2,
      title: "Task Assigned",
      message: "You have been assigned a new task for Prometeo.",
      type: "task",
      time: "1 hour ago",
      isRead: false
    },
    {
      id: 3,
      title: "Organization Update",
      message: "Robotics Club has updated its organization details.",
      type: "organization",
      time: "Yesterday",
      isRead: true
    },
    {
      id: 4,
      title: "Event Registration",
      message: "Your registration for Hackathon was successful.",
      type: "event",
      time: "2 days ago",
      isRead: true
    }
  ]);

  const [filter, setFilter] = useState("All");

  // Count unread notifications
  const unreadCount = notifications.filter(
    (notification) => !notification.isRead
  ).length;

  // Mark one notification as read
  const markAsRead = (id) => {
    setNotifications((previousNotifications) =>
      previousNotifications.map((notification) =>
        notification.id === id
          ? { ...notification, isRead: true }
          : notification
      )
    );
  };

  // Mark all notifications as read
  const markAllAsRead = () => {
    setNotifications((previousNotifications) =>
      previousNotifications.map((notification) => ({
        ...notification,
        isRead: true
      }))
    );
  };

  // Delete one notification
  const deleteNotification = (id) => {
    setNotifications((previousNotifications) =>
      previousNotifications.filter(
        (notification) => notification.id !== id
      )
    );
  };

  // Clear all notifications
  const clearAll = () => {
    setNotifications([]);
  };

  // Filter notifications
  const filteredNotifications = notifications.filter(
    (notification) => {
      if (filter === "Unread") {
        return !notification.isRead;
      }

      return true;
    }
  );

  // Select icon based on notification type
  const getIcon = (type) => {
    switch (type) {
      case "event":
        return <CalendarDays size={20} />;

      case "task":
        return <ClipboardList size={20} />;

      case "organization":
        return <Users size={20} />;

      default:
        return <Bell size={20} />;
    }
  };

  return (
    <div className="notifications-page">

      {/* PAGE HEADER */}
      <div className="notifications-heading">
        <div>
          <h1>Notifications</h1>
          <p>Stay updated with your campus activities.</p>
        </div>

        <div className="unread-count">
          <Bell size={18} />
          <span>{unreadCount} Unread</span>
        </div>
      </div>

      {/* ACTIONS */}
      <div className="notifications-toolbar">

        <div className="notification-filters">
          <button
            className={filter === "All" ? "filter-btn active" : "filter-btn"}
            onClick={() => setFilter("All")}
          >
            All
          </button>

          <button
            className={filter === "Unread" ? "filter-btn active" : "filter-btn"}
            onClick={() => setFilter("Unread")}
          >
            Unread
          </button>
        </div>

        <div className="notification-actions">
          <button onClick={markAllAsRead}>
            <CheckCheck size={16} />
            Mark all as read
          </button>

          <button onClick={clearAll} className="clear-btn">
            <Trash2 size={16} />
            Clear all
          </button>
        </div>

      </div>

      {/* NOTIFICATION LIST */}
      <div className="notifications-list">

        {filteredNotifications.length > 0 ? (

          filteredNotifications.map((notification) => (

            <div
              className={`notification-card ${
                !notification.isRead ? "unread" : ""
              }`}
              key={notification.id}
            >

              <div className={`notification-icon ${notification.type}`}>
                {getIcon(notification.type)}
              </div>

              <div className="notification-content">

                <div className="notification-title">
                  <h3>{notification.title}</h3>

                  {!notification.isRead && (
                    <span className="unread-dot"></span>
                  )}
                </div>

                <p>{notification.message}</p>

                <span className="notification-time">
                  {notification.time}
                </span>

              </div>

              <div className="notification-buttons">

                {!notification.isRead && (
                  <button
                    title="Mark as read"
                    onClick={() => markAsRead(notification.id)}
                  >
                    <Check size={18} />
                  </button>
                )}

                <button
                  title="Delete notification"
                  onClick={() => deleteNotification(notification.id)}
                >
                  <Trash2 size={18} />
                </button>

              </div>

            </div>

          ))

        ) : (

          <div className="empty-notifications">
            <Bell size={35} />
            <h3>No notifications found</h3>
            <p>You're all caught up!</p>
          </div>

        )}

      </div>

    </div>
  );
}

export default Notifications;