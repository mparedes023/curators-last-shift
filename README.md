# The Curator's Last Shift ⋆✴︎˚｡⋆ᝰ.

### An Interactive Museum Murder Mystery

Behind every masterpiece is a secret. Explore museum galleries, investigate suspicious characters, uncover hidden evidence, and piece together the truth behind a curator's mysterious death.

The Curator's Last Shift is an interactive murder mystery experience where players step into the role of a detective. Explore museum collections, examine clues, investigate staff members, and document your discoveries in a personal detective notebook.

Featuring real artwork and gallery information from the Art Institute of Chicago API, the experience combines mystery, investigation, and interactive storytelling.

## Features

- **Interactive Investigation:** Explore the museum and uncover evidence connected to the curator's mysterious death.
- **Museum Galleries:** Browse gallery information and real artwork from the Art Institute of Chicago.
- **Clue Discovery:** Investigate hidden clues and examine evidence throughout the museum.
- **Character Profiles:** Learn about museum staff, their backgrounds, relationships, and potential motives.
- **Detective Notebook:** Record personal observations, organize discoveries, and keep track of important evidence.
- **Evidence Board:** Review collected clues and investigate possible connections between suspects and evidence.
- **Accusation System:** Make your final accusation once you believe you've uncovered the truth.
- **User Authentication:** Create an account, sign in, and maintain a personal investigation.

## Contributors

| Contributor | Role | Contributions |
|---|---|---|
| **Eton Miller**<br>@codenoob1738 | API Development & Database Management Lead | Clue management API, investigation dashboard, artwork and gallery API integration, authentication improvements, password recovery system, About page, and API testing and documentation. |
| **Melissa Paredes**<br>@mparedes023 | Frontend Development & UI/UX Lead | Detective notebook CRUD functionality and database integration, character profile pages, accusation system, visual design, UI/UX, responsive layouts, and interactive investigation features. |
| **Stanley Nguyen**<br>@stanng66 | Repository & Pull Requests Lead | Application setup, navigation and gallery pages, authentication, database and backend infrastructure, deployment, and application integration. |
## Application Screenshots

![Home Page](docs/screenshots/homepage.png)

![Detective Notebook](docs/screenshots/notebook.png)

![Character Profiles](docs/screenshots/character.png)


---


---
## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js | Frontend framework and application routing |
| React | Building interactive user interfaces |
| JavaScript | Application functionality and logic |
| CSS | Styling and responsive layouts |
| Node.js | Backend runtime environment |
| Express.js | REST API development and server-side routing |
| MongoDB Atlas | Cloud database for user accounts, clues, and notebook entries |
| Mongoose | Database schemas and data management |
| Express Session | User session management and authentication |
| Connect Mongo | Storing sessions in MongoDB |
| bcryptjs | Secure password hashing |
| Helmet | HTTP security headers |
| Express Rate Limit | API request rate limiting |
| Art Institute of Chicago API | Artwork and gallery data integration |
| Vercel | Frontend hosting and deployment |
| Render | Backend API hosting and deployment |
| Bruno / Curl | API testing |
| Git & GitHub | Version control and collaboration |

---
## Environment Variables

### Backend (`api/.env`)

| Variable | Purpose |
|---|---|
| `PORT` | Port the Express API runs on (4000). |
| `MONGODB_URI` | MongoDB Atlas connection string used by Mongoose. |
| `SESSION_SECRET` | Secret used to sign and verify session cookies. |

### Frontend (`web/.env.local`)

| Variable | Purpose |
|---|---|
| `API_ORIGIN` | Base URL used by Next.js to forward API requests to the Express backend. |

For production, `API_ORIGIN` is configured in Vercel using the deployed Render API URL.

Database credentials and session secrets are stored in Render environment variables and are not committed to GitHub.

---

## Artist Credit
Thank you to Ladadori on itch.io for the character images. Here is the link: https://ladadori.itch.io/realistic-avatars-for-rpg
