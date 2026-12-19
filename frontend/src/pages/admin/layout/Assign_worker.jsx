import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useEmployee } from "../../../context/Employee.context";
import assign_worker_controller from "../controller/assign_worker.controller";
import { useToast } from "../../../context/Notify.context";
import Loading_screen from "../../../components/pages/Loading_screen.jsx";
import Buttons from "../../../components/buttons/buttons.jsx";

export default function Assign_worker() {
  const { employee, employee_loading, refresh_employee } = useEmployee();
  const navigate = useNavigate();
  const { notify } = useToast();
  const [worker_email, set_worker_email] = useState("");
  const [manager_email, set_manager_email] = useState("");
  const [submitting, set_submitting] = useState(false);
  if (employee_loading) {
    return <Loading_screen />;
  }

  async function submit_handler(e) {
    e.preventDefault();
    set_submitting(true);
    const result = await assign_worker_controller(worker_email, manager_email);
    set_submitting(false);
    set_worker_email("");
    set_manager_email("");

    if (!result.success) {
      return notify(result.message, "error");
    }
    notify(result.message, "success");
    refresh_employee();
    navigate("/admin/employees");
  }

  const managers = employee.filter(function (u) {
    return u.role === "manager";
  });
  const workers = employee.filter(function (u) {
    return u.role === "worker" && !u.manager;
  });

  return (
    <div className="px-[20vw] flex flex-col gap-2.5 mt-10">
      <div>
        <Buttons
          variant="secondary"
          size="sm"
          text="Back to panel"
          onClick={function () {
            navigate("/admin/employees", { replace: true });
          }}
        />
      </div>

      <h1 className="text-2xl">Assign worker</h1>

      <form
        onSubmit={submit_handler}
        className="flex flex-col gap-6 max-w-xl rounded border bg-surface/40 p-6"
      >
        <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-4">
          <div className="flex flex-col gap-1.5">
            <label
              className="text-xs uppercase tracking-wide text-muted"
              htmlFor="worker"
            >
              worker
            </label>
            <select
              id="worker"
              className="h-10 w-full cursor-pointer rounded border bg-surface px-3 text-base text-secondary transition-colors duration-200 hover:border-muted"
              value={worker_email}
              onChange={(e) => set_worker_email(e.target.value)}
              required
            >
              <option value="">select a worker</option>
              {workers.map((w) => (
                <option key={w._id} value={w.email}>
                  {w.name}
                </option>
              ))}
            </select>
          </div>

          <span
            className="flex h-10 items-center font-mono text-muted"
            aria-hidden="true"
          >
            [&gt;]
          </span>

          <div className="flex flex-col gap-1.5">
            <label
              className="text-xs uppercase tracking-wide text-muted"
              htmlFor="manager"
            >
              manager
            </label>
            <select
              id="manager"
              className="h-10 w-full cursor-pointer rounded border bg-surface px-3 text-base text-secondary transition-colors duration-200 hover:border-muted"
              value={manager_email}
              onChange={(e) => set_manager_email(e.target.value)}
              required
            >
              <option value="">select a manager</option>
              {managers.map((m) => (
                <option key={m._id} value={m.email}>
                  {m.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {workers.length === 0 && (
          <p className="text-sm text-muted">Every worker already has a manager.</p>
        )}

        <div className="flex justify-end gap-3">
          <Buttons
            type="submit"
            text="Assign"
            load_state={submitting}
            loading="Assigning..."
          />
        </div>
      </form>
    </div>
  );
}
