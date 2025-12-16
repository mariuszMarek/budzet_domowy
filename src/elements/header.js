import { useLocation } from "react-router-dom";
import { APP_ROUTES } from "../config/navigation";

export default function Naglowek() {  
  const location = useLocation();
  const currentPath = location.pathname.replace("/", "");
  const activeRoute = APP_ROUTES.find(route => route.path === currentPath);
  
  const aktualnaStrona = activeRoute ? activeRoute.title : "Strona główna";

  return <h1 className="text-center text-4xl font-semibold m-2 p-2">{aktualnaStrona}</h1>;
}
