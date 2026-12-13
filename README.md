# SRIKANTH_PORTFOLIO

## Hero and Navbar

### Navbar
The navigation bar helps users move between sections of the portfolio. It provides links to key areas such as Home, About, Projects, and Contact.

### Hero
The hero section introduces Srikanth as a Full Stack Developer. It includes a brief introduction, a profile image, links to projects and the resume, and a list of technologies including React, Node.js, Express, MongoDB, and Tailwind CSS.

## About Me
The About section introduces me as a MERN Stack Developer passionate about building modern, responsive web applications. It highlights my full-stack development experience, problem-solving mindset, and interest in continuously improving my skills. A link guides visitors to the Projects section.

## Skills
This section shows my technical and personal skills in two scrolling rows. The rows move in opposite directions and pause when hovered. Skills include technology icons for HTML, CSS, JavaScript, React, Node.js, MongoDB, Java, SQL, DevOps, and communication.

## Projects
The Projects section showcases my featured MERN Stack projects in a clean,
alternating layout. Each project includes a title, category, description,
technology stack, live preview, and source code and links .

### Certifications Section

- Added a dedicated Certifications section to showcase professional achievements.
- Displayed certification and internship details using a reusable array-based structure.
- Added certificate type, title, organization, issuing authority, issue date, and duration.
- Used React Icons (`FaAward`, `FaExternalLinkAlt`) for visual elements.
- Added a View Certificate button to open certificates in a new tab.

### GitHub Activity Section

- Added a dedicated GitHub Activity section to showcase GitHub contributions.
- Integrated GitHub profile details using the GitHub REST API.
- Displayed public repository count and GitHub username.
- Added a GitHub contribution graph with a custom color.
- Included a View GitHub Profile button for direct profile access.

### Education Section
- Added a dedicated Education section to showcase academic qualifications.
- Added institution names and passing years.
- Designed a vertical timeline layout with React Icons.

### Contact Section
- Added a dedicated Contact section to help visitors connect.
- Added direct email contact using the `mailto` link.
- Included LinkedIn and GitHub profile links.
- Used React Icons for contact methods.
- Used `target="_blank"` to open external profile links in a new tab.

## Footer

- The Footer section provides quick social and contact links for GitHub, LinkedIn, and email. 
- It includes a back-to-top button, the dynamic copyright year, and a React and Tailwind CSS credit.

## Dark Mode

The portfolio includes a dark mode toggle using Tailwind CSS and React state. The selected theme is saved in `localStorage`, applied to the HTML document, and restored on page reload.


### Color Palette
- Background: `bg-white` / `dark:bg-black`
- Section surfaces: `dark:bg-zinc-900`
- Borders: `dark:border-zinc-800`
- Primary text: `text-slate-950` / `dark:text-zinc-100`
- Secondary text: `dark:text-zinc-400`
- Accent: `dark:text-indigo-400`
- Buttons: `dark:bg-indigo-500`
- Hover: `dark:bg-indigo-600`

### Components
Dark mode styling is applied across Navbar, Hero, About, Skills, Projects, Certifications, and Footer.