# Contributions
Each member lists the items they worked on, and the pull requests or commits that show it.

## M1
### Melissa Paredes ( @mparedes023 )
- Item 2: Worked on the MVP Features section
- Item 3: Worked on the External API information 
- Item 5: Worked on the endpoint table list for the external API from the Art Institute of Chicago, Clues API, and Notebook API
- Item 7: Added my role to the Team Roles section
- Item 6: Created the wireframes for the homepage, login container, signup container, clue details card, notebook entry card, accusation card, notebook, and galleries map

Pull request #5 and merge pull request #3.

### Eton Miller ( @codenoob1738 )
- Item 2 and 4: Worked on the Future Features and Data model draft section in docs/proposal.md
- Item 7: Updated the Team Roles section with my assigned role

Pull request #4 and merge pull request #1.

### Stanley Nguyen ( @stanng66 )
- Item 1: Wrote the Problem and Users section in docs/proposal.md
- Item 7: Added my role to the Team roles section
- Item 10: Helped set up the repo and repo structure for the group

Pull request #1 and pull request #3.

---
## M2
### Melissa Paredes ( @mparedes023 )
- Item 1: Updated server.js to import and register the notebook routes
- Item 2: Created the notebook controller with initial notebook entries containing randomly generated IDs for each notebook entry, a function to create notebook entries, and a function to retrieve all notebook entries
- Item 3: Created notebookRoutes.js using express.Router() and connected the GET and POST routes to the notebook controller.
- Item 4: Created notebookValidator.js to validate notebook entry titles and content, rejecting missing, non-string, or whitespace-only values and giving a 400 error in response
- Item 9: contributed to CONTRIBUTIONS.md with my contributions

Pull Requests #11, #13 and merge pull request #12

### Eton Miller ( @codenoob1738 )
- Item 2: Created the clue controller with 12 clues and GET handlers to retrieve all clues and individual clues by ID, and created the clue routes.
- Item 3: Created clueRoutes.js using express.Router() and connected it to the clue controller.
- Item 7: Created artInstitute.js to connect to the Art Institute of Chicago API, retrieve artwork information, and handle request timeouts and in-memory caching.
- Item 1: Updated server.js to register the clue routes under /api/clues.
- Item 9: contributed to CONTRIBUTIONS.md with my contributions 

Pull Requests #8, #10, #14, #17, #21 
Merge pull request #16, #20, #23, #24

### Stanley Nguyen ( @stanng66 )
- Item 1: Worked on Node 24 project setup with package.json, .nvmrc, .env.example and contribute to server.js. 
- Item 5: Created errorHandler.js, notFound.js and httpError.js to handle errors and requests
- Item 8: Wrote some curl test commands in the api/README.md
- Item 9: contributed to CONTRIBUTIONS.md with my contributions, and the api/README.MD with steps for how to run the API and add the port 4000 in the environment variables.  

Pull Requests #9, #12, #16, #19, #20, #23  
Merged pull request #10, #11, #13, #14, #17, #18, #22, #25

---
## M3
### Melissa Paredes ( @mparedes023 )
- Item 2: Created the Notebook listing page, allowing users to view and edit existing notebook entries and navigate to individual entries and the create page.
- Item 2: Created the Character Profiles component, displaying all seven museum characters with selectable profile images, employee information, education and character notes.
- Item 2: Created the Accusation Page component, displaying employee badges where the user can select from a grid who they believe the murderer is and lock in their answer using the 'accuse' button.
- Items 3 and 4: Connected the Notebook listing page to the Express API using the /api/notebook endpoint to retrieve notebook entries through the frontend API rewrite.
- Item 5: Create and edit forms for the notebook component. Users can create an entry and once it is saved, they can edit it using the edit form.
- Item 6: Added loading and error states to the Notebook listing page to handle API requests and failed responses.
- Item 9: Updated CONTRIBUTIONS.md to describe my M3 contributions.

Pull Requests: *36, #40, #42, #45, #51
Merged Pull Requests: #31, #35, #43, #44, #50

