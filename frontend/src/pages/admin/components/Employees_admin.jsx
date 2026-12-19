import { useState } from "react";
import { useAuth } from "../../../context/Auth.context";
import { useEmployee } from "../../../context/Employee.context";
import { useToast } from "../../../context/Notify.context";
import promotion_controller from "../controller/promotion.controller";
import demotion_controller from "../controller/demotion.controller";
import Buttons from "../../../components/buttons/buttons";
import { Navigate, useNavigate } from "react-router-dom";
import Loading_screen from "../../../components/pages/Loading_screen";

export default function Employees_admin() {
  const { user, user_loading } = useAuth();
  const { employee, employee_loading, refresh_employee } = useEmployee();
  const { notify } = useToast();
  const navigate = useNavigate();
  const [submitting_email, set_submitting_email] = useState(null);
  if (user_loading || employee_loading) {
    return <Loading_screen />;
  }
  const workers = employee.filter(function (w) {
    return w.role === "worker";
  });
  const managers = employee.filter(function (w) {
    return w.role === "manager";
  });

  const teams_with_manager = managers.map(function (m) {
    return {manager: m,
      members: workers.filter(function (w) {
      return  String(w.manager) === String(m._id);
      })}
  })
  const managers_with_teams = teams_with_manager.filter(function (t) {
   return  t.members.length > 0;
  })
  const managers_without_teams = teams_with_manager.filter(function (t) {
    return t.members.length === 0;
  })
  const worker_witout_manager = workers.filter(function (w) {
  return   !w.manager;
  })

  async function promote_handler(email) {
    set_submitting_email(email);
    const result = await promotion_controller(email);
    set_submitting_email(null);

    if (!result.success) {
      return notify(result.message, "error");
    }
    refresh_employee();
    notify(result.message, "success");
  }
  async function demote_handler(email) {
    set_submitting_email(email);
    const result = await demotion_controller(email);
    set_submitting_email(null);

    if (!result.success) {
      return notify(result.message, "error");
    }
    await refresh_employee();
    notify(result.message, "success");
  }

  return (

      <div className="px-[20vw] w-full flex flex-col gap-10 mt-10">

      <section className="flex justify-between">
        <div>
          <h1 className="text-2xl">Employees</h1>
        </div>

        <div className="flex gap-3 justify-end">
          <Buttons
            size="sm"
            text={"Register worker"}
            onClick={function () {
              navigate("/admin/employees/register", { replace: true });
            }}
          />
          <Buttons
            variant="secondary"
            size="sm"
            text={"Assign worker"}
            onClick={function () {
              navigate("/admin/employees/assign-worker", { replace: true });
            }}
          />
        </div>
      </section>


      <section className="flex flex-col gap-3">
        <div className="flex gap-3.5">
         <span className="text-xs text-muted px-1.5 py-1 hover:bg-hover hover:text-primary">Managers</span>
         <span className="text-xs text-muted px-1.5 py-1 hover:bg-hover hover:text-primary">Workers</span>
        </div>
        <div className="w-full">
         <input type="text" value={"searches"} name="searches" className=" w-full border px-1 py-1 outline-none" />
        </div>
      </section>

        <section className="flex flex-col gap-10 overflow-y-auto scrollbar-none max-h-[80vh]">
          {employee.length === 0 && (
            <>
              <div className="w-full min-h-screen flex justify-items-center justify-center">
                <span className="text-primary text-xl"> No employee</span>
              </div>
            </>
          )}

          {managers_with_teams.map(function (mt) {
            const team_name = mt.manager?.name.split(" ")[0];
            return (

                <div key={mt.manager._id} className="flex flex-col gap-2.5">
                  <h2 className="text-muted text-lg">Team {team_name}</h2>
                  <div className="flex justify-between pl-5">
                    <div className="flex flex-col gap-0.5">
                      <span className="text-sm text-secondary capitalize">
                        {mt.manager.name}
                      </span>
                      <span className="text-muted text-xs">
                        {mt.manager?.email}
                      </span>
                    </div>
                    <span className="text-muted text-xs">Manager</span>
                    {mt.manager?.role === "manager" && (
                      <Buttons
                        text="Demote"
                      style=""
                      size="xs"
                        load_state={submitting_email === mt.manager?.email}
                        disabled={
                          submitting_email === mt.manager?.email ||
                          mt.manager?.role === "worker"
                        }
                        loading="Demoting"
                        onClick={function () {
                          demote_handler(mt.manager?.email);
                        }}
                      />
                    )}
                  </div>
                  <div className="flex flex-col gap-5">
                    {mt.members.map(function (mtm) {
                      return (
                        <div key={mtm._id} className="flex justify-between pl-10">
                          <div className="flex flex-col gap-0.5">
                            <span className="text-sm text-secondary capitalize">
                              {mtm.name}
                            </span>
                            <span className="text-muted text-xs">
                              {mtm.email}
                            </span>
                          </div>
                          <span className="text-muted text-xs">Worker</span>
                          {mtm?.role === "worker" && (
                            <Buttons
                              text="Promote"
                              style=""
                              size="xs"
                              load_state={submitting_email === mtm?.email}
                              disabled={
                                submitting_email === mtm?.email ||
                                mtm?.role === "manager"
                              }
                              loading="Promoting"
                              onClick={function () {
                                promote_handler(mtm?.email);
                              }}
                            />
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

            )})}


        {managers_without_teams.map(function (m) {
          return (
            <>
              <div>
                <h2 className="text-muted text-lg">No Team</h2>
                <div className="flex justify-between">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-sm text-secondary capitalize">
                      {m.manager.name}
                    </span>
                    <span className="text-muted text-xs">
                      {m.manager?.email}
                    </span>
                  </div>
                  <span className="text-muted text-xs">Manager</span>
                  {m.manager?.role === "manager" && (
                    <Buttons
                      text="Demote"
                      style=""
                      size="xs"
                      load_state={submitting_email === m.manager?.email}
                      disabled={
                        submitting_email === m.manager?.email ||
                        m.manager?.role === "worker"
                      }
                      loading="Demoting"
                      onClick={function () {
                        demote_handler(m.manager?.email);
                      }}
                    />
                  )}
                </div>
              </div>
            </>
          );
        })}

        {worker_witout_manager.map(function (m) {
          return (

              <div key={m._id}>
                <h2 className="text-muted text-lg">No Team</h2>
                <div className="flex justify-between">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-sm text-secondary capitalize">
                      {m?.name}
                    </span>
                    <span className="text-muted text-xs">{m?.email}</span>
                  </div>
                  <span className="text-muted text-xs">Worker</span>
                  {m?.role === "worker" && (
                    <Buttons
                      text="Promote"
                    style=""
                    size="xs"
                      load_state={submitting_email === m?.email}
                      disabled={
                        submitting_email === m?.email || m?.role === "manager"
                      }
                      loading="Promoting"
                      onClick={function () {
                        promote_handler(m?.email);
                      }}
                    />
                  )}
                </div>
              </div>

          );
        })}


      </section>
    </div>
  );
}
