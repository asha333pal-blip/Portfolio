import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const projects = [
  {
    title: "RosyPages",
    category: "Personal Online Diary App",
    tools: "Node.js, Express.js, MongoDB, Mongoose, EJS, CSS",
    description:
      "Full-stack personal diary with a custom pink UI, Sign In / Sign Up, CRUD operations, and mobile responsiveness.",
    image: "/images/rosypages.png",
    alt: "RosyPages personal online diary web application screenshot",
    github: "https://github.com/asha333pal-blip/RosyPages",
    live: "https://rosypages.onrender.com",
  },
  {
    title: "Wanderlust",
    category: "Listings Web App",
    tools: "Node.js, Express.js, EJS, Bootstrap",
    description:
      "Full-stack property listings app to view, create, and edit listings with Express.js routing and server-side EJS rendering.",
    image: "/images/wanderlust.png",
    alt: "Wanderlust property listings web application screenshot",
    github: "https://github.com/asha333pal-blip/Wanderlust",
    live: "https://wanderlust-gl2j.onrender.com",
  },
  {
    title: "Tic Tac Toe Game",
    category: "Interactive Browser Game",
    tools: "HTML, CSS, JavaScript",
    description:
      "Browser-based game featuring player turns, win detection, draw logic via array combinations, and responsive DOM handling.",
    image: "/images/tictactoe.png",
    alt: "Tic Tac Toe interactive browser game preview",
    github: "https://github.com/asha333pal-blip/Tic-Toc-game",
  },
  {
    title: "Netflix Clone",
    category: "Streaming UI Clone",
    tools: "HTML, CSS",
    description:
      "Netflix-inspired frontend interface built with structured content sections, modern layout, and clean styling.",
    image: "/images/netflix.png",
    alt: "Netflix Clone streaming frontend interface screenshot",
    github: "https://github.com/asha333pal-blip/Netflix-clone",
  },
];

const Work = () => {
  useGSAP(() => {
    let translateX: number = 0;

    function setTranslateX() {
      const box = document.getElementsByClassName("work-box");
      const rectLeft = document
        .querySelector(".work-container")!
        .getBoundingClientRect().left;
      const rect = box[0].getBoundingClientRect();
      const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
      let padding: number =
        parseInt(window.getComputedStyle(box[0]).padding) / 2;
      translateX = Math.max(
        0,
        rect.width * box.length - (rectLeft + parentWidth) + padding
      );
    }

    setTranslateX();

    let timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".work-section",
        start: "top top",
        end: `+=${translateX}`, // Use actual scroll width
        scrub: true,
        pin: true,
        id: "work",
      },
    });

    timeline.to(".work-flex", {
      x: -translateX,
      ease: "none",
    });

    // Clean up (optional, good practice)
    return () => {
      timeline.kill();
      ScrollTrigger.getById("work")?.kill();
    };
  }, []);
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {projects.map((project, index) => (
            <div className="work-box" key={project.title}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>

                  <div>
                    <h4>{project.title}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Tools and features</h4>
                <p>{project.tools}</p>
                <p className="work-desc">{project.description}</p>
                <div className="work-links">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="disable"
                  >
                    GitHub
                  </a>
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="disable"
                    >
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
              <WorkImage
                image={project.image}
                alt={project.alt}
                link={project.live || project.github}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
