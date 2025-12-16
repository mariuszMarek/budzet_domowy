import { Link } from "react-router-dom";

export default function LeftSideBar({ routes }) {
  return (
    <ul className='flex flex-col bg-gray-100 border border-gray-200 p-6 pr-8 justify-start shadow-md w-max'>
      {routes.map((route) => (
        <li className='text-center rounded-lg text-gray-700 font-medium pb-1 pt-1' key={route.id}>
          <Link
            to={route.path}
            className='flex hover:bg-emerald-500 rounded-lg transition-colors font-medium px-6 py-6 w-full duration-400'
          >
            {route.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
