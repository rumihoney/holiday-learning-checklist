// checklist data
const sections = [
  {
    title: "1. Bootcamp — lessons and labs",
    groups: [
      {
        name: "Lesson review",
        tasks: [
          "Review lesson 7",
          "Review lesson 8",
          "Review lesson 9",
          "Review lesson 10",
        ],
      },
      {
        name: "Technical labs",
        tasks: [
          "Review and practice lab 1",
          "Review and practice lab 2",
          "Review and practice lab 3",
        ],
      },
    ],
  },
  {
    title: "2. Backend fundamentals",
    groups: [
      {
        name: "freeCodeCamp",
        url: "https://www.freecodecamp.org/learn/",
        tasks: [
          "Node.js fundamentals and npm",
          "HTTP and the web standards model",
          "Introduction to Express and middleware",
          "REST APIs and web services",
          "Error handling in Express",
        ],
      },
      {
        name: "Practical knowledge",
        tasks: [
          "Configure and run an Express server",
          "Configure middleware and routers",
          "Understand MongoDB and Mongoose",
          "Perform CRUD operations using Postman and MongoDB Compass",
          "Implement filtering, sorting and pagination",
        ],
      },
    ],
  },
  {
    title: "3. Shich-Royal — website development",
    groups: [
      {
        name: "Pages and content",
        tasks: [
          "Finalize homepage and about page",
          "Finalize menu, photographs, descriptions and prices",
          "Complete location page",
          "Verify Google Maps integration",
          "Verify navigation, contact information and opening hours",
          "Complete contact page",
        ],
      },
      {
        name: "Functionality and design",
        tasks: [
          "Implement FR/EN language toggle",
          "Test mobile and desktop responsiveness",
          "Test website links and functionality",
        ],
      },
    ],
  },
  {
    title: "4. Deployment and final review",
    groups: [
      {
        name: "Website deployment",
        tasks: ["Update README and deploy website", "Test deployed website"],
      },
      {
        name: "Independent backend knowledge check",
        tasks: [
          "Explain the complete frontend-backend-database connection",
          "Write a CRUD route and Mongoose schema independently",
          "Debug an unsuccessful API request",
        ],
      },
    ],
  },
];

// schedule data
const schedule = [
  [
    "Dec. 29",
    "Lesson 7-8: User/Orders Model & Authentication",
    "Contact page & menu",
  ],
  [
    "Dec. 30",
    "Lesson 9-10: Authorization & Ownership",
    "Contact page & menu cont.",
  ],
  ["Dec. 31 — Jan. 1", "—", "—"],
  ["Jan. 2", "Lab 3: SQL", "FR/EN language toggle"],
  ["Jan. 3", "Lab 1: Bootstrap", "Mobile layout"],
  ["Jan. 4", "Lab 2: Git", "Final testing"],
];

// previously completed tasks
const initial = [
  "1-0-0",
  "1-0-1",
  "1-1-0",
  "1-1-1",
  "1-1-2",
  "1-1-3",
  "1-1-4",
  "2-0-2",
  "2-0-3",
];

const storageKey = "holiday-checklist-progress-v2";
const $ = (id) => document.getElementById(id);

// map previous task IDs to updated task IDs
const previousIds = {
  "3-1-0": "2-0-0",
  "3-1-1": "2-0-1",
  "3-1-2": "2-0-2",
  "3-1-3": "2-0-3",
  "3-1-4": "2-0-4",
  "3-1-5": "2-1-1",
  "4-0-1": "3-0-0",
  "4-0-2": "3-0-1",
  "4-1-0": "3-1-0",
  "4-1-1": "3-1-1",
  "4-1-2": "3-1-2",
};

// load saved progress
let done = [...initial];

try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  const previous = JSON.parse(
    localStorage.getItem("holiday-checklist-progress-v1"),
  );

  if (Array.isArray(saved)) {
    done = saved;
  } else if (Array.isArray(previous)) {
    done = previous
      .map((id) =>
        id.startsWith("0-") || id.startsWith("1-") ? id : previousIds[id],
      )
      .filter(Boolean);
  }
} catch {
  done = [...initial];
}

// generate checklist
function renderChecklist() {
  $("sections").innerHTML = sections
    .map(
      (section, i) => `
    <section class="card">
      <h2>${section.title}</h2>

      <div class="section-progress">
        <div class="progress-track">
          <div class="progress-fill" id="bar-${i}"></div>
        </div>
        <span class="section-count" id="count-${i}"></span>
      </div>

      ${section.groups
        .map(
          (group, j) => `
        <div class="group">
          <div class="group-heading">
            <h3>${group.name}</h3>

            ${
              group.url
                ? `<a href="${group.url}" target="_blank" rel="noopener noreferrer">Open course ↗</a>`
                : ""
            }

          </div>

          ${group.tasks
            .map((task, k) => {
              const id = `${i}-${j}-${k}`;

              return `
              <div class="task">
                <label>
                  <input
                    type="checkbox"
                    data-id="${id}"
                    ${done.includes(id) ? "checked" : ""}
                  />
                  <span>${task}</span>
                </label>
              </div>
            `;
            })
            .join("")}
        </div>
      `,
        )
        .join("")}
    </section>
  `,
    )
    .join("");
}

// update progress
function updateProgress() {
  const checkboxes = document.querySelectorAll(".task input");
  const total = checkboxes.length;

  done = [...checkboxes]
    .filter((checkbox) => checkbox.checked)
    .map((checkbox) => checkbox.dataset.id);

  const completed = done.length;
  const percent = Math.round((completed / total) * 100);

  $("percentage").textContent = percent + "%";
  $("overall-bar").style.width = percent + "%";
  $("completed").textContent = completed;
  $("remaining").textContent = total - completed;
  $("total").textContent = total;

  // update section progress
  sections.forEach((section, i) => {
    const sectionTotal = section.groups.reduce(
      (sum, group) => sum + group.tasks.length,
      0,
    );

    const sectionDone = done.filter((id) => id.startsWith(i + "-")).length;

    $("count-" + i).textContent = `${sectionDone}/${sectionTotal}`;

    $("bar-" + i).style.width = `${(sectionDone / sectionTotal) * 100}%`;
  });

  // save progress locally
  try {
    localStorage.setItem(storageKey, JSON.stringify(done));
  } catch {
    if ($("status")) {
      $("status").textContent = "Progress could not be saved.";
    }
  }
}

// listen for checkbox changes
$("sections").addEventListener("change", updateProgress);

// generate schedule
$("schedule").innerHTML = schedule
  .map(
    (row) => `
  <tr>
    ${row.map((cell) => `<td>${cell}</td>`).join("")}
  </tr>
`,
  )
  .join("");

// initialize application
renderChecklist();
updateProgress();