### Eton Miller ( @codenoob1738 )
- Item 2: Created the Clues listing page and clue details page, allowing users to view all clues and investigate individual clues by ID. Added navigation between clues, gallery location indicators and links to the Clues and Notebook pages.
- Items 3 and 4: Connected the Next.js frontend to the Express API using the API_ORIGIN environment variable to retrieve clue information.
- Item 6: Added loading states using React Suspense, error handling for failed API requests, empty-state messages, and not-found.js page for invalid clue IDs.
- Item 7: Created investigationDashboard.js to display forensic investigation actions and save discovered clues using the shared investigation context.
- Item 8: Created artworkDetails.js to retrieve and display Art Institute of Chicago artwork information through the Express API, including artwork titles, artists, dates, mediums, and investigation footnotes.
Item 9: Updated CONTRIBUTIONS.md to document my M3 contributions.

Pull Requests #33, #35, #38, #39
Merged pull requests #32, #34, #36, #37, #41, #42

### Stanley Nguyen ( @stanng66 )
- Item 1: Setup the Next.js project using week 6 the create-next-app command. Plus files and folder structure for web/ folder.
- Item 2: Work on Homepage, header and navigation, login and register page, and gallery page. 
- Item 4: Rewrote the next.config.mjs and web/.env.example
- Item 7: Worked on shared state in the context/investigationContext.js and a README.md  explaining context and components
- Item 9: Wrote my contribtution in the CONTRIBUTIONS.md, and the "how to run" steps for both frontend and api in the root README.md

Pull Request #31, #32, #34, #37, #41  
Merged pull request #33, #38, #39, #40

--- 
## M4
### Melissa Paredes ( @mparedes023 )
- Item 2: Created the Mongoose Notebook model with required field validation for notebook entries. Replaced the in-memory notebook array with MongoDB and updated all five CRUD operations
- Item 3: Connected the Notebook model with an `ObjectId` ref and used `.populate()` so the related info comes back in the API responses
- Item 4: Added `400` validation errors (with field details) and `404` errors for bad or missing IDs, and made sure they show up in the create/edit forms
- Item 5: Added filtering, allowlisted sorting, pagination, total/page counts, and escaped regex search to the notebook list route
- Item 6: Built the filter, sort, and page controls on the notebook list page so they update the URL and stay put on refresh
- Item 8: Added my contributions to CONTRIBUTIONS.md

Pull Request #55, #59
Merged pull request #53, #56

### Eton Miller ( @codenoob1738 )
- Item 2: Created the Mongoose Clue model with required field validation, length restrictions, enum values, and numeric limits. Replaced the in-memory clue array with MongoDB and updated all five CRUD operations.
- Item 3: Created the Character model and built a relationship between the Clue and Character models using ObjectId references. Implemented .populate() to retrieve related Character information and maintained Character references when creating and updating clues.
- Item 4: Implemented error handling for schema validation, invalid clue IDs, missing clues, and duplicate IDs, including field-specific validation messages.
- Item 8: Updated CONTRIBUTIONS.md to document my M4 contributions.

Pull Request #53, #54
Merged pull request #52, #55, #57

### Stanley Nguyen ( @stanng66 )
- Item 1: Installed and configure Mongoose for the API. Created db.js, connected MongoDB atlas using MONGODB_URI, enabled mongoose.set("sanitizeFilter", true), and updated .env.example with a sample connection string. Updated server.js to connect to MongoDB before app.listen() and added handling for missing MONGODB_URI values.
- Item 7: Created scripts/seed.js and added Character, Clue, and Notebook seed data. Populated the database with sample data using insertMany() and verified npm run seed successfully recreates the MongoDB collections. 
- Item 8: Write my M4 contributions in CONTRIBUTIONS.MD, and add step on how to set MONGODB_URI and how to run the seed in the root README.md

Pull Request #52, #56  
Merged pull request #54

--- 
## M5
### Melissa Paredes ( @mparedes023 )
- Item 5 +item 6: styled the appearance of protected pages (notebook, dashboard) and restricted actions
- Item 6: built and styled the login page layout to match the current museum mystery theme and added a redirect button to go to home if user does not have an account
- Item 6: redesigned the registration page layout to match the current museum mystery theme and added a redirect button to go to home if user already made an account using their email
- Item 6: implemented and styled signed-in and signed-out navigation header states
- Item 10: updated contributions documentation

Pull Request #60, #69
Merged pull request #64, #66

