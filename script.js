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
    title: "3. Shich-Royal — backend",
    groups: [
      {
        name: "API development",
        tasks: [
          "Complete product API",
          "Test product endpoints and error handling",
          "Review customer and address schemas",
          "Review order schema and populate()",
          "Create and test a fictional customer order",
        ],
        links: [
          null,
          [
            "Express error handling",
            "https://expressjs.com/en/guide/error-handling.html",
          ],
          ["Mongoose subdocuments", "https://mongoosejs.com/docs/subdocs.html"],
          ["Mongoose populate", "https://mongoosejs.com/docs/populate.html"],
        ],
      },
    ],
  },
  {
    title: "4. Shich-Royal — frontend and integration",
    groups: [
      {
        name: "Full-stack integration",
        tasks: [
          "Fetch products from the API and generate menu cards",
          "Display product information and handle failed requests",
        ],
        links: [
          [
            "Fetch API",
            "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch",
          ],
        ],
      },
      {
        name: "Website completion",
        tasks: [
          "Finalize homepage and about page",
          "Finalize menu, photographs, descriptions and prices",
          "Complete location page",
          "Verify Google Maps integration",
          "Verify navigation, contact information and opening hours",
          "Test mobile and desktop responsiveness",
        ],
      },
    ],
  },
  {
    title: "5. Deployment and final review",
    groups: [
      {
        name: "Deployment",
        tasks: [
          "Secure private customer and order endpoints",
          "Update README and deploy website",
          "Test deployed website",
        ],
      },
      {
        name: "Independent knowledge check",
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
  ["Dec. 29", "Lesson 7", "Product API testing"],
  ["Dec. 30", "Lesson 8", "Customers and orders"],
  ["Dec. 31", "Lab 1", "Frontend integration"],
  ["Jan. 1", "Lesson 9", "Menu and homepage"],
  ["Jan. 2", "Lesson 10", "Remaining website content"],
  ["Jan. 3", "Lab 2", "Responsiveness and security"],
  ["Jan. 4", "Lab 3", "Deployment and final review"],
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
  "2-0-0",
  "3-1-2",
  "3-1-3",
];

const storageKey = "holiday-checklist-progress-v1";

const $ = (id) => document.getElementById(id);

// load saved progress
let done = [...initial];

try {
  const saved = JSON.parse(localStorage.getItem(storageKey));

  if (Array.isArray(saved)) {
    done = saved;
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
              const link = group.links?.[k];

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

                ${
                  link
                    ? `<a href="${link[1]}" target="_blank" rel="noopener noreferrer">${link[0]} ↗</a>`
                    : ""
                }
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

// update overall and section progress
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

  sections.forEach((section, i) => {
    const sectionTotal = section.groups.reduce(
      (sum, group) => sum + group.tasks.length,
      0,
    );

    const sectionDone = done.filter((id) => id.startsWith(i + "-")).length;

    $("count-" + i).textContent = `${sectionDone}/${sectionTotal}`;

    $("bar-" + i).style.width = `${(sectionDone / sectionTotal) * 100}%`;
  });

  try {
    localStorage.setItem(storageKey, JSON.stringify(done));
  } catch {
    $("status").textContent = "Progress could not be saved.";
  }
}

// update progress when a checkbox changes
$("sections").addEventListener("change", updateProgress);

// reset to original progress
$("reset").addEventListener("click", () => {
  if (confirm("Reset to your original 10 completed tasks?")) {
    done = [...initial];
    renderChecklist();
    updateProgress();
  }
});

// generate the schedule
$("schedule").innerHTML = schedule
  .map(
    (row) => `
  <tr>
    ${row.map((cell) => `<td>${cell}</td>`).join("")}
  </tr>
`,
  )
  .join("");

// copy checklist as markdown
$("copy").addEventListener("click", async () => {
  let text =
    "# Holiday full-stack learning checklist\n" +
    "December 28, 2026 – January 4, 2027\n\n";

  sections.forEach((section, i) => {
    text += `## ${section.title}\n\n`;

    section.groups.forEach((group, j) => {
      text += `### ${group.name}\n`;

      if (group.url) {
        text += `[Open course](${group.url})\n`;
      }

      group.tasks.forEach((task, k) => {
        const checked = done.includes(`${i}-${j}-${k}`) ? "x" : " ";
        text += `- [${checked}] ${task}\n`;

        const link = group.links?.[k];

        if (link) {
          text += `  - [${link[0]}](${link[1]})\n`;
        }
      });

      text += "\n";
    });
  });

  text += "## Daily workload\n";
  text += "- Bootcamp: 90 min\n";
  text += "- freeCodeCamp: 30 min\n";
  text += "- Shich-Royal: 60 min\n\n";
  text += "## Suggested schedule\n";

  schedule.forEach((row) => {
    text += `- ${row.join(" — ")}\n`;
  });

  try {
    await navigator.clipboard.writeText(text);
    $("status").textContent = "Checklist copied!";
  } catch {
    const field = document.createElement("textarea");
    field.value = text;
    field.style.width = "100%";

    $("status").textContent = "Copy the selected text manually.";
    $("status").append(field);
    field.select();
  }
});

// initialize the application
renderChecklist();
updateProgress();
