import Title from "./Title";
import { CircleUser, Github, Linkedin, Mail, MapPinHouse, Smartphone } from "lucide-react";
import img from "../assets/sow.jpg";

const ContactDetails = [
  {
    id: 1,
    icon: <Mail className="w-5 h-5 text-accent scale-150" />,
    label: "E-mail",
    value: (
      <a
        href="mailto:smadoumssow33@gmail.com"
        rel="noopener noreferrer"
        target="_blank"
        className="text-accent scale-150 hover:underline"
      >
        smadoumssow33@gmail.com
      </a>
    ),
  },
  {
    id: 2,
    icon: <Smartphone className="w-5 h-5 text-accent scale-150" />,
    label: "Phone",
    value: "+221 78 966 58 49 / +224 666 17 98 15",
  },
  {
    id: 3,
    icon: <MapPinHouse className="w-5 h-5 text-accent scale-150" />,
    label: "Address",
    value: "Sangalkame, Sénegal", // Tu peux mettre un lien Google Maps ici si tu veux
  },
  {
    id: 4,
    icon: <Linkedin className="w-5 h-5 text-accent scale-150" />,
    label: "LinkedIn",
    value: (
      <a
        href="https://www.linkedin.com/in/thierno-mamoudou-sow-584437339/"
        rel="noopener noreferrer"
        target="_blank"
        className="text-accent scale-150 hover:underline"
      >
        Profil LinkedIn
      </a>
    ),
  },
  {
    id: 5,
    icon: <Github className="w-5 h-5 text-accent scale-150" />,
    label: "GitHub",
    value: (
      <a
        href="https://github.com/Madoumssow"
        rel="noopener noreferrer"
        target="_blank"
        className="text-accent scale-150 hover:underline"
      >
        github.com/Madoumssow
      </a>
    ),
  },
];

export default function Contact() {
  return (
    <div id="contact" className="bg-base-300 p-10 mb-10 md:mb-32">
        <Title title="Contact" />
        <p className="flex justify-center items-center text-xl md:text-xl font-semibold italic text-accent text-center md:text-left mb-10 md:mt-0">If you have any questions or would like to discuss an opportunity, please do not hesitate to contact me..</p>
        <div className="flex justify-center items-center flex-col md:flex-row space-y-5 md:space-y-0 md:space-x-10">
                <div className="md:flex md:items-center md:space-x-10 mb-3">
                        <div className="max-w-96 md:w-60 flex justify-center items-center flex-col">
                                <CircleUser className="flex text-accent scale-150 w-10 h-10 mb-2" />
                                <a href="#Home" rel="noopener noreferrer">
                                <strong>
                                    Thierno Mamoudou Sow</strong>
                                </a>
                                <img
                                    src={img}
                                    alt="Thierno Mamoudou Sow"
                                    className="object-cover rounded-xl mt-4" loading="lazy"
                                    style={{ borderRadius: "49% 51% 47% 53% / 51% 50% 50% 49%" }}
                                />

                        </div>
                        <div className=" md:ml-4 space-y-4 mt-4 md:mt-0">
                            {ContactDetails.map((contact) => (
                            <div key={contact.id} className="flex flex-col  md:flex-row items-center bg-base-100 p-4 md:w-[400px]  rounded-xl  shadow-xl">
                                <div className="mb-1 md:mb-0">
                                    {contact.icon}
                                </div>
                                <div className="md:ml-4 text-center md:text-left">
                                    <h2  className="text-xl font-semibold mb-1">{contact.label}:</h2>
                                    <p className="text-sm">{contact.value}</p>
                                </div>

                            </div>
                            ))}
                        </div>
                </div>
        </div>
    </div>
    );
}
