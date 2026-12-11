import { Outlet } from "react-router-dom";

export default function Admin() {
  return (
    <>
      <main className="min-h-screen w-full">
        <Outlet />
      </main>
    </>
  );
}
