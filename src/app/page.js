import Navbar from "./components/Navbar";
import { Home } from "lucide-react";
import ProfileCard from "./components/ProfileCard";
export default function HomePage() {
  return (
    <>
      <Navbar />
      <div
        className="centered-container bg-white min-h-screen flex flex-col items-center justify-center"
      >
        <ProfileCard />
      </div>
    </>
  );
}


