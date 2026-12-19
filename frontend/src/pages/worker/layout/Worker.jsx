import { Outlet } from "react-router-dom";
export default function Worker() {
  return (
    <>
        <main className="w-full">
          <Outlet />
        </main>
    </>
  );
}
