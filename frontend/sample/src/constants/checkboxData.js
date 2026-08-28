export const nestedCheckboxData = [
  {
    id: "1",
    name: "Frontend",
    children: [
      {
        id: "1-1",
        name: "React",
        children: [
          {
            id: "1-1-1",
            name: "Hooks",
            children: [],
          },
          {
            id: "1-1-2",
            name: "Context API",
            children: [],
          },
        ],
      },
      {
        id: "1-2",
        name: "Vue",
        children: [],
      },
    ],
  },
  {
    id: "2",
    name: "Backend",
    children: [
      {
        id: "2-1",
        name: "Node.js",
        children: [
          {
            id: "2-1-1",
            name: "Express",
            children: [],
          },
        ],
      },
      {
        id: "2-2",
        name: "Python",
        children: [
          {
            id: "2-2-1",
            name: "Django",
            children: [],
          },
          {
            id: "2-2-2",
            name: "FastAPI",
            children: [],
          },
        ],
      },
    ],
  },
  {
    id: "3",
    name: "DevOps",
    children: [],
  },
];

export default nestedCheckboxData;
