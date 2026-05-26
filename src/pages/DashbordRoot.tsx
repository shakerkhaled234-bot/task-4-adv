import { useEffect } from "react"
import { Outlet, useNavigate, NavLink } from "react-router-dom"
import "./Dashboard.css" // استدعاء ملف التنسيق الجديد

const DashbordRoot = () => {
  const navigate = useNavigate();

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      navigate("/");
    }
  }, [navigate]); 

  const logout = () => {
    if (localStorage.getItem("token")) {
      fetch("https://dashboard-i552.onrender.com/api/logout" , {
        method: "POST",
        headers : {
          "Authorization": localStorage.getItem("token") || "",
          "accept": "application/json"
        }
      })
      .then(res => res.json())
      .then(res => {
        console.log(res);
        localStorage.removeItem("token");
        navigate("/");
      })
      .catch(err => console.log(err))
    }
  }

  return (
    <div className="dashboard-container">
      {/* القائمة الجانبية اليسرى - Sidebar */}
      <aside className="sidebar">
        {/* الشعار العلوي */}
        <div className="sidebar-logo">
          focal<span>X</span>
        </div>

        {/* معلومات المستخدم الحالي */}
        <div className="user-profile">
          <div className="profile-avatar">
            {/* يمكنك استبدال الصورة برابط ديناميكي مستقبلاً */}
      
          </div>
          <h3 className="user-name">Khaled Shaker</h3>
        </div>

        {/* قائمة التنقل والروابط */}
        <nav className="sidebar-nav">
          <NavLink to="/dashboard/products" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
            <span className="nav-icon"></span> Products
          </NavLink>
          <NavLink to="/dashboard/favorites" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
            <span className="nav-icon"></span> Favorites
          </NavLink>
          <NavLink to="/dashboard/order-list" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
            <span className="nav-icon"></span> order list
          </NavLink>
        </nav>

        {/* زر تسجيل الخروج في الأسفل */}
        <div className="sidebar-footer">
          <button onClick={logout} className="logout-btn">
            Logout 
            <span className="logout-icon">↪</span>
          </button>
        </div>
      </aside>

      {/* المحتوى الرئيسي الأيمن (تُعرض بداخله المنتجات والصفحات الأخرى) */}
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  )
}

export default DashbordRoot;