import { useEffect, useState } from "react";
import AppContext from "./AppContextValue";

const DEMO_USER = {
  name: "Jyotsana Shahu",
  email: "student@gmail.com",
  password: "123456",
  role: "Student",
  course: "BCA Graduate",
  location: "Nagpur, Maharashtra",
  phone: "+91 9876543210",
  dob: "12 Jan 2004",
  skills: ["Java", "React", "SQL", "HTML", "CSS", "JavaScript"],
};

export function AppProvider({ children }) {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("careerbridge_user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("careerbridge_theme") || "light";
  });

  const [applications, setApplications] = useState(() => {
    const saved = localStorage.getItem("careerbridge_applications");
    return saved ? JSON.parse(saved) : [];
  });

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "New Placement Drive",
      message: "TCS is hiring for Backend Developer.",
      type: "drive",
      time: "2 hours ago",
      read: false,
    },
    {
      id: 2,
      title: "Application Update",
      message: "Your Infosys application moved to Assessment.",
      type: "application",
      time: "5 hours ago",
      read: false,
    },
    {
      id: 3,
      title: "Test Reminder",
      message: "Aptitude test is scheduled for 25 Sep 2025.",
      type: "test",
      time: "1 day ago",
      read: true,
    },
    {
      id: 4,
      title: "Interview Scheduled",
      message: "Your interview with Wipro is on 26 Sep 2025.",
      type: "interview",
      time: "1 day ago",
      read: false,
    },
  ]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("careerbridge_theme", theme);
  }, [theme]);

  useEffect(() => {
    if (user) {
      localStorage.setItem("careerbridge_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("careerbridge_user");
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem(
      "careerbridge_applications",
      JSON.stringify(applications)
    );
  }, [applications]);

  const login = (email, password) => {
    if (
      email.trim().toLowerCase() === DEMO_USER.email &&
      password === DEMO_USER.password
    ) {
      setUser(DEMO_USER);
      return {
        success: true,
        message: "Login successful",
      };
    }

    return {
      success: false,
      message: "Invalid email or password",
    };
  };

  const logout = () => {
    localStorage.removeItem("careerbridge_user");
    setUser(null);
  };

  const toggleTheme = () => {
    setTheme((current) => (current === "light" ? "dark" : "light"));
  };

  const applyToCompany = (company) => {
    const alreadyApplied = applications.some(
      (item) => item.companyId === company.id
    );

    if (alreadyApplied) {
      return false;
    }

    const newApplication = {
      id: Date.now(),
      companyId: company.id,
      company: company.name,
      role: company.role,
      appliedDate: new Date().toLocaleDateString("en-GB"),
      status: "Applied",
    };

    setApplications((prev) => [newApplication, ...prev]);

    setNotifications((prev) => [
      {
        id: Date.now(),
        title: "Application Submitted",
        message: `Your application for ${company.name} was submitted.`,
        type: "application",
        time: "Just now",
        read: false,
      },
      ...prev,
    ]);

    return true;
  };

  const markNotificationsRead = () => {
    setNotifications((prev) =>
      prev.map((notification) => ({
        ...notification,
        read: true,
      }))
    );
  };

  const unreadNotifications = notifications.filter(
    (notification) => !notification.read
  ).length;

  return (
    <AppContext.Provider
      value={{
        user,
        theme,
        applications,
        notifications,
        unreadNotifications,
        login,
        logout,
        toggleTheme,
        applyToCompany,
        markNotificationsRead,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}
