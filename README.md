# Jignesh Kotadiya: Portfolio

[![Deploy to GitHub Pages](https://github.com/JK-0/jk-0.github.io/actions/workflows/pages.yml/badge.svg)](https://github.com/JK-0/jk-0.github.io/actions/workflows/pages.yml)
[![Live: jk-0.github.io](https://img.shields.io/badge/live-jk--0.github.io-c084f5)](https://jk-0.github.io)
[![React 17](https://img.shields.io/badge/react-17-61dafb?logo=react&logoColor=black)](https://react.dev)
[![Bootstrap 5](https://img.shields.io/badge/bootstrap-5-7952b3?logo=bootstrap&logoColor=white)](https://getbootstrap.com)
[![GitHub Sponsors](https://img.shields.io/badge/%E2%99%A5-Sponsor-db61a2?logo=githubsponsors&logoColor=white)](https://github.com/sponsors/JK-0)

Personal portfolio of **Jignesh Kotadiya**, software engineer: projects, skills and CV.

**🌐 https://jk-0.github.io**

---

## Featured projects

| Project | What it is | Stack | Links |
|---|---|---|---|
| **Nexight** | Open-source AI chat for your data: ask in plain English, and agents query databases, search documents or call tools across 14 services | Django, LangGraph, RAG, MCP, Azure Container Apps, Neon | [nexight.run](https://nexight.run/) · [code](https://github.com/JK-0/nexight.run) |
| **InvoLab** | Open-source invoicing SaaS: PDF invoices, passwordless login, Stripe/PayPal payments, REST API, MCP server and AI assistant | Django, WeasyPrint, Google Cloud Run, Neon, Backblaze B2 | [involab.io](https://involab.io/) · [code](https://github.com/JK-0/involab) |
| **Nexara** | AI-powered freelance marketplace with AI matching and milestone-based escrow payments | Django REST Framework, Google Cloud Run | [nexara.work](https://nexara.work/) |
| **LivePad** | Open-source real-time shared notepad: open a link, type, and every device sees it live | Rust, WebAssembly, Cloudflare Workers, Durable Objects | [livepad.dev](https://livepad.dev/) · [code](https://github.com/JK-0/livepad) |
| **BulbStack** | Open-source starter kit for launching a smart light brand: ESP32-C3 firmware, control board PCB, customer and factory apps, secure device setup and AWS cloud. A prototype, tested in emulators so far | ESP32-C3 (C, ESP-IDF), FastAPI, PostgreSQL, MQTT, Terraform, AWS, KiCad | [code](https://github.com/JK-0/bulbstack) |
| **Clap Curtain** | Open-source clap-controlled curtain: clap twice to open or close it, with end switches, a watchdog, wiring and assembly diagrams, and a priced parts list. Works offline. Tested with simulated pins and recorded sounds so far | Raspberry Pi, Python, NumPy, gpiozero, systemd | [code](https://github.com/JK-0/clap-curtain) |
| **HiVal Advisors** | Website for a financial advisory firm, with PDF research Insights and automatic previews | Django, Google Cloud Run, Cloud Storage, Neon | [hivaladvisors.com](https://hivaladvisors.com/) · [code](https://github.com/JK-0/hivaladvisors.com) |
| **ITMAN Studios** | Website for a creative and technology studio: a responsive landing page with an animated portfolio showcase and case studies | HTML, CSS, JavaScript, nginx, Google Cloud Run, Cloudflare | [itmanstudios.com](https://itmanstudios.com/) |
| **AWS EKS Infra** | Terraform + GitHub Actions infrastructure for a two-environment AWS platform: EC2 staging, EKS production, IRSA, cert-manager, manually-gated pipelines | Terraform, Kubernetes, AWS, GitHub Actions | [code](https://github.com/JK-0/aws-eks-terraform-cicd) |
| **AWS Hybrid SaaS Blueprint** | Terraform for a small SaaS on AWS: a stateful API on EC2 and RDS, serverless SSR sites on Lambda, staging and production, keyless deploys | Terraform, AWS, GitHub Actions | [code](https://github.com/JK-0/aws-hybrid-saas-blueprint) |
| **Azure Serverless SaaS Blueprint** | Terraform for a small SaaS on Azure Container Apps: scale to zero, scheduled jobs, keyless deploys, and a guard that stops apps before the free allowance runs out | Terraform, Azure, GitHub Actions, Python | [code](https://github.com/JK-0/azure-serverless-saas-blueprint) |
| **GCP Serverless SaaS Blueprint** | Terraform for a small SaaS on Google Cloud Run: scale to zero, Secret Manager, keyless GitHub deploys, and usage tracking against the free allowance | Terraform, Google Cloud, GitHub Actions, Python | [code](https://github.com/JK-0/gcp-serverless-saas-blueprint) |

Several of these run on serverless free tiers for about **$0 a month**; each repository's README explains its cloud architecture and costs.

---

## Site sections

| Page | Content |
|---|---|
| **Home** | Introduction, typewriter tagline, social links |
| **About** | Background, tech stack and tools, GitHub contribution calendar |
| **Projects** | The project cards above, with links to the live sites and code |
| **Resume** | The CV, embedded as a PDF, with a download button |

---

## How it's built and deployed

```mermaid
flowchart LR
    A["source/<br/>React app (Create React App)"] -- "npm run deploy" --> B["Built site at the repo root<br/>index.html, static/, favicon, sitemap"]
    B -- "git push to main" --> C["GitHub Actions<br/>pages.yml"]
    C -- "upload (source/ excluded)" --> D["GitHub Pages<br/>https://jk-0.github.io"]
```

- **`source/`** holds the React code. That's where you edit.
- **`npm run deploy`** builds the site and copies the build to the repo root.
- **`404.html`** is a copy of `index.html`, made by `npm run deploy`. GitHub Pages serves it for addresses such as `/project`, so direct links and refreshes work.
- **On every push to `main`,** the `pages.yml` workflow publishes the root to GitHub Pages. `source/`, this README and `.gitignore` aren't published.

Hosting on GitHub Pages is free.

---

## Repository layout

| Path | What it is |
|---|---|
| `source/` | React source. **Edit here.** See [`source/README.md`](source/README.md). |
| `source/src/components/` | Page sections: `Home/`, `About/`, `Projects/`, `Resume/`, `Navbar.js`, `Footer.js` |
| `source/src/Assets/` | Images, project card artwork (`Projects/`) and the CV PDF |
| `source/public/` | `index.html` with SEO and Open Graph tags, `sitemap.xml`, `robots.txt`, social preview image |
| repo root (`index.html`, `static/`, …) | The built site that GitHub Pages serves. Generated by `npm run deploy`; don't edit by hand. |
| `.github/workflows/pages.yml` | Publishes the built site on every push to `main` |

---

## Updating the site

```bash
cd source
npm ci              # first time only
npm start           # preview at http://localhost:3000
npm run deploy      # build, then copy the build to the repo root
cd ..
git add -A && git commit -m "Update portfolio" && git push
```

The new version is live a minute or two after the push.

| To… | Do this |
|---|---|
| Add or edit a project | Add artwork to `source/src/Assets/Projects/` (800×450 SVG in the same style), and add or edit a `ProjectCard` in `source/src/components/Projects/Projects.js` |
| Update the CV | Replace `source/src/Assets/JK_Resume_2026.pdf` |
| Change the about text or skills | `source/src/components/About/` and `source/src/components/Home/` |
| Change SEO tags | `source/public/index.html` and `source/public/sitemap.xml` |

---

## Tech stack

| Area | Technology |
|---|---|
| UI | React 17, React Bootstrap / Bootstrap 5, React Router 6 |
| Effects | tsParticles, typewriter-effect, react-parallax-tilt |
| Extras | react-github-calendar, react-icons |
| Build | Create React App (react-scripts 5) |
| Hosting | GitHub Pages, deployed by GitHub Actions |

---

## Contact

- GitHub: [@JK-0](https://github.com/JK-0)
- LinkedIn: [j1gne5h](https://www.linkedin.com/in/j1gne5h)
- Sponsor my open-source work: [GitHub Sponsors](https://github.com/sponsors/JK-0)

## Credits

Based on the open-source portfolio template by Soumyajit Behera, customized and extended.
