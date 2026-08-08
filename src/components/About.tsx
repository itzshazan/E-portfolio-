import "./styles/About.css";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">About Me</h3>
        <p className="para">
          Hi, I'm Shazan Khan — a Full-Stack Developer and AI Engineer currently
          pursuing B.Tech in CSE at Manav Rachna University, Faridabad. I'm also
          an AI Software Engineer Intern at Zobique Pvt. Ltd., where I build
          intelligent, production-ready systems.
        </p>
        <p className="para">
          I like turning ideas into working products — from clean, responsive
          frontends to intelligent backend workflows powered by AI. Whether it's
          an LLM pipeline or a polished UI, I care deeply about making things
          that actually work and feel good to use.
        </p>
        <p className="para">
          I work across the stack — React/Next.js on the frontend, Python +
          FastAPI on the backend, PostgreSQL + Supabase for data, and
          LangChain/LangGraph for multi-agent AI systems. I'm comfortable going
          from a Figma file to a deployed product.
        </p>
        <p className="para">
          Outside of shipping code, I'm usually experimenting with new AI tools,
          building side projects, or figuring out how to make developer UX feel
          less painful.
        </p>
      </div>
    </div>
  );
};

export default About;
