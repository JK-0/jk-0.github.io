import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import nexight from "../../Assets/Projects/nexight.svg";
import involab from "../../Assets/Projects/involab.svg";
import nexara from "../../Assets/Projects/nexara.svg";
import livepad from "../../Assets/Projects/livepad.svg";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={nexight}
              isBlog={false}
              title="Nexight"
              description="AI-agent analytics platform. I build autonomous LLM agents with LangGraph/LangChain and RAG pipelines over vector databases that turn raw data into actionable insight, served by a Python backend deployed on Azure Container Apps."
              ghLink="https://github.com/jk-0"
              demoLink="https://nexight.run/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={involab}
              isBlog={false}
              title="InvoLab"
              description="An open-source invoicing SaaS: PDF invoices (WeasyPrint), passwordless email login, client payments through Stripe and PayPal, a REST API, an MCP server and an AI assistant. Built with Django and deployed on Google Cloud Run with scale-to-zero, Neon Postgres and Backblaze B2, so it runs for $0 a month in infrastructure."
              ghLink="https://github.com/JK-0/involab"
              demoLink="https://involab.io/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={nexara}
              isBlog={false}
              title="Nexara"
              description="An AI-powered freelance marketplace — AI-driven matching connects clients and freelancers, with milestone-based escrow payments and low, transparent fees. Built end to end on a Django REST Framework backend, deployed on Google Cloud Run."
              ghLink="https://github.com/jk-0"
              demoLink="https://nexara.work/"
            />
          </Col>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={livepad}
              isBlog={false}
              title="LivePad"
              description="An open-source, real-time shared notepad: open a link, type, and every device with it sees the text live. Written in Rust, compiled to WebAssembly and running on Cloudflare Workers with one Durable Object (WebSockets + SQLite) per note, with auto-save and 7-day cleanup, all on the free plan."
              ghLink="https://github.com/JK-0/livepad"
              demoLink="https://livepad.dev/"
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
