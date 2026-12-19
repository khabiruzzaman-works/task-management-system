import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useTaskCenter } from "../../../context/Task.context.jsx";
import { useWorker } from "../../../context/Worker.context.jsx";

import { edit_task_as_manager_controller } from "../controller/edit_task_as_manager.controller.js";
import { useToast } from "../../../context/Notify.context.jsx";
import Loading_screen from "../../../components/pages/Loading_screen.jsx";
import { Priority_tag, Status_tag } from "../../../components/Task_badges.jsx";
import Buttons from "../../../components/buttons/buttons.jsx";

export default function Edit_task_as_manager() {
  let params = useParams();
  const [form, set_form] = useState({});
  const navigate = useNavigate();
  const { notify } = useToast();

  const { tasks, refresh_tasks, task_loading } = useTaskCenter();
  const { worker, worker_loading } = useWorker();
  if (task_loading || worker_loading) {
    return <Loading_screen />;
  }
  const the_task = tasks.find(function (task) {
    return task._id === params.task_id;
  });
  if (!the_task) {
    return (
      <main className="page">
        <div className="container container-narrow">
          <div className="empty empty-error">
            <p className="empty-mark">[!]</p>
            <p className="empty-title">Couldn't find this task.</p>
            <p className="muted">It may have been removed or reassigned.</p>
            <div className="empty-actions">
              <button
                className="btn btn-sm"
                onClick={() => navigate("/manager/dashboard")}
              >
                Back to team tasks
              </button>
            </div>
          </div>
        </div>
      </main>
    );
  }

  async function submit_handler(e) {
    e.preventDefault();
    const body = { ...form, task_id: the_task._id };
    const result = await edit_task_as_manager_controller(body);
    if (!result.success) {
      return notify(result.message, "error");
    }
    refresh_tasks();
    notify(result.message, "success");
    navigate("/manager/tasks");
  }

  function input_handler(e) {
    set_form(function (prev) {
      return { ...prev, [e.target.name]: e.target.value };
    });
  }

  const can_change_worker =
    the_task.status === "pending" || the_task.status === "in_progress";

  return (
    <div className="w-full min-h-screen flex flex-col justify-center items-center gap-2.5">
      <div className="w-[30vw] flex justify-between">
        <Buttons
          variant="secondary"
          size="sm"
          text="Back to panel"
          onClick={function () {
            navigate("/manager/tasks");
          }}
        />
            <h1 className="text-2xl">Edit task</h1>
      </div>


      <form onSubmit={submit_handler} className="flex flex-col gap-6 w-[30vw] rounded border bg-surface/40 p-6">
        <div className="flex flex-col gap-5">
          <div className="flex justify-between">
            <Priority_tag priority={the_task?.priority} />
            <Status_tag status={the_task?.status} />
          </div>
          <div>
            <span className="text-xs text-muted capitalize">title</span>
            <h2 className="text-lg">{the_task?.title}</h2>
          </div>
          <div className="">
            <span className="text-xs text-muted capitalize">description</span>
            <p className="text-sm text-secondary">{the_task?.description}</p>
          </div>



          <div className="flex gap-1.5 items-center">
            <label className="text-xs text-muted capitalize" htmlFor="worker_email">
              worker
            </label>
            <select
              id="worker_email"
              onChange={input_handler}
              name="worker_email"
              disabled={!can_change_worker}
              value={form?.worker_email ?? the_task?.assigned_to?.email}
              className="py-1.5 cursor-pointer border pr-1 outline-none focus-within::border-primary hover:border-secondary transition"
            >
              <option value={""} className="px-1 py-0.5"> Select a worker</option>
              {worker.map(function (user) {
                return (
                  <option key={user?.email} value={user?.email} className="px-1 py-0.5">
                    {user?.name}
                  </option>
                );
              })}
            </select>
        </div>


        <div className="w-full flex justify-between gap-3">
          <Buttons
            variant="secondary"
            text="Cancel"
            onClick={function () {
              navigate("/manager/tasks");
            }}
          />
          <Buttons
            type="submit"
            text="Save changes"
            loading="Saving changes"
          />
        </div>
        </div>
      </form>
    </div>
  );
}
