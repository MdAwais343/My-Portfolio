import React, { useState } from "react";
import { projectData, categories } from "./projectData";

function Projects() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredProjects =
    activeFilter === "all"
      ? projectData
      : projectData.filter((project) => project.category === activeFilter);

  return (
    <div
      className="container-fluid py-5"
      style={{
        backgroundColor: "#155c2f",
        minHeight: "100vh",
      }}
    >
      <div className="container">
        <h2 className="text-white fw-bold mb-4">Featured Projects</h2>

        {/* Filter Buttons */}
        <div className="mb-4">
          <div className="btn-group" role="group">
            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                className={`btn ${
                  activeFilter === category.id
                    ? "btn-light"
                    : "btn-outline-light"
                }`}
                onClick={() => setActiveFilter(category.id)}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        <div className="row g-4">
          {filteredProjects.map((project, index) => (
            <div className="col-lg-6 col-xl-4" key={index}>
              <div className="card h-100 shadow-sm border-0 rounded-4 project-card">
                <div className="image-container rounded-top-4">
                  <img
                    src={project.image}
                    className="card-img-top"
                    alt={project.title}
                  />
                  <div className="image-overlay rounded-top-4"></div>
                  {/* Removed Featured badge for cleaner look */}
                </div>
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{project.title}</h5>
                  <p className="card-text flex-grow-1">{project.description}</p>

                  {/* Technology Tags */}
                  <div className="mb-3">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="badge bg-secondary me-1 mb-1"
                        style={{ fontSize: "0.7rem" }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="d-flex gap-2 mt-auto">
                    <a
                      href={project.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-sm btn-primary flex-fill"
                    >
                      <i className="bi bi-box-arrow-up-right me-1"></i>
                      Live Demo
                    </a>
                    <a
                      href={project.githubRepo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-sm btn-outline-dark flex-fill"
                    >
                      <i className="bi bi-github me-1"></i>
                      Code
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-5">
          <p className="text-white mb-3">Want to see more of my work?</p>
          <a
            href="https://github.com/MdAwais343"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-light btn-lg"
          >
            <i className="bi bi-github me-2"></i>
            View All Projects on GitHub
          </a>
        </div>
      </div>
    </div>
  );
}

export default Projects;
