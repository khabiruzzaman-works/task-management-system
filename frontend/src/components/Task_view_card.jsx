import { useNavigate } from "react-router-dom";
import { Priority_tag, Status_tag } from "./Task_badges.jsx";

export default function Task_view_card({ task}) {
  const navigate = useNavigate();

  return (
    <article className={"w-full  flex flex-col gap-3.5 px-2 py-1"}>
      <div className="flex justify-between">
        <Priority_tag priority={task.priority} status={task.status} className="text-sm" />
        <Status_tag status={task.status} className={"text-sm "}/>
      </div>

      <div className="flex flex-col gap-1.5">
        <h2 className="text-lg">{task?.title}</h2>
        <p className="text-sm">{task?.description}</p>
      </div>

      <div className="flex justify-between items-end">
        <div className="flex gap-1.5 text-muted text-xs">
            <span className="">Last updated at</span>
            <span className="text-secondary font-bold">7.08 pm</span>
        </div>
        <div>
          <div className="flex gap-1 capitalize text-muted text-xs">
            <span>Manager:</span>
             <span className="text-secondary font-bold">{task?.manager?.name}</span>
          </div>

          <div className="flex gap-1 capitalize text-muted text-xs">
            <span>Worker:</span>
             <span className="text-secondary font-bold">{task?.assigned_to?.name ?? "Not assigned yet"}</span>
          </div>
        </div>
      </div>

    </article>
  );
}
