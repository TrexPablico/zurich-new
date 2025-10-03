import React, { useState } from "react";
import slider1 from "../assets/Projects/slider1.png";
import slider2 from "../assets/Projects/slider2.png";
import slider3 from "../assets/Projects/slider3.png";
import slider4 from "../assets/Projects/slider4.png";
import slider5 from "../assets/Projects/slider5.png";
import slider6 from "../assets/Projects/slider6.png";
import slider7 from "../assets/Projects/slider7.png";
import slider8 from "../assets/Projects/slider8.png";
import slider9 from "../assets/Projects/slider9.png";
import slider10 from "../assets/Projects/slider10.png";
import slider11 from "../assets/Projects/slider11.png";
import slider12 from "../assets/Projects/slider12.png";
import slider13 from "../assets/Projects/slider13.png";
import slider14 from "../assets/Projects/slider14.png";
import slider15 from "../assets/Projects/slider15.png";
import slider16 from "../assets/Projects/slider16.png";
import slider17 from "../assets/Projects/slider17.png";
import slider18 from "../assets/Projects/slider18.png";
import slider19 from "../assets/Projects/slider19.png";
import slider20 from "../assets/Projects/slider20.png";
import slider21 from "../assets/Projects/slider21.png";
import slider22 from "../assets/Projects/slider22.png";
import slider23 from "../assets/Projects/slider23.png";
import slider24 from "../assets/Projects/slider24.png";
import slider25 from "../assets/Projects/slider25.png";
import slider26 from "../assets/Projects/slider26.png";
import slider27 from "../assets/Projects/slider27.png";
import slider28 from "../assets/Projects/slider28.png";

const Projects = () => {
  const [categories, setCategories] = useState([
    { title: "All", active: true },
    { title: "Structural Works", active: false },
    { title: "Civil Works", active: false },
    { title: "Electrical Works", active: false },
    { title: "Plumbing Works", active: false },
    { title: "Design & Build", active: false },
  ]);

  const projects = [
    { project: "Pending title", title: "Pending title", image: slider1 },
    { project: "Pending title", title: "Pending title", image: slider2 },
    { project: "Pending title", title: "Pending title", image: slider3 },
    { project: "Pending title", title: "Pending title", image: slider4 },
    { project: "Pending title", title: "Pending title", image: slider5 },
    { project: "Pending title", title: "Pending title", image: slider6 },
    { project: "Pending title", title: "Pending title", image: slider7 },
    { project: "Pending title", title: "Pending title", image: slider8 },
    { project: "Pending title", title: "Pending title", image: slider9 },
    { project: "Pending title", title: "Pending title", image: slider10 },
    { project: "Pending title", title: "Pending title", image: slider11 },
    { project: "Pending title", title: "Pending title", image: slider12 },
    { project: "Pending title", title: "Pending title", image: slider13 },
    { project: "Pending title", title: "Pending title", image: slider14 },
    { project: "Pending title", title: "Pending title", image: slider15 },
    { project: "Pending title", title: "Pending title", image: slider16 },
    { project: "Pending title", title: "Pending title", image: slider17 },
    { project: "Pending title", title: "Pending title", image: slider18 },
    { project: "Pending title", title: "Pending title", image: slider19 },
    { project: "Pending title", title: "Pending title", image: slider20 },
    { project: "Pending title", title: "Pending title", image: slider21 },
    { project: "Pending title", title: "Pending title", image: slider22 },
    { project: "Pending title", title: "Pending title", image: slider23 },
    { project: "Pending title", title: "Pending title", image: slider24 },
    { project: "Pending title", title: "Pending title", image: slider25 },
    { project: "Pending title", title: "Pending title", image: slider26 },
    { project: "Pending title", title: "Pending title", image: slider27 },
    { project: "Pending title", title: "Pending title", image: slider28 },
  ];

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [projectsToShow, setProjectsToShow] = useState(3);

  const handleClick = (title) => {
    setSelectedCategory(title);
    setProjectsToShow(3); // reset when switching category
  };

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => project.title.includes(selectedCategory));

  const showMoreProjects = () => {
    setProjectsToShow((prev) => prev + 3);
  };

  return (
    <div className="w-full flex flex-col items-center justify-center gap-6 lg:mt-44 mt-20 lg:px-80 p-5">
      <div className="flex flex-col gap-3 self-start">
        <div className="flex items-center gap-2">
          <span className="w-[24px] h-[2px] bg-[#e6a037]"></span>
          <span className="text-lg text-lightText uppercase">Our Projects</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-3xl font-bold">Explore our work</span>
        </div>
      </div>
      <div className="w-full flex items-center justify-between overflow-x-auto">
        <div className="flex items-center gap-11 lg:pb-0 pb-3">
          {categories.map((item) => (
            <div
              key={item.title}
              onClick={() => handleClick(item.title)}
              className={`${
                item.title === selectedCategory
                  ? "text-[#e6a037]"
                  : "text-disabled"
              } text-lg font-medium cursor-pointer whitespace-nowrap`}
            >
              {item.title}
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap justify-center gap-6 mt-6">
        {filteredProjects.slice(0, projectsToShow).map((project, index) => (
          <div key={index} className="max-w-xs">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-[300px] object-cover"
            />
            <p className="text-lg font-medium mt-2">{project.project}</p>
            <p className="text-sm">{project.title}</p>
          </div>
        ))}
      </div>
      {filteredProjects.length > projectsToShow && (
        <div className="flex justify-center mt-4">
          <button
            onClick={showMoreProjects}
            className="text-lg font-medium text-[#e6a037] cursor-pointer"
          >
            Show More
          </button>
        </div>
      )}
    </div>
  );
};

export default Projects;
