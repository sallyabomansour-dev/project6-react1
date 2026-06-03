


import React, { useRef } from 'react';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';

const Skill1 = () => {
  const skillsData = [
    { percentage: 95, label: 'HTML3,CSS' },
    { percentage: 80, label: 'JAVASCRIPT' },
    { percentage: 100, label: 'TAILWIND' },
    { percentage: 95, label: 'BOOTSTRAP' },
    { percentage: 85, label: 'TYPESCRIPT' },
    { percentage: 80, label: 'REACT.JS' },
  ];

  const scrollRef = useRef(null);
  const scrollAmount = 150; // مقدار التمرير بالبيكسل لكل نقرة

  const prev = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    }
  };

  const next = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section id="skill"  className="  flex flex-col items-center justify-center bg-black lg:gap-5  w-full h-screen overflow-hidden">
      <div className="flex flex-col items-center justify-center w-full text-white text-center leading-tight gap-2">
        <h2 className="lg:text-5xl text-3xl font-bold mt-4 leading-tight text-[#41cc94]  capitalize">My Skills</h2>
        <p className="lg:text-2xl text-xl tracking-widest text-white mt-4">Here are some of my skills:</p>
      </div>

      <div className="flex justify-end items-center gap-6 lg:mt-20  mt-10  shadow-sm shadow-gray-900  z-2 bg-black  relative w-[80%] ">
        <button
          onClick={prev}
          className="p-2    shadow-xl absolute -z-4 hover:bg-black/50 right-[97%] text-4xl text-white rounded-full hover:text-[#41cc94]  select-none"
          aria-label="Previous Skill"
        >
          {"<"}
        </button>

<div
  ref={scrollRef}
  className="flex p-3 ps-20 lg:gap-x-[100px] gap-x-[30px] overflow-x-auto scrollbar-custom  "
  style={{ scrollBehavior: 'smooth', scrollSnapType: 'x mandatory' }}
>
          {skillsData.map((skill, index) => (
            <div
              key={index}
              className="lg:w-[17%] w-[30%] flex-shrink-0 scroll-snap-align-start"
            >
              <CircularProgressbar
                value={skill.percentage}
                text={`${skill.percentage}%`}
                styles={buildStyles({
                  textColor: "#41cc94",
                  pathColor: "#41cc94",
                  trailColor: "#1f2937",
                })}
              />
              <p className="text-white text-center mt-5">{skill.label}</p>
            </div>
          ))}
        </div>

        <button
          onClick={next}
          className="p-2 absolute hover:bg-black/50 -z-4 right-0 text-4xl text-white rounded-full hover:text-[#41cc94] select-none"
          aria-label="Next Skill"
        >
          {">"}
        </button>
      </div>
    </section>
  );
};

export default Skill1;


