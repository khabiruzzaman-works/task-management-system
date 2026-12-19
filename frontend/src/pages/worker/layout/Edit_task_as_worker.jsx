import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useTaskCenter } from "../../../context/Task.context.jsx";
import { edit_task_as_worker_controller } from "../controller/edit_task_as_worker.controller.js";
import { useToast } from "../../../context/Notify.context.jsx";
import Loading_screen from "../../../components/pages/Loading_screen.jsx";
import { Priority_tag, Status_tag } from "../../../components/Task_badges.jsx";
import Buttons from "../../../components/buttons/buttons.jsx";

export default function Edit_task_as_worker() {
  let params = useParams();
  const [form, set_form] = useState({});
  const navigate = useNavigate();
  const { notify } = useToast();
  const { tasks, refresh_tasks, task_loading } = useTaskCenter();
  if (task_loading) {
    return <Loading_screen />;
  }
  const the_task = tasks.find(function (task) {
    return task._id === params.task_id;
  });

  if (!the_task) {
    return (
      <div className="w-full flex flex-col">
        <div className="empty empty-error">
          <p className="empty-mark">[!]</p>
          <p className="empty-title">Couldn't find this task.</p>
          <p className="muted">It may have been removed or reassigned.</p>
          <div className="empty-actions">
            <button
              className="btn btn-sm"
              onClick={() => navigate("/worker/dashboard")}
            >
              Back to my tasks
            </button>
          </div>
        </div>
      </div>
    );
  }
  async function submit_handler(e) {
    e.preventDefault();
    const body = { ...form, task_id: params.task_id };
    const result = await edit_task_as_worker_controller(body);
    if (!result.success) {
      return notify(result.message, "error");
    }
    refresh_tasks();
    notify(result.message, "success");
    navigate("/worker");
  }

  function input_handler(e) {
    set_form(function (prev) {
      return { ...prev, [e.target.name]: e.target.value };
    });
  }
  const is_selection_valid = the_task.status === "in_progress";

  return (
    <div className="w-full min-h-screen flex flex-col justify-center items-center gap-2.5">
      <div className="w-[30vw] flex justify-between">
        <Buttons
          variant="secondary"
          size="sm"
          text="Back to panel"
          onClick={function () {
            navigate("/worker/tasks");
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
          <div className="">
            <span className="text-xs text-muted capitalize">manager</span>
            <p className="text-sm text-secondary">{the_task?.manager?.name}</p>
          </div>

        <div className="flex gap-1.5 items-center">
          <div>
            <label className="text-xs text-muted capitalize" htmlFor="status">
              status
            </label>
            <select
              id="status"
              className="py-1.5 cursor-pointer border pr-1 outline-none focus-within::border-primary hover:border-secondary transition"
              name="status"
              disabled={!is_selection_valid}
              value={form.status ?? the_task.status}
              onChange={input_handler}
            >
              <option value={"in_progress"} className="px-1 py-0.5">In Progress (currently)</option>
              <option value={"submitted"} className="px-1 py-0.5">Submit</option>
            </select>
          </div>
        </div>

        <div className="w-full flex justify-between gap-3">
          <Buttons
            variant="secondary"
            text="Cancel"
            onClick={function () {
              navigate("/worker/tasks");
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
