// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import sassLogo from './assets/tech_logo/sass.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import angularLogo from './assets/tech_logo/angular.png';
import reduxLogo from './assets/tech_logo/redux.png';
import nextjsLogo from './assets/tech_logo/nextjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import gsapLogo from './assets/tech_logo/gsap.png';
import materialuiLogo from './assets/tech_logo/materialui.png';
import bootstrapLogo from './assets/tech_logo/bootstrap.png';
import springbootLogo from './assets/tech_logo/springboot.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import firebaseLogo from './assets/tech_logo/firebase.png';
import cLogo from './assets/tech_logo/c.png';
import cppLogo from './assets/tech_logo/cpp.png';
import javaLogo from './assets/tech_logo/java.png';
import pythonLogo from './assets/tech_logo/python.png';
import typescriptLogo from './assets/tech_logo/typescript.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import mcLogo from './assets/tech_logo/mc.png';
import figmaLogo from './assets/tech_logo/figma.png';
import netlifyLogo from './assets/tech_logo/netlify.png';
import vercelLogo from './assets/tech_logo/vercel.png';
import postgreLogo from './assets/tech_logo/postgre.png';
import csharpLogo from './assets/tech_logo/csharp.png';

// Education Section Logo's
import stXavier from './assets/education_logo/StXavier.jpeg';
import vpsLogo from './assets/education_logo/vps_logo.jpeg';
import imslogo from './assets/education_logo/ims_logo.jpeg';

// Project Section Logo's
import insta from './assets/work_logo/instagram.png'
import amazon from './assets/work_logo/amazon.png'
import simon from './assets/work_logo/simon.png'
import royal from './assets/work_logo/royal.png'



export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      // { name: 'SASS', logo: sassLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
      // { name: 'Angular', logo: angularLogo },
      // { name: 'Redux', logo: reduxLogo },
      // { name: 'Next JS', logo: nextjsLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
      // { name: 'GSAP', logo: gsapLogo },
      { name: 'Material UI', logo: materialuiLogo },
      { name: 'Bootstrap', logo: bootstrapLogo },
    ],
  },
  // {
  //   title: 'Backend',
  //   skills: [
  //     { name: 'Springboot', logo: springbootLogo },
  //     { name: 'Node JS', logo: nodejsLogo },
  //     { name: 'Express JS', logo: expressjsLogo },
  //     { name: 'MySQL', logo: mysqlLogo },
  //     { name: 'MongoDB', logo: mongodbLogo },
  //     { name: 'Firebase', logo: firebaseLogo },
  //     { name: 'PostgreSQL', logo: postgreLogo },
  //   ],
  // },
  {
    title: 'Languages',
    skills: [
      { name: 'C', logo: cLogo },
      { name: 'C++', logo: cppLogo },
      { name: 'Java', logo: javaLogo },
      { name: 'Python', logo: pythonLogo },
      { name: 'C-Sharp', logo: csharpLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      // { name: 'TypeScript', logo: typescriptLogo },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Postman', logo: postmanLogo },
      // { name: 'Compass', logo: mcLogo },
      { name: 'Vercel', logo: vercelLogo },
      { name: 'Netlify', logo: netlifyLogo },
      { name: 'Figma', logo: figmaLogo },
    ],
  },
];

  export const education = [
    {
      id: 0,
      img: imslogo,
      school: "IMS ENGINEERING COLLAGE,GHAZIABAD",
      date: "AUG 2023 - 2027",
      // grade: "7.81 CGPA",
      desc: "I'm Pursuing Computer Science & Engineering at IMS engineering college, Ghaziabad. During my time at IMS, I gained a strong foundation in programming, software development, and computer science principles. I have studied courses such as Data Structures, Algorithms, Object-Oriented Programming, Database Management Systems, Web Development, and Software Engineering. I actively participated in various workshops and technical events, which enhanced my skills and knowledge. My experience at IMS ENGINEERING COLLAGE has been instrumental in shaping my technical abilities and professional growth.",
      degree: "B.Tech CSE (Bachelor of Technology in Computer Science and Engineering)",
    },
    
    {
      id:2 ,
      img: stXavier,
      school: "St. Xavier's School,Mirzapur",
      date: "Apr 2020 - March 2022",
      // grade: "78%",
      desc: "I completed my class 12 education from St. Xavier's School, Mirzapur, under the CBSE board, where I studied Physics, Chemistry, and Mathematics (PCM) .",
      degree: "CBSE(XII) - PCM with Computer Science",
    },
    {
      id: 3,
      img: vpsLogo,
      school: "Vindhyavashini Public School , Mirzapur",
      date: "Apr 2019 - March 2020",
      // grade: "87.5%",
      desc: "I completed my class 10 education from Vindhyavashini Public School, Mirzapur, under the CBSE board, where I studied Science.",
      degree: "CBSE(X), Science",
    },
  ];
  
  export const projects = [
    {
      id: 0,
      title: "Instagram FullStack Clone",
      description:
        "A fully functional Instagram clone built with React, Firebase, and Chakra UI.Features authentication, post creation, likes, comments, and responsive design. ",
      image: insta,
      tags: ["REACT", "CHAKRA UI", "ZOOSTAND", "FIREBASE", "CLOUDINARY"],
      github: "https://github.com/trivesh1/Instagram-fullstack-clone",
      webapp: "https://instaclonebytrivesh.netlify.app/",
    },
    {
      id: 1,
      title: "SIMMON SAYS",
      description:
        "The Simon Says Game is a browser-based memory challenge inspired by the classic 1978 electronic Simon toy. This project tests the player’s ability to recall and replicate increasingly complex sequences of colors.",
      image: simon,
      tags: [ "HTML", "CSS", "JavaScript","NETLIFY"],
      github: "https://github.com/trivesh1/simmon-says",
      webapp: "https://simonsaystrivesh.netlify.app/",
    },
    {
      id: 2,
      title: "ROYAL FITNESS",
      description:
        "A responsive landing page for a fitness brand built using pure HTML and CSS.This project was created as a mini project to practice frontend development basics such as layout design, typography, flexbox, and responsive design.",
      image: royal,
      tags: [ "HTML", "CSS", "JavaScript","NETLIFY"],
      github: "https://github.com/trivesh1/-royal-fitness-landing-page.",
      webapp: "https://miniprojectimsec47.netlify.app/",
    },
    {
      id: 3,
      title: "AMAZONE",
      description:
        "A frontend clone of the Amazon homepage built using pure HTML and CSS.This project is made for learning and practicing web development fundamentals like layout design, flexbox, grid, and responsive design.",
      image: amazon,
      tags: ["HTML","CSS","JAVASCRIPT"],
      github: "https://github.com/trivesh1/Amazon-Frontend-Clone",
      webapp: "https://amazone-ui-clone-trivesh.netlify.app/",},
   
  ];  