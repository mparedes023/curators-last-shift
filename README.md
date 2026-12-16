# The Curator's Last Shift

### CPAN212 - Modern Web Technologies | Group 8

The Curator's Last Shift is an interactive murder mystery web application that uses real artwork and gallery data from the Art Institute of Chicago API.

Players take on the role of a detective investigating the murder of a museum curator. They explore galleries, examine artwork, discover clues, investigate suspects, record evidence in their personal notebook and ultimately make an accusation.

## Application Screenshots

![Home Page](docs/screenshots/homepage.png)

![Detective Notebook](docs/screenshots/notebook.png)

![Character Profiles](docs/screenshots/character.png)

---
## Group Members

| Name | GitHub Username | Main Contributions |
| --- | --- | --- |
| Eton Miller | @codenoob1738 | Clue API, investigation dashboard, artwork integration, authentication improvements, password recovery, About page, API testing and documentation |
| Melissa Paredes | @mparedes023 | Notebook functionality, character pages, accusation functionality, frontend design and database integration |
| Stanley Nguyen | @stanng66 | Project setup, navigation, gallery pages, authentication, database setup and backend deployment |

For detailed milestone contributions, see [CONTRIBUTIONS.md](CONTRIBUTIONS.md).

---
## Technology Stack

- Frontend: Next.js, React, JavaScript and CSS
- Backend: Node.js 24 and Express.js
- Database: MongoDB Atlas and Mongoose
- Authentication: Express Session, Connect Mongo and bcryptjs
- Security: Helmet and Express Rate Limit
- External API: Art Institute of Chicago API
- Deployment: Vercel and Render
- API Testing: Bruno and curl
- Version Control: Git and GitHub


---
## Project structure

```
cpan212-project-group-8/
   api/
      scripts/
      src/
         bruno-tests/
         controllers/
            authController.js
            clueController.js
            notebookController.js
         middleware/
            checkOwnership.js
            errorHandler.js
            notFound.js
            rateLimit.js
            requireAuth.js
         models/
            Character.js
            Clue.js
            Notebook.js
            User.js
         routes/
            authRoutes.js
            clueRoutes.js
            notebookRoutes.js
         services/
            artInstitute.js
         utils/
            httpError.js
            recoveryCode.js
         db.js
         server.js
         session.js
      .env.example
      .nvmrc
      package-lock.json
      package.json
      README.md
   docs/
      screenshots/
      wireframes/
      proposal.md
   web/
      app/
         about/
         accusation/
         characters/
         clues/
            [id]/
            evidence-board/
            investigation-dashboard/
            page.js
         components/
         documents/
         forgot-password/
         gallery/
         login/
         notebook/
            [id]/
            create/
            page.js
         recovery-code/
         register/
         favicon.ico
         globals.css
         layout.js
         page.js
         page.module.css
      context/
         investigationContext.js
      public/
         assets/
         fonts/
      .env.example
      .gitignore
      eslint.config.mjs
      jsconfig.json
      next.config.mjs
      package-lock.json
      package.json
      README.md
   .gitignore
   CONTRIBUTIONS.md
   README.md
```

---
## Urls
- Frontend (Vercel): https://curatorslastshift.vercel.app/
- Backend (Render): https://murder-mystery-api-olwx.onrender.com

The backend is hosted using Render's free plan and may take up to two minutes to respond after a period of inactivity.

---
## How to run the Frontend
1. Make sure Node.js 24 is installed
2. cd api (Navigate to the api folder in terminal)
3. Run npm run dev to start the API server. 
4. Open a second terminal and navigate to the web folder, using cd web. 
5. Install front-end dependencies, if not already installed, using npm install.
6. cp .env.example .env.local(copy '.env.example' to '.env.local', if applicable)
7. Start the Next.js development server, using npm run dev
8. The front end will run on http://localhost:3000

---
## How to run the API

