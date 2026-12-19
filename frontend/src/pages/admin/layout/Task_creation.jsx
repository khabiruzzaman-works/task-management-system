import { useState } from "react";
import { task_creation_controller } from "../controller/task_creation.controller.js";
import { useNavigate } from "react-router-dom";
import { useEmployee } from "../../../context/Employee.context.jsx";
import { useTaskCenter } from "../../../context/Task.context.jsx";
import { useToast } from "../../../context/Notify.context.jsx";
import Loading_screen from "../../../components/pages/Loading_screen.jsx";
import Buttons from "../../../components/buttons/buttons.jsx";

export default function Task_creation() {
  const [task_form, set_task_form] = useState({
    title: "",
    description: "",
    priority: "high",
    status: "pending",
    manager_email: "",
  });
  const [submitting, set_submitting] = useState(false);
  const navigate = useNavigate();
  const { notify } = useToast();
  const { employee, employee_loading } = useEmployee();
  const { refresh_tasks, task_loading } = useTaskCenter();

  if (employee_loading || task_loading) {
    return <Loading_screen />;
  }
  const managers = employee.filter(function (user) {
    return user.role === "manager";
  });

  async function submit_handler(e) {
    e.preventDefault();
    set_submitting(true);
    const result = await task_creation_controller(task_form);
    set_submitting(false);
    if (!result.success) {
      return notify(result.message, "error");
    }
    refresh_tasks();
    notify(result.message, "success");
    navigate("/admin");
  }

  function input_handler(e) {
    set_task_form(function (prev) {
      return { ...prev, [e.target.name]: e.target.value };
    });
  }

  return (
    <div className="px-[20vw] flex flex-col gap-2.5 mt-10">
      <div>
        <Buttons
          variant="secondary"
          size="sm"
          text="Back to panel"
          onClick={function () {
            navigate("/admin/tasks");
          }}
        />
      </div>

      <h1 className="text-2xl">Create task</h1>

      <form
        onSubmit={submit_handler}
        className="flex flex-col gap-6 max-w-xl rounded border bg-surface/40 p-6"
      >
        <div className="flex flex-col gap-1.5">
          <label
            className="text-xs uppercase tracking-wide text-muted"
            htmlFor="title"
          >
            title
          </label>
          <input
            id="title"
            className="h-10 w-full rounded border bg-surface px-3 text-base text-secondary transition-colors duration-200 hover:border-muted"
            type="text"
            name="title"
            placeholder="Task title"
            value={task_form.title}
            onChange={input_handler}
            required
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            className="text-xs uppercase tracking-wide text-muted"
            htmlFor="description"
          >
            description
          </label>
          <textarea
            id="description"
            className="w-full resize-y rounded border bg-surface px-3 py-2 text-base text-secondary transition-colors duration-200 hover:border-muted"
            rows={4}
            name="description"
            placeholder="What needs to be done"
            value={task_form.description}
            onChange={input_handler}
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label
              className="text-xs uppercase tracking-wide text-muted"
              htmlFor="priority"
            >
              priority
            </label>
            <select
              id="priority"
              className="h-10 w-full cursor-pointer rounded border bg-surface px-3 text-base text-secondary transition-colors duration-200 hover:border-muted"
              name="priority"
              value={task_form.priority}
              onChange={input_handler}
            >
              <option value="high">high</option>
              <option value="low">low</option>
              <option value="urgent">urgent</option>
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              className="text-xs uppercase tracking-wide text-muted"
              htmlFor="status"
            >
              status
            </label>
            <select
              id="status"
              className="h-10 w-full cursor-pointer rounded border bg-surface px-3 text-base text-secondary transition-colors duration-200 hover:border-muted"
              name="status"
              value={task_form.status}
              onChange={input_handler}
            >
              <option value="pending">pending</option>
            </select>
            <p className="text-xs text-muted">New tasks always start as pending.</p>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            className="text-xs uppercase tracking-wide text-muted"
            htmlFor="manager_email"
          >
            manager
          </label>
          <select
            id="manager_email"
            className="h-10 w-full cursor-pointer rounded border bg-surface px-3 text-base text-secondary transition-colors duration-200 hover:border-muted"
            name="manager_email"
            value={task_form.manager_email}
            onChange={input_handler}
            required
          >
            <option value="">select a manager</option>
            {managers.map(function (manager) {
              return (
                <option key={manager.email} value={manager.email}>
                  {manager.name}
                </option>
              );
            })}
          </select>
          <p className="text-xs text-muted">
            The manager will give this task to one of their workers.
          </p>
        </div>

        <div className="flex justify-end gap-3">
          <Buttons
            variant="secondary"
            text="Cancel"
            onClick={function () {
              navigate("/admin");
            }}
          />
          <Buttons
            type="submit"
            text="Create task"
            load_state={submitting}
            loading="Creating Task"
          />
        </div>
      </form>
    </div>
  );
}
