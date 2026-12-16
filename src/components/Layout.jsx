import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import "../styles/Layout.css";
import { Outlet } from "react-router-dom";

function Layout() {
  return (
    <div className="app-layout">

      <Navbar />

      <div className="layout-body">

        <Sidebar />

        <main className="main-content">
          <Outlet />
        </main>

      </div>

    </div>
  );
}

export default Layout;