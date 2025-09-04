import Navbar from "./components/Navbar";
import { Home } from "lucide-react";
import ProfileCard from "./components/ProfileCard";
import PreviousExperienceCards from "./components/PreviousExperienceCards";
export default function HomePage() {
  return (
    <>
      <Navbar />
      <div className="bg-white min-h-screen flex flex-col items-center">
        <section className="flex flex-col items-center justify-center mt-32 mb-10">
          <ProfileCard />
        </section>

        <div className="divider w-1/2 border-t-2 border-gray-300 my-2"></div>

        <section className="w-full max-w-6xl mt-8 mb-10 px-4">
          <div className="flex flex-col lg:flex-row lg:items-start lg:space-x-8">
            {/* Left: Cards */}
            <div className="w-full max-w-6xl mt-8 mb-10 px-4">
              <PreviousExperienceCards />
            </div>

            {/* Right: Text */}
            <div className="lg:w-1/3">
              <p className="text-gray-700">
                {/* Your text goes here */}
                Here you can describe your experience, add details, or any extra info you want to appear next to the cards.Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                
              </p>
            </div>
          </div>
        </section>
      </div>
    </>


  );
}


