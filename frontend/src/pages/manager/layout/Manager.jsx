import { Outlet } from "react-router-dom";
export default function Manager() {
  return (
    <>
        <main className="w-full">
          <Outlet />
        </main>
    </>
  );
}