### Eton Miller ( @codenoob1738 )
- Item 1: Reviewed and improved password validation and authentication error handling.
- Item 2: Reviewed and tested the registration, login, logout, and current user API endpoints.
- Item 4: Helped integrate authentication middleware into existing API routes and tested protected endpoints to verify correct status codes.
- Item 5: Improved clue ownership security by restricting updates to allowed fields and tested authorized and unauthorized update and delete requests.
- Item 6: Connected the login and registration forms to the authentication API, implemented protected page redirects, and updated the header to display authenticated user information and logout functionality.
- Item 6: Implemented and styled error, loading, and success states for authentication forms.
- Item 10: Updated the API README with authentication endpoints, environment variables, authentication requirements, and additional curl tests. Updated existing CRUD curl commands to support session based authentication.
- Item 10: Updated CONTRIBUTIONS.md to document my M5 contributions. 

Pull Request #62, #64, #66, #68  
Merged pull request #61, #63, #65, #67

### Stanley Nguyen ( @stanng66 )
- Item 1: Create the User model with unique email addresses, password hashing using bcrypt, password validation rules.
- Item 2: Implemented the authentication API endpoints for register, login, logout and current-user.
- Item 3: Configure express-session with connect-mongo, secure cookie settings, session regeneration, and SESSION_SECRET validation.
- Item 4: Create authentication middleware and protected create, update, and delete API routes
- Item 5: Implemented ownership and authorization checks using createdBy fields and 403 responses for unauthorized updates and deletions.
- Item 7 and 8: Configured Helmet security and login/register rate limiting using express-rate-limit.
- Item 9: Reviewed and updated the .env.example files to ensure that no real passwords, connection strings, API keys or session secrets are visible and every variable only hold placeholder values.
- Item 10: Wrote some auth curl test for the api/README.MD, wrote new enviroment variable to root README.MD, and wrote my M5 contributions to CONTRIBUTION.MD.

Pull Request #61, #63, #65  
Merged pull request #62

---
## M6
### Melissa Paredes ( @mparedes023 )
- Item 7: Contributed to the M6 presentation video and explained my individual project contributions.
-Item 6: Updated the README.md with the presentation video.
- Item 8: Added my contributions to CONTRIBUTIONS.md
- Item 9: Showed the main flow of the app in the presentation video.
- Item 10: Presented my individual walkthrough of accusation page logic and styling, explaining the accusation card code.
- Item 11: Developed and styled the investigation notebook, character profile cards and interactive accusation card. Made the notebook, character profile cards, investigation dashboard, accusation page, and documents page responsive across different screen sizes.

Pull Request: #71, comm#75, #79
Merged Pull Requests: #78, #73

### Eton Miller ( @codenoob1738 )
- Item 4: Completed 36 successful production API tests using Bruno, including authentication, notebook CRUD operations, ownership restrictions, searching, filtering, sorting, pagination, artwork integration and password recovery. Assisted with troubleshooting frontend and backend deployment integration.
- Item 6: Updated the root README.md with application screenshots, group contributions, technology stack, project structure, local setup instructions, environment variables, additional features, API testing results and known limitations.
- Item 8: Documented my M6 contributions in CONTRIBUTIONS.md.
- Item 9: Prepared an explanation of the artwork loading issue and local image fallback solution. Proposed collaborative investigations as a future improvement.
- Item 10: Prepared an individual code walkthrough of the password reset controller, explaining input validation, recovery code verification, password hashing, database updates, session invalidation and error handling.
- Item 11: Implemented a secure password recovery system with unique recovery codes, hashing, password reset, session invalidation and rate limiting. Created the Forgot Password, Recovery Code and About Creators pages, updated application navigation, fixed the About Creators page header.

Pull Request #73, #76, #77
Merged pull request #72, #74

### Stanley Nguyen ( @stanng66 )
- Item 1: Deploy the express api as a Render free web service. Ensure environment variables are set and session cookies are secured.
- Item 2: Provide network access from Atlas database to allow Render service
- Item 3: Deploy Next.js on vercel with api environment variables configured to Render URL
- Item 6: Add the live web url and environment variables
- Item 8: Add my M6 contributions to CONTRIBUTION.md
- Item 10: Record my individual walkthrough video

Pull request #72, #74  
Merged pull request #71, #75, #76
