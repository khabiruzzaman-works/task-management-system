import { Link, useNavigate, useSearchParams } from "react-router-dom";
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
  const [searchParams, setSearchParams] = useSearchParams();
  const searched = searchParams.get("q") || "";
  if (user_loading || task_loading) {
    return <Loading_screen />;
  }

  function count(status) {
    return tasks.filter(function (t) {
      return t.status === status;
    }).length;
  }

  function search_handler(e) {
    const search_val = e.target.value;
    setSearchParams(function (prev) {
      const newUrl = new URLSearchParams(prev);
      if (search_val) { newUrl.set("q", search_val) } else {

      newUrl.delete("q");
      }
      console.log(newUrl)
      return newUrl;

    }, { replace: true });

  }

 const  search_filtered = tasks.filter(function (t) {
    return  t.title.trim().toLowerCase().includes(searched.trim()) || t.description.trim().toLowerCase().includes(searched.trim());
  })

  const presentable_tasks = searched === "" ? tasks : search_filtered;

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
         <input type="text" onChange={search_handler} name="searches" className=" w-full border px-1 py-1 outline-none" />
        </div>

      </section>

          <div className="flex justify-between mb-2.5">
            <div className="flex items-end gap-1 text-[10px] text-muted hover:text-primary cursor-pointer transition">
              <span>By update</span>
              <span><ListFilter size={14} className="shrink-0 " /></span>
            </div>
            <div  className="flex items-end gap-1 text-[10px] text-muted hover:text-primary cursor-pointer transition">
              <span>By priority</span>
              <span ><ListFilter size={14} className="shrink-0"/></span>
            </div>
          </div>
        <section className=" flex flex-col overflow-y-auto scrollbar-none snap-mandatory snap-always  max-h-[70vh] ">
        {tasks.length === 0 && (
          <div className="w-full min-h-[20vh] bg-surface justify-center items-center flex flex-col gap-1.5">
            <p className="text-primary text-2xl">No tasks yet.</p>
            <p className="text-sm text-muted">No Task</p>
          </div>
        )}
        { presentable_tasks.length === 0 && (
          <div className="w-full min-h-[20vh] bg-surface justify-center items-center flex flex-col gap-1.5">
            <p className="text-primary text-2xl">No tasks yet.</p>
            <p className="text-sm text-muted">No Task</p>
          </div>
        )}

       { tasks.length > 0 && (
          <div className="flex flex-col gap-3">
            {presentable_tasks.map(function (task) {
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
       )
        }
      </section>

      </div>
    </>
  );
}
