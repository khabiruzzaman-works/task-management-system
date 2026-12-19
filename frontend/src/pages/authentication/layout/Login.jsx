import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login_controller } from "../controller/login.controller.js";
import { useAuth } from "../../../context/Auth.context.jsx";
import { useToast } from "../../../context/Notify.context.jsx";
import Loading_screen from "../../../components/pages/Loading_screen.jsx";
import Buttons from "../../../components/buttons/buttons.jsx";

export default function Login() {
  const navigate = useNavigate();
  const [worker, set_worker] = useState({ email: "", password: "" });

  const { set_user, set_access_token_globally, user_loading } = useAuth();
  const { notify } = useToast();

  function input_handler(e) {
    set_worker(function (prev) {
      return { ...prev, [e.target.name]: e.target.value };
    });
  }
  if (user_loading) {
    return <Loading_screen />;
  }

  async function form_handler(e) {
    e.preventDefault();
    const result = await login_controller(worker);
    if (!result.success) {
      return notify(result.message, "error");
    }

    set_user(result.data.user);
    set_access_token_globally(result.data.accessToken);

    if (result.data.user?.role === "admin") {
      navigate("/admin");
    } else if (result.data.user?.role === "manager") {
      navigate("/manager");
    } else {
      navigate("/worker");
    }
  }
  return (
    <main className="w-full min-h-screen bg-canvas flex justify-center items-center">


      <section className="w-full max-w-[25vw]">
        <div className="flex flex-col gap-10">
          <div>
            <h1 className="text-2xl text-primary capitalize">Log in</h1>
            <p className="text-secondary text-lg">Log in to continue.</p>
          </div>

          <form onSubmit={form_handler} className="w-full flex flex-col justify-center items-center">
            <div className="w-full flex flex-col gap-5">
              <div className="w-full flex flex-col gap-0.5">
                <label className="text-xs text-muted capitalize" htmlFor="email">
                  email
                </label>
                <input
                  id="email"
                  className="text-primary outline-none border px-1.5 py-1 placeholder:text-muted/40 focus:border-primary transition"
                  type="email"
                  name="email"
                  placeholder="*****@khabiruzzaman.xyz"
                  value={worker.email}
                  onChange={input_handler}
                  required
                />
              </div>

              <div className="w-full flex flex-col gap-0.5">
                <label className="text-xs text-muted capitalize" htmlFor="password">
                  password
                </label>
                <input
                  id="password"
                  className="text-primary outline-none border px-1.5 py-1 placeholder:text-muted/40 focus:border-primary transition"
                  type="password"
                  name="password"
                  placeholder="••••••••"
                  value={worker.password}
                  onChange={input_handler}
                  required
                />
              </div>
            </div>

            <div className="w-full flex justify-end mt-5">
              <Buttons
               type="submit"
               variant="primary"
               text={"Log In"}
               loading="Loggin..."
             />
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}
