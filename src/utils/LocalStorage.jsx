const employees = [
  {
    id: 1,
    email: "employee1@gmail.com",
    password: "123",
    tasks: [
      {
        taskTitle: "Design Login Page",
        taskDescription: "Create UI for login page",
        taskDate: "2026-03-20",
        category: "design",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        taskTitle: "Fix Navbar Bug",
        taskDescription: "Resolve responsive issue in navbar",
        taskDate: "2026-03-18",
        category: "dev",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        taskTitle: "Update Footer",
        taskDescription: "Add new company links",
        taskDate: "2026-03-22",
        category: "dev",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },
  {
    id: 2,
    email: "employee2@gmail.com",
    password: "123",
    tasks: [
      {
        taskTitle: "Create Dashboard UI",
        taskDescription: "Design dashboard cards",
        taskDate: "2026-03-19",
        category: "design",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        taskTitle: "API Integration",
        taskDescription: "Connect frontend with API",
        taskDate: "2026-03-21",
        category: "dev",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        taskTitle: "Bug Fix",
        taskDescription: "Resolve login validation issue",
        taskDate: "2026-03-17",
        category: "dev",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        taskTitle: "Update CSS",
        taskDescription: "Improve button hover effects",
        taskDate: "2026-03-23",
        category: "design",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },
  {
    id: 3,
    email: "employee3@gmail.com",
    password: "123",
    tasks: [
      {
        taskTitle: "Landing Page Design",
        taskDescription: "Create hero section",
        taskDate: "2026-03-20",
        category: "design",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        taskTitle: "Fix Form Error",
        taskDescription: "Correct form validation",
        taskDate: "2026-03-18",
        category: "dev",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        taskTitle: "Add Animations",
        taskDescription: "Add smooth transitions",
        taskDate: "2026-03-25",
        category: "design",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      }
    ]
  },
  {
    id: 4,
    email: "employee4@gmail.com",
    password: "123",
    tasks: [
      {
        taskTitle: "Database Setup",
        taskDescription: "Create MongoDB schema",
        taskDate: "2026-03-19",
        category: "backend",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        taskTitle: "Authentication System",
        taskDescription: "Implement JWT login",
        taskDate: "2026-03-24",
        category: "backend",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        taskTitle: "Fix API Error",
        taskDescription: "Resolve 500 server error",
        taskDate: "2026-03-17",
        category: "backend",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      }
    ]
  },
  {
    id: 5,
    email: "employee5@gmail.com",
    password: "123",
    tasks: [
      {
        taskTitle: "Write Documentation",
        taskDescription: "Create API documentation",
        taskDate: "2026-03-21",
        category: "docs",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        taskTitle: "Testing",
        taskDescription: "Perform UI testing",
        taskDate: "2026-03-22",
        category: "testing",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        taskTitle: "Bug Report",
        taskDescription: "Document discovered bugs",
        taskDate: "2026-03-18",
        category: "testing",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        taskTitle: "Accessibility Fix",
        taskDescription: "Improve keyboard navigation",
        taskDate: "2026-03-23",
        category: "dev",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  }
];

const admin = [
  {
    id: 1,
    email: "admin@gmail.com",
    password: "123"
  }
];

const setLocalStorage = () => {
    localStorage.setItem('employees', JSON.stringify(employees));
    localStorage.setItem('admin', JSON.stringify(admin));
}

const getLocalStorage = () => {
    const employeesData = JSON.parse(localStorage.getItem('employees'));
    const adminData = JSON.parse(localStorage.getItem('admin'));
    return { employeesData, adminData };
}