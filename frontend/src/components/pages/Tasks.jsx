import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/Auth.context";
import { useTaskCenter } from "../../context/Task.context";
import Buttons from "../buttons/buttons";
import Task_view_card from "../Task_view_card";
import Loading_screen from "./Loading_screen";
import { Ban, Circle, CircleCheckBig, CircleDashed, CircleFadingArrowUp, CircleLetterX, CirclePile, ListFilter } from "lucide-react";

export default function Tasks() {
  const { user, user_loading } = useAuth();
  const { tasks, task_loading } = useTaskCenter();
  const navigate = useNavigate();
  if (user_loading || task_loading) {
    return <Loading_screen />;
  }

  function count(status) {
    return tasks.filter(function (t) {
      return t.status === status;
    }).length;
  }
  return (


    <>

      <div className="px-[20vw] flex flex-col gap-2.5 mt-10">

      <section className="  flex justify-between items-end mb-10">
        <div>
          <h1 className="text-2xl">Task</h1>
        </div>

        {user?.role === "admin" && (
          <div className="flex justify-end py-2">
              <Buttons
                size="sm"
              text={"Create task"}
              onClick={function () {
                navigate("/admin/tasks/create");
              }}
            />
          </div>
        )}
      </section>

      <section className=" flex flex-col gap-3.5 mb-5 ">
        <div className="flex justify-between">
          <div className="flex items-center text-sm text-muted"> <CirclePile size={14} strokeWidth="3"  className="mr-1"/> All<span className="text-primary ml-1">{tasks.length}</span></div>
          <div className="flex items-center text-sm text-muted"> <Circle size={14} strokeWidth="3"  className="mr-1"/> Pending<span className="text-primary ml-1">{count("pending")}</span></div>
          <div className="flex items-center text-sm text-muted"> <CircleCheckBig  size={14} strokeWidth="3" className="mr-1 "/> Approved<span className="text-primary ml-1">{count("approved")}</span></div>
          <div className="flex items-center text-sm text-muted"> <CircleFadingArrowUp size={14} strokeWidth="3" className="mr-1" /> Submitted<span className="text-primary ml-1">{count("submitted")}</span></div>
          <div className="flex items-center text-sm text-muted"> <Ban size={14} strokeWidth="3" className="mr-1" /> Rejected<span className="text-primary ml-1">{count("rejected")}</span></div>
          <div className="flex items-center text-sm text-muted"> <CircleDashed size={14} strokeWidth="3" className="mr-1 "/> In Progress<span className="text-primary ml-1">{count("in_progress")}</span></div>
          <div className="flex items-center text-sm text-muted"> <CircleLetterX size={14} strokeWidth="3" className="mr-1 "/> Canceled<span className="text-primary ml-1">{count("canceled")}</span></div>
        </div>

        <div className="w-full">
         <input type="text" value={"searches"} name="searches" className=" w-full border px-1 py-1 outline-none" />
        </div>

      </section>

          <div className="flex justify-between mb-2.5">
            <div className="flex items-end gap-1 text-[10px] text-muted">
              <span>By update</span>
              <span><ListFilter size={14} className="shrink-0" /></span>
            </div>
            <div  className="flex items-end gap-1 text-[10px] text-muted">
              <span>By priority</span>
              <span ><ListFilter size={14} className="shrink-0"/></span>
            </div>
          </div>
        <section className=" flex flex-col overflow-y-auto scrollbar-none snap-mandatory snap-always  max-h-[70vh] ">
        {tasks.length === 0 && (
          <div className="empty">
            <p className="empty-mark">[ ]</p>
            <p className="empty-title">No tasks yet.</p>
            <p className="muted">No Task</p>
          </div>
        )}

        {tasks.length > 0 && (
          <div className="flex flex-col gap-3">
            {tasks.map(function (task) {
              return (
                <Link
                  key={task._id}
                  to={`/${user?.role}/tasks/edit/${task._id}`}
                  className="block w-full hover:bg-hover border-b px-3"
                >
                  <Task_view_card task={task} />
                </Link>
              );
            })}
          </div>
        )}
      </section>

      </div>
    </>
  );
}
