import Title from "./Title";
import img from "../assets/sow.jpg";
import { LetterText, CalendarSync, Paintbrush } from "lucide-react";

const aboutSections = [
    {
        id: 1,
        title: "Frontend Developer",
        description: "I am a frontend developer with good experience.",
        icon: <LetterText className="text-accent scale-150" />,
    },
    {
        id: 2,
        title: "Backend Developer",
        description: "I master the basics of backend development to create robust APIs.",
        icon: <CalendarSync className="text-accent scale-150" />,
    },
    {
        id: 3,
        title: "Passionate about UI/UX",
        description: "Creating attractive and functional user interfaces is my priority.",
        icon: <Paintbrush className="text-accent scale-150" />,
    },
];

export default function About() {
  return (
        <div id="about" className="bg-base-300 p-10 mb-10 md:mb-32">
          <Title title="About" />
        <div className="flex justify-center items-center flex-col md:flex-row space-y-5 md:space-y-0 md:space-x-10">
          <div className="md:flex md:items-center md:space-x-10 mb-3">
            <div className="hidden md:block">
                <img src={img} alt="Thierno Mamoudou Sow" className="w-[235px] object-cover rounded-xl " loading="lazy" />
            </div>
          </div>

          <div className=" md:ml-4 space-y-4 mt-4 md:mt-0">
            {aboutSections.map((section) => (
                <div key={section.id} className="flex flex-col  md:flex-row items-center bg-base-100 p-4 md:w-[400px]  rounded-xl  shadow-xl">
                    <div className="mb-1 md:mb-0">
                        {section.icon}
                  </div>
                    <div className="md:ml-4 text-center md:text-left">
                        <h2 className="text-xl font-bold mb-1">{section.title}</h2>
                        <p className="text-sm">{section.description}</p>
                    </div>
                </div>
            ))
            } 

          </div>
      </div>
    </div>
  )
}
