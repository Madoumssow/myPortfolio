// chatGPT
import { Mail } from "lucide-react";
import img from "../assets/sow.jpg";

export default function Home() {
  return (
    <div
      id="Home"
      className="flex flex-col-reverse md:flex-row justify-center items-center md:my-32 my-10"
    >
      <div className="flex flex-col max-w-xl">
        <h1 className="text-5xl md:text-5xl font-bold text-center md:text-left mt-4 md:mt-0">
          Hello, <br /> I am{" "}
          <span className="text-accent">THIERNO MAMOUDOU SOW</span>
        </h1>

        <p className="my-4 text-md font-semibold italic text-center md:text-left leading-relaxed">
          A self-taught full-stack developer with over
          five years of experience, I design modern, high-performance, and scalable web applications.
          Curious, passionate, and always on the lookout for new technologies.
        </p>

        <div className="my-4">
          <h2 className="text-lg font-semibold italic mb-2 text-accent">Stack technique</h2>
          <div className="flex flex-wrap gap-2 text-sm">
            {/* Front-end */}
            <span className="badge bg-gray-200 text-black">HTML</span>
            <span className="badge bg-gray-200 text-black">CSS</span>
            <span className="badge bg-gray-200 text-black">JavaScript</span>
            <span className="badge bg-blue-200 text-black">React</span>
            <span className="badge bg-green-200 text-black">Vue.js</span>
            <span className="badge bg-gray-300 text-black">Next.js</span>

            {/* Back-end */}
            <span className="badge bg-yellow-200 text-black">Node.js</span>
            <span className="badge bg-green-300 text-black">MongoDB</span>
            <span className="badge bg-green-100 text-black">Mongoose</span>
            <span className="badge bg-indigo-200 text-black">GraphQL</span>
            <span className="badge bg-purple-200 text-black">PHP</span>
          </div>
        </div>

        <a href="#contact" className="hover:text-white font-semibold btn btn-accent md:w-fit mt-4 ">
          <Mail className="w-5 h-5 " />
          Contact me
        </a>
      </div>

      <div>
        <img
          src={img}
          alt="Thierno Mamoudou Sow"
          className="w-auto h-66 object-cover border-4 border-accent shadow-xl ml-10"
          style={{ borderRadius: "30% 70% 70% 30% / 67% 62% 38% 33%" }}
        />
      </div>
    </div>
  );
}