1. Install Node.js 24.
2. Navigate to the API folder using `cd api`.
3. Install dependencies using `npm install`.
4. Copy the environment file using `cp .env.example .env`.
5. Configure MONGODB_URI and SESSION_SECRET in the .env file.
6. Start the API using `npm run dev`.
7. The API will run on http://localhost:4000.

---
## How to run the seed

1. Configure a local or dedicated test MongoDB database in the API .env file.
2. Navigate to the API folder using `cd api`.
3. Run `npm run seed` to populate the database with sample data.

Note: The seed script deletes existing application data before recreating the sample data. Do not run it against the production database.

---
## Environment variables
| Variables | Default | What it Controls |
|-----------|---------|------------------|
| PORT | 3000 | Port the next.js runs on |
| PORT | 4000 | Port the API runs on |
| MONGODB_URI | MongoDB Atlas connection string | String used by Mongoose to connect to the MongoDB Atlas database |
| SESSION_SECRET | Required | Secret used to sign and verify session cookies |
| render_URL | Required | URl for /api to reach deployed API |

For production, API_ORIGIN is configured in Vercel using the deployed Render API URL.

Database credentials and session secrets are stored in Render environment variables and are not committed to GitHub.

---
## Test Account

The following account can be used to test the deployed application.

- Email: detectivedemo@example.com
- Password: CuratorDemo2026!

The account already owns notebook entries that can be used to demonstrate editing, deletion, filtering, sorting and pagination.

---
## Beyond the checklist

### Secure Password Recovery System

Developed by Eton Miller (@codenoob1738).

The application includes a secure password recovery system that allows users to regain access to their detective accounts if they forget their passwords.

- Recovery codes are generated during registration.
- Users can generate a new recovery code from their authenticated account.
- Recovery codes are securely hashed before being stored in the database.
- Users can reset their password using their email and recovery code.
- Recovery codes are replaced after a successful password reset.
- Existing login sessions are invalidated after a password reset.
- Rate limiting protects the recovery endpoints from repeated attempts.

This feature improves account security and allows users to recover their accounts without relying on an external email service.

---
## Production API Testing

The deployed Render API was tested using Bruno during Milestone 6.

The following functionality was successfully verified:

- User registration and duplicate registration validation.
- Login, logout and session authentication.
- Protected API routes.
- Notebook creation, retrieval, editing and deletion.
- Notebook ownership restrictions.
- Searching, filtering, sorting and pagination.
- Art Institute of Chicago API integration.
- Recovery code generation and password reset.
- Recovery code invalidation and session invalidation.

All 36 production API tests passed.

---
## Known Limitations

- The Render free hosting plan may cause a delay when the API starts after a period of inactivity.
- Artwork availability depends on the Art Institute of Chicago API. Local artwork images are used as a fallback when external images cannot be loaded.
- Users must save their recovery code to recover their account.
- Existing users who registered before password recovery was introduced must generate a recovery code while logged in.
- Generating a new recovery code invalidates the previous code.

---
## AI Use
- Google Gemini was used as a learning resource to help understand and troubleshoot a CORS error encountered when accessing images from the Art Institute of Chicago API.

---
## Artist Credit
Thank you to Ladadori on itch.io for the character images. Here is the link: https://ladadori.itch.io/realistic-avatars-for-rpg

## Project Demonstration Videos
### Milestone 2 + Milestone 3 – Group Demonstration
[Watch Our Group Demonstration](https://youtu.be/blP9MYySZJs)

## Individual Walkthroughs for Milestone 3
| Group Member | Video |
|---|---|
| Eton Miller | [Watch Eton's Video](https://youtu.be/AaEaYFGnx9Y) |
| Stanley Nguyen | [Watch Stanley's Video](https://youtu.be/_XVgrGCgzz4) |
| Melissa Paredes | [Watch Melissa's Video](https://youtu.be/-mkyphbw4hY) |

## Final Presentation for Milestone 6
[Watch Our Final Presentation Video] https://youtu.be/kyUuo_VqZQ0