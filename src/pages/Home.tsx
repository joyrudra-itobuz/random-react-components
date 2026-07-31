import { Link } from "react-router-dom";

const routes = [
  {
    name: "AWS",
    path: "/aws",
  },
  {
    name: "Grains",
    path: "/grains",
  },
  {
    name: "Mac Like",
    path: "/mac-like",
  },
  {
    name: "Music Player",
    path: "/music-player",
  },
  {
    name: "Video Player",
    path: "/video-player",
  },
];

export default function Home() {
  return (
    <div className="flex items-center justify-center h-screen gap-5">
      {routes.map((route) => {
        return (
          <Link
            className="cursor-pointer px-2 py-1 bg-blue-500 text-white rounded-xl hover:brightness-125"
            key={route.path}
            to={route.path}
          >
            {route.name}
          </Link>
        );
      })}
    </div>
  );
}
