import { useAuth } from "../../context/Auth.context.jsx";
import { useTaskCenter } from "../../context/Task.context.jsx";
import Loading_screen from "./Loading_screen.jsx";
import Buttons from "../buttons/buttons.jsx";
import { Link, useNavigate } from "react-router-dom";
import { Priority_tag } from "../Task_badges.jsx";
import { Ban, Circle, CircleCheckBig, CircleDashed, CircleFadingArrowUp, CircleLetterX } from 'lucide-react';

export default function Dashboard({}) {
  const { user, user_loading } = useAuth();
  const { tasks, task_loading } = useTaskCenter();
  const navigate = useNavigate();

  if (task_loading || user_loading) {
    return <Loading_screen />;
  }

  function count(status) {
    return tasks.filter(function (t) {
      return t.status === status;
    }).length;
  }


  const days_array = ["Sunday", "Monday", "Tuesday","Wednusday", "Thursday", "Friday", "Saturday"];
  const months_array = ["January", "February", "March", "April", "May", "June", "July", "August","September", "October", "November", "December"];


  const the_date_time_source = new Date();
  const the_hours = the_date_time_source.getHours()
  let greeting;
  if (6 < the_hours && the_hours < 12)
  { greeting = "Good Morning" }
  else if (12 < the_hours && the_hours < 16)
  { greeting = "Good Afternoon" }
  else
  { greeting = "Good Evening" };

  const date_time_object = {
    the_day: days_array[the_date_time_source.getDay()],
    the_month: months_array[the_date_time_source.getMonth()],
    the_date: the_date_time_source.getDate(),
    the_clock: the_date_time_source.getHours(),
  };

  const quick_decission_tasks = tasks
    .filter(function (t) {
      return t.status === "submitted";
    });

  quick_decission_tasks .sort(function (a, b) {
      return new Date(b.updatedAt) - new Date(a.updatedAt);
    })
    .slice(0, 5);

  const recently_updated_tasks = tasks;

  recently_updated_tasks.sort(function (a, b) {
      return new Date(b.updatedAt) - new Date(a.updatedAt);
    })
    .slice(0, 10);

  const need_to_be_assigned_tasks = tasks
    .filter(function (t) {
      return t.status === "pending";
    })
    .sort(function (a, b) {
      return new Date(b.updatedAt) - new Date(a.updatedAt);
    })
    .slice(0, 3);

  const status_color = {
    pending:"",
    approved:"text-clear",
    submitted:"text-warn",
    in_progress:"text-info",
    rejected:"text-alert",
    canceled:"",
  }

  const status_icons = {
    pending:Circle,
    approved:CircleCheckBig,
    submitted:CircleFadingArrowUp,
    in_progress:CircleDashed,
    rejected:Ban,
    canceled:CircleLetterX,
  }

  function Make_status_icon({ status, size = 14, strokeWidth = 3, className="" }) {
    const Name = status_icons[status]
    return  <Name   size={size} strokeWidth={strokeWidth} className={`${className} ${status_color[status]}`}/>
  }
  const task_pending = count("pending");
  return (
    <>
      <div className="w-full mt-10 px-[20vw]">

        <header className="w-full  ">
          <div className="flex justify-between items-end py-1.5 px-2">
            <h3 className="text-muted text-[10px] uppercase">{`${date_time_object.the_day} . ${date_time_object.the_date} ${date_time_object.the_month}`}</h3>
            <h1 className="text-secondary text-sm capitalize">{`${greeting},${user.name}`}</h1>
          </div>

            <div className="w-full mb-0.5 border-b border-line"></div>
            <div className="w-full mb-0.5 border-b border-line"></div>
        </header>

        <section className="w-full  mb-20 mt-10">
          <div className="text-primary text-4xl text-balance mb-6">
            Everything is waiting for your decissions. <span className="underline mr-3">{task_pending} {Number(task_pending) > 0 ? "tasks" : "task"}</span>
            is sitting on your desk for nothing
          </div>
          <div className="flex gap-3.5 mb-10">
            <div className="flex items-center text-muted"> <Circle size={14} strokeWidth="3"  className="mr-1 text-primary"/> Pending {count("pending") }</div>
            <div className="flex items-center text-muted"> <CircleCheckBig  size={14} strokeWidth="3" className="mr-1  text-primary"/> Approved {count("approved") }</div>
            <div className="flex items-center text-muted"> <CircleFadingArrowUp size={14} strokeWidth="3" className="mr-1 text-primary" /> Submitted {count("submitted")}</div>
            <div className="flex items-center text-muted"> <Ban size={14} strokeWidth="3" className="mr-1 text-primary" /> Rejected {count("rejected")}</div>
            <div className="flex items-center text-muted"> <CircleDashed size={14} strokeWidth="3" className="mr-1  text-primary"/> In Progress {count("in_progress") }</div>
            <div className="flex items-center text-muted"> <CircleLetterX size={14} strokeWidth="3" className="mr-1  text-primary"/> Canceled {count("canceled") }</div>

          </div>{user?.role === "admin" &&
          <div className="flex gap-3.5">
            <Buttons
              text={"create task"}
              onClick={function () {
                navigate(`/${user?.role}/tasks/create`);
              }}
            />
            <Buttons
              variant="secondary"
              text={"register worker"}
              onClick={function () {
                navigate(`/${user?.role}/employees/register`);
              }}
            />
          </div>}
        </section>

        <section className="w-full mb-20 mt-10">
          <div className="text-muted text-xs">recently updated</div>
          <div className="">{recently_updated_tasks.length > 0 ? (recently_updated_tasks.map(function (r) {
            return (

              <Link key={r._id} to={`/${user?.role}/tasks/edit/${r._id}`} className="flex gap-3 justify-between items-center py-2 mb-0.5 hover:bg-hover px-2 ">
                <Make_status_icon status={r.status} className="min-w-max mr-1.5 text-primary" />
                <h3 className="shrink-0 text-secondary text-sm">{r.title}</h3>
                 <div className="flex-1 border-b border-line border-dashed "></div>
                <div className="flex items-center gap-2 ">
                  <span className="text-xs text-secondary">{r?.assigned_to?.name ?? "not assigned yet" }</span>
                  {
                    <Priority_tag priority={r.priority} status={r.status} />
                  }
                </div>
                </Link>

            )}))
            : (<div className="text-lg text-muted"> there is no recent task</div>)}
          </div>
        </section>






      </div>
    </>
  );
}
