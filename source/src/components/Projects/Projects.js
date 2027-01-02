import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import nexight from "../../Assets/Projects/nexight.svg";
import involab from "../../Assets/Projects/involab.svg";
import nexara from "../../Assets/Projects/nexara.svg";
import livepad from "../../Assets/Projects/livepad.svg";
import bulbstack from "../../Assets/Projects/bulbstack.svg";
import clapcurtain from "../../Assets/Projects/clapcurtain.svg";
import hivaladvisors from "../../Assets/Projects/hivaladvisors.svg";
import itmanstudio from "../../Assets/Projects/itmanstudio.svg";
import awseksinfra from "../../Assets/Projects/awseksinfra.svg";
import awshybridsaas from "../../Assets/Projects/awshybridsaas.svg";
import azureserverless from "../../Assets/Projects/azureserverless.svg";
import gcpserverless from "../../Assets/Projects/gcpserverless.svg";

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
              description="An open-source AI chat for your data: ask in plain English, and LangGraph agents write and run SQL, search your documents with RAG, or call tools through an MCP server covering 14 services. Built with Django and HTMX, and deployed on Azure Container Apps with scale-to-zero and Neon Postgres."
              ghLink="https://github.com/JK-0/nexight.run"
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
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={bulbstack}
              isBlog={false}
              title="BulbStack"
              description="An open-source starter kit for launching your own smart light brand: ESP32-C3 firmware in C, a control board PCB, FastAPI apps for customers and factory staff, and secure device setup with a certificate for every bulb over MQTT. Includes signed updates, a factory upload tool and Terraform for AWS. A working prototype in emulators, not yet a certified product."
              ghLink="https://github.com/JK-0/bulbstack"
            />
          </Col>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={clapcurtain}
              isBlog={false}
              title="Clap Curtain"
              description="An open-source, clap-controlled curtain for the Raspberry Pi: clap twice to open or close it. Python and NumPy tell claps from speech and other sounds, and the motor is set to stop at the end switches, on a jam or if the program freezes. Works offline and stores no sound. Includes wiring and assembly diagrams and a priced parts list. Tested with simulated pins and recorded sounds, not yet on a real curtain."
              ghLink="https://github.com/JK-0/clap-curtain"
            />
          </Col>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={hivaladvisors}
              isBlog={false}
              title="HiVal Advisors"
              description="Website for HiVal Advisors, a financial advisory firm: service pages, team, and PDF research Insights with previews generated automatically from each upload, managed through the Django admin. Runs on Google Cloud Run with Cloud Storage and Neon Postgres for about $0 a month, with all settings and secrets in environment variables."
              ghLink="https://github.com/JK-0/hivaladvisors.com"
              demoLink="https://hivaladvisors.com/"
            />
          </Col>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={itmanstudio}
              isBlog={false}
              title="ITMAN Studios"
              description="Website for ITMAN Studios, a creative and technology studio: a responsive landing page with an animated portfolio showcase, case study lightbox and testimonials, in plain HTML, CSS and JavaScript. Images were cut from 41 MB to about 1 MB, and it runs in an nginx container on Google Cloud Run that scales to zero, with DNS on Cloudflare."
              demoLink="https://itmanstudios.com/"
            />
          </Col>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={awseksinfra}
              isBlog={false}
              title="AWS EKS Infra"
              description="Terraform + GitHub Actions infrastructure for a two-environment AWS platform: EC2 staging and EKS production. Modular VPC/EKS/IAM Terraform, IRSA instead of static credentials, cert-manager for automated TLS, and manually-gated workflow_dispatch pipelines for every deploy."
              ghLink="https://github.com/JK-0/aws-eks-terraform-cicd"
            />
          </Col>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={awshybridsaas}
              isBlog={false}
              title="AWS Hybrid SaaS Blueprint"
              description="A Terraform blueprint for running a small SaaS on AWS: a stateful API on EC2 and RDS PostgreSQL, serverless SSR sites on Lambda, and staging and production from the same code. Includes keyless GitHub Actions deploys through OIDC, alarms, backups and a budget. Generalised from an architecture that runs in production."
              ghLink="https://github.com/JK-0/aws-hybrid-saas-blueprint"
            />
          </Col>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={azureserverless}
              isBlog={false}
              title="Azure Serverless SaaS Blueprint"
              description="A Terraform blueprint for running a small SaaS on Azure Container Apps within the monthly free allowance. Apps scale to zero, GitHub Actions deploys without stored passwords through OIDC, and a Python guard measures live usage and stops the apps before the allowance runs out. Includes scheduled jobs, custom domains, a budget and alerts."
              ghLink="https://github.com/JK-0/azure-serverless-saas-blueprint"
            />
          </Col>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={gcpserverless}
              isBlog={false}
              title="GCP Serverless SaaS Blueprint"
              description="A Terraform blueprint for running a small SaaS on Google Cloud Run. Apps scale to zero and are billed only while handling requests, secrets stay in Secret Manager, and GitHub Actions deploys without stored keys through Workload Identity Federation. Includes scheduled jobs, custom domains, a budget and a report on free allowance usage."
              ghLink="https://github.com/JK-0/gcp-serverless-saas-blueprint"
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
