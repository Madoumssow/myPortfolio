import { Container, Github, Linkedin, Slack } from "lucide-react"

export default function Footer() {
  return (
    <footer className="footer footer-center  p-10">
            <aside>
                <Container className="w-10 h-10" />
                <p className="font-bold">
                    TMS<span className="text-accent">DEV</span> 
                </p>
                <p>Copyright © {new Date().getFullYear()} -  Tous droits réservés</p>
            </aside>
            <nav>
                <div className="grid grid-flow-col gap-4">
                    <a href="https://app.slack.com/client/T09A25PMW01/C099TFL8NAG?entry_point=default_oauth&redir=%2Fgantry%2Fauth%3Fapp%3Dclient%26lc%3D1754753471%26return_to%3D%252Fclient%252FT06N1DL4K8U%252FC06NMPB5L2C%26teams%3DT06N1DL4K8U&source=browser" target="_blank" rel="noopener noreferrer">
                        <Slack className="w-6 h-6 text-current" />
                    </a>
                    <a href="https://www.linkedin.com/in/thierno-mamoudou-sow-584437339/" target="_blank" rel="noopener noreferrer">
                        <Linkedin  className="w-6 h-6 text-current" />
                    </a>
                    <a href="https://github.com/Madoumssow" target="_blank" rel="noopener noreferrer">
                        <Github className="w-6 h-6 text-current" />
                    </a>
                </div>
            </nav>
        </footer>
  )
}
