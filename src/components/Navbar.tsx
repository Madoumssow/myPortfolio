import { Container } from "lucide-react";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#competences", label: "Competences" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];
export default function Navbar() {
  return (
    <div className="flex justify-center md:justify-between items-center p-4 ">
      <a href="#" className="flex items-center font-bold text-3xl md:text-xl">
        
        <Container className="mr-2" />
        TMS<span className="text-accent">DEV</span>
      </a>

    <ul className="hidden md:flex space-x-4">
        {links.map((link) => (
            <li key={link.href}>
            <a href={link.href} className="btn btn-sm btn-ghost">
                {link.label}
            </a>
            </li>
        ))}
    </ul>
    </div>
  )
}
