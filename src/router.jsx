import { createBrowserRouter } from "react-router";
import Dashboard from "./tugas-8/Dashboard";
import Tentang from "./tugas-8/Tentang";
import Daftar from "./tugas-8/Daftar";
import NotFound from "./tugas-8/NotFound";
import Detail from "./tugas-8/Detail"

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Dashboard />,
  },
  {
    path: "/tentang",
    element: <Tentang />,
  },
  {
    path: "/daftar",
    element: <Daftar />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
  {
    path: "/santri/:id",
    element: <Detail />,
  }
]);
