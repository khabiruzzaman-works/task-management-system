import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/Auth.context";
import Loading_screen from "./pages/Loading_screen";
import { LayoutDashboard, ListChecks, LogOut, RotateCcwKey, UserGroup } from "lucide-react";

const role_label = {
  admin: "Administrator",
  manager: "Manager",
  worker: "Worker",
};

const link_idle = "text-muted hover:bg-hover hover:text-primary";
const link_active = "bg-hover text-primary border-line";

function Make_status_icon({ status: Name, size = 14, strokeWidth = 3, className="",...handler }) {

  return  <Name   size={size} strokeWidth={strokeWidth} className={`${className}`} {...handler}/>

}


function Side_link({ to, end, icon: Icon, children }) {
  return (
    <NavLink
      to={to}
      end={end}
      className={function ({ isActive }) {
        return ` ${isActive ? link_active : link_idle} flex items-center gap-2  px-3 py-2 text-sm border border-transparent transition-colors duration-200`;
      }}
    >
      {function ({ isActive }) {
        return (
          <>
            {Icon && (
              <Icon
                className={`size-4 shrink-0 text-muted cursor-pointer hover:text-primary ${isActive ? link_active : link_idle}`}
                aria-hidden="true"
              />
            )}
            {children}
          </>
        );
      }}
    </NavLink>
  );
}

export default function Side_bar({ logout_handler }) {
  const { user, user_loading } = useAuth();
  const navigate = useNavigate();
  if (user_loading) {
    return <Loading_screen />;
  }
  const initial = (user?.name || "?").trim().charAt(0);

  return (
    <aside className="bg-surface sticky top-0 flex h-screen w-64 shrink-0 flex-col justify-between border-r border-line ">
      <div className="flex flex-col gap-6 p-4">
        <div className="flex items-center gap-2 px-1 pt-1 font-bold text-primary">
          <h1 className="text-primary font-bold leading-tight">
            Task Management System
          </h1>
        </div>

        <nav className="flex flex-col gap-1" aria-label="Main">
          <Side_link to={`/${user?.role}/dashboard`} icon={LayoutDashboard} end>
            Dashboard
          </Side_link>
          <Side_link to={`/${user?.role}/tasks`} icon={ListChecks } end>
            Tasks
          </Side_link>
          {user?.role !== "worker" && (
            <Side_link to={`/${user?.role}/employees`} icon={UserGroup }>Employees</Side_link>
          )}
        </nav>
      </div>

      <div className="flex gap-3 items-end justify-between border-t border-line p-4">
        <div className="flex items-center gap-3 min-w-0">
          <span
            className="grid size-8 shrink-0 place-items-center rounded border border-line bg-raised text-sm font-bold uppercase text-primary"
            aria-hidden="true"
          >
            {initial}
          </span>
          <div className="flex  min-w-0 flex-col leading-tight">
            <span className="truncate text-sm text-primary">{user?.name}</span>
            <span className="truncate text-xs text-muted">
              {role_label[user?.role] ?? user?.role}
            </span>
          </div>
        </div>


        <div className="flex gap-3.5">
          <Make_status_icon status={LogOut} size={25}  className="text-muted cursor-pointer hover:text-primary" onClick={logout_handler}/>
          <Make_status_icon status={RotateCcwKey} size={25} className="text-muted cursor-pointer hover:text-primary" onClick={function(){navigate(`/${user?.role}/profile/change-password`) }}/>
        </div>


      </div>
    </aside>
  );
}
