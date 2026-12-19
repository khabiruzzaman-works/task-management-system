import { useWorker } from "../../../context/Worker.context";
import Loading_screen from "../../../components/pages/Loading_screen";
import { useAuth } from "../../../context/Auth.context";
import Buttons from "../../../components/buttons/buttons";
import { useNavigate } from "react-router-dom";

export default function Employees_manager() {
  const { worker, worker_loading, refresh_worker } = useWorker();
  const { user, user_loading } = useAuth();
  const navigate = useNavigate();
  if (worker_loading && user_loading) {
    return <Loading_screen />;
  }
            const team_name = user?.name.split(" ")[0];

  return (
    <>
      <div className=" w-full ">
        <section className="px-[20vw] w-full flex flex-col mt-10">
       <h2 className="text-muted text-lg">Team {team_name}</h2>
        {worker.map(function (wo) {
          return (
          <div key={wo?._id} className="flex items-end justify-between pl-10">
            <div className="flex flex-col gap-0.5">
              <span className="text-sm text-secondary capitalize">
                {wo.name}
              </span>
              <span className="text-muted text-xs">
                {wo.email}
              </span>
            </div>
            <span className="text-muted text-xs">Worker</span>
            {wo?.role === "worker" && (
              <Buttons
                text="Assign Task"
                  style=""
                  size="xs"
                onClick={function () {
                   navigate("/manager/tasks", { replace: true });
                }}
              />
            )}
          </div>

        );
      })}
        </section>
      </div>
    </>
  );
}
