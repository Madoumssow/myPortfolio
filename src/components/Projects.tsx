import Title from "./Title"

import img1 from '../assets/projects/cap1.png';
import img2 from '../assets/projects/cap2.png';
import img3 from '../assets/projects/cap3.png';
import img4 from '../assets/projects/cap4.png';
import img5 from '../assets/projects/cap5.png';
import img6 from '../assets/projects/cap6.png';
import { Github } from "lucide-react";

const projects = [
    {
        id: 1,
        demoLink: 'https://github.com/Madoumssow/agence-de-voyage',
        repoLink: 'https://github.com/Madoumssow/agence-de-voyage',
        image: img1,
    },
    {
        id: 2,
        demoLink: 'https://github.com/Madoumssow/agence-de-voyage',
        repoLink: 'https://github.com/Madoumssow/agence-de-voyage',
        image: img2,
    },
    {
        id: 3,
        demoLink: 'https://github.com/Madoumssow/agence-de-voyage',
        repoLink: 'https://github.com/Madoumssow/agence-de-voyage',
        image: img3,
    },
    {
        id: 4,
        demoLink: 'https://github.com/Madoumssow/agence-de-voyage',
        repoLink: 'https://github.com/Madoumssow/agence-de-voyage',
        image: img4,
    },
    {
        id: 5,
        demoLink: 'https://github.com/Madoumssow/agence-de-voyage',
        repoLink: 'https://github.com/Madoumssow/agence-de-voyage',
        image: img5,
    },
    {
        id: 6,
        demoLink: 'https://github.com/Madoumssow/agence-de-voyage',
        repoLink: 'https://github.com/Madoumssow/agence-de-voyage',
        image: img6,
    },
];
export default function Projects() {
  return (
    <div className="mt-10" id="projects">
            <Title title="Projects" />
            <div className="grid md:grid-cols-3 gap-4">
                {projects.map((project) => (
                    <div key={project.id} className="bg-base-300 p-5 h-fit rounded-xl shadow-lg ">
                        <img
                            src={project.image}
                            className="w-full rounded-xl h-56 object-cover"
                        />
                        <div className="flex">
                            <a className="btn btn-neutral w-60 md:w-full ml-2 mt-4" href={project.demoLink} target="_blank" rel="noopener noreferrer">
                                <Github className="w-4" />
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        </div>
  )
}
