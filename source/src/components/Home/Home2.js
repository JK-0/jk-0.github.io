import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/avatar.svg";
import Tilt from "react-parallax-tilt";
import {
  AiFillGithub,
  AiOutlineTwitter,
} from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={8} className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>
              LET ME <span className="purple"> INTRODUCE </span> MYSELF
            </h1>
            <p className="home-about-body">
              I'm a software, DevOps and AI/automation engineer with
              <b className="purple"> 7+ years </b> of experience building and
              shipping products — remote-first, from India. 🚀
              <br />
              <br />I work primarily in
              <i>
                <b className="purple"> Python </b>
              </i>
              — Django/DRF, FastAPI and Flask — and build
              <i>
                <b className="purple"> AI agents and RAG pipelines </b>
              </i>
              with LangGraph, LangChain and modern LLMs.
              <br />
              <br />
              My field of interest is designing
              <i>
                <b className="purple"> autonomous AI systems </b>
              </i>
              and the
              <i>
                <b className="purple"> cloud infrastructure </b>
              </i>
              that runs them — AWS, Docker, Kubernetes and Terraform, wired up
              with solid CI/CD.
              <br />
              <br />
              Whenever possible, I bring it together end to end with
              <b className="purple"> Python, Node.js </b> and
              <i>
                <b className="purple"> React.js</b>
              </i>
              .
            </p>
          </Col>
          <Col md={4} className="myAvtar">
            <Tilt>
              <img src={myImg} className="img-fluid" alt="avatar" />
            </Tilt>
          </Col>
        </Row>
        <Row>
          <Col md={12} className="home-about-social">
            <h1>FIND ME ON</h1>
            <p>
              Feel free to <span className="purple">connect </span>with me
            </p>
            <ul className="home-about-social-links">
              <li className="social-icons">
                <a
                  href="https://github.com/jk-0"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <AiFillGithub />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="https://x.com/jay_k0tadiya"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <AiOutlineTwitter />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="https://www.linkedin.com/in/j1gne5h"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <FaLinkedinIn />
                </a>
              </li>
              {/* <li className="social-icons">
                <a
                  href="https://www.instagram.com/soumyajit4419"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour home-social-icons"
                >
                  <AiFillInstagram />
                </a>
              </li> */}
            </ul>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}
export default Home2;
