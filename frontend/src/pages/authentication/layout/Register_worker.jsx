import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { register_worker_controller } from "../controller/register.controller.js";
import { useEmployee } from "../../../context/Employee.context.jsx";
import { useToast } from "../../../context/Notify.context.jsx";
import Buttons from "../../../components/buttons/buttons.jsx";

export default function Register_worker() {
  const navigate = useNavigate();
  const { notify } = useToast();
  const [form, set_form] = useState({ name: "", email: "", password: "" });
  const { refresh_employee } = useEmployee();

  function input_handler(e) {
    set_form(function (prev) {
      return { ...prev, [e.target.name]: e.target.value };
    });
  }

  async function form_handler(e) {
    e.preventDefault();
    const result = await register_worker_controller(form);
    if (!result.success) {
      return notify(result.message, "error");
    }
    refresh_employee();
    notify(result.message, "success");
    navigate("/admin/employees");
  }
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

      <h1 className="text-2xl">Register worker</h1>

      <form
        onSubmit={form_handler}
        className="flex flex-col gap-6 max-w-xl rounded border bg-surface/40 p-6"
      >
        <div className="flex flex-col gap-1.5">
          <label
            className="text-xs uppercase tracking-wide text-muted"
            htmlFor="name"
          >
            worker's name
          </label>
          <input
            id="name"
            className="h-10 w-full rounded border bg-surface px-3 text-base text-secondary transition-colors duration-200 hover:border-muted"
            type="text"
            name="name"
            placeholder="Worker's name"
            value={form.name}
            onChange={input_handler}
            required
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            className="text-xs uppercase tracking-wide text-muted"
            htmlFor="email"
          >
            worker's email
          </label>
          <input
            id="email"
            className="h-10 w-full rounded border bg-surface px-3 text-base text-secondary transition-colors duration-200 hover:border-muted"
            type="email"
            name="email"
            placeholder="*****@khabiruzzaman.xyz"
            value={form.email}
            onChange={input_handler}
            required
          />
          <p className="text-xs text-muted">
            Only emails on your organisation's domain can log in.
          </p>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            className="text-xs uppercase tracking-wide text-muted"
            htmlFor="password"
          >
            password
          </label>
          <input
            id="password"
            className="h-10 w-full rounded border bg-surface px-3 text-base text-secondary transition-colors duration-200 hover:border-muted"
            type="password"
            name="password"
            placeholder="••••••••"
            value={form.password}
            onChange={input_handler}
            required
          />
        </div>

        <div className="flex justify-end gap-3">
          <Buttons
            variant="secondary"
            text="Cancel"
            onClick={function () {
              navigate("/admin/employees");
            }}
          />
          <Buttons type="submit" text="Register worker" />
        </div>
      </form>
    </div>

  );
}
