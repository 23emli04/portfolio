import { Home, Menu } from "lucide-react";
export default function Navbar() {
  return (
    <div className="navbar bg-white/90 px-4 py-2 shadow-md fixed top-0 left-0 right-0 z-50 backdrop-blur-md items-center">

      <div className="flex-1">
        <a className="btn btn-ghost normal-case text-xl flex items-center gap-2">
         Emil Lindström Moffatt
        </a>
      </div>
      <div className="flex-none">
        <button className="btn btn-square btn-ghost lg:hidden">
          <Menu className="w-6 h-8" />
        </button>
        <div className="lg:flex gap-2 justify-items-center">
          <a className="btn border-2 ">Home</a>
          <a href="/about" className="btn hover:scale-150">About</a>
          <a className="btn ">Contact</a>
          <a className="btn">Projekt</a>
        </div>
      </div>
    </div>
  );
}
