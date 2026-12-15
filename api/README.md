# API folder for CPAN212 Group 8

---
## How to run the API
1. Install Node.js 24
2. npm install (Install dependencies)
3. cp .env.example .env (copy '.env.example' to '.env') (optional)
4. Configure MONGODB_URI and SESSION_SECRET in the .env file.
5. npm run dev (Start the server in development mode)
6. npm start (If you want to run the program regularly)
7. The API should run on http://localhost:4000

---
## Environment variables
| Variables | Default | What it Controls |
|-----------|---------|------------------|
| PORT | 4000 | Port the API runs on |
| MONGODB_URI | Required | MongoDB database connection string |
| SESSION_SECRET | Required | Secret used to sign session cookies |
| baseURL | https://api.artic.edu/api/v1 | URL for the Art Institute of Chicago API endpoints |
| timeoutMS | 5000 | Sets how long to wait for an API response before timing out |
| cache_TTL_MS | 300000 | Sets how long retrieved artwork data stays in local cache memory (5 minutes) |


---
## Table of endpoints
| Method | Path | Description |
|--------|------|-------------|
| GET | /api/notebook | Retrieves notebook entries with filtering, searching, sorting and pagination. |
| GET | /api/notebook/:id | Retrieves a specific notebook entry by ID. |
| POST | /api/notebook | Creates a new notebook entry. |
| PUT | /api/notebook/:id | Updates an existing notebook entry.|
| DELETE | /api/notebook/:id | Deletes a notebook entry by its ID. |
| GET | /api/clues | Retrieves all clues. |
| GET | /api/clues/:id | Retrieves a specific clue by ID. |
| POST | /api/clues | Creates a new clue. |
| PUT | /api/clues/:id | Updates an existing clue. |
| DELETE | /api/clues/:id | Deletes a clue by its ID. |
| POST | /api/auth/register | Registers a new user and creates a session. |
| POST | /api/auth/login | Authenticates a user and creates a session. |
| POST | /api/auth/logout | Ends the current user session. |
| GET | /api/auth/me | Retrieves the currently authenticated user. |

---
### Authentication Requirements

- Notebook POST, PUT, GET by ID, and DELETE requests require authentication.
- Clue POST, PUT, and DELETE requests require authentication.
- Only the resource owner can update or delete their notebook entries and clues.
- Unauthenticated requests to protected endpoints return 401 Unauthorized.
- Attempts to modify or delete another user's resources return 403 Forbidden.
- Authentication uses session cookies.

---
## Notebook Query Parameters

The GET /api/notebook endpoint supports searching, filtering, sorting and pagination.

| Parameter | Description | Default |
|-----------|-------------|---------|
| search | Searches notebook titles and content (maximum 100 characters). | Empty |
| location | Filters entries by gallery location. Use all to display all locations. | all |
| sortBy | Sorts entries by createdAt, updatedAt or title. | createdAt |
| order | Sorts entries in ascending (asc) or descending (desc) order. | desc |
| page | Specifies the page number. | 1 |
| limit | Specifies the number of entries per page (maximum 50). | 10 |

An invalid sortBy value returns a 400 Bad Request response.

---
## Database Security
MongoDB Atlas network access is configured using 0.0.0.0/0. The risk of using 0.0.0.0/0 involves allowing the Atlas cluster to be open by any IP addresses on the internet. Making the database assesible to the internet can potentially make it highly vulenrable to automated attacks, exploitation and credential/data breach. 

The database remains protected through: 
- A dedicated deployment database user only for this app
- Strong password authentication
- read/write permission only
- Secrets stored in Render environment variables instead of hardcoded credentials (ensure none are committed or shared openly)

---
## Testing
Use curl commands listed below to test each endpoint.
On Windows, run these in Git Bash.

Before testing protected endpoints, register and log in using
tests #24 and #26 to obtain a session cookie.

Use -b cookie.txt for authenticated requests.
Use IDs belonging to the authenticated user when testing updates
and deletions.

Use a test database when creating, updating or deleting records.

---
## Testing Order

- Run tests #24 and #26 first to register and authenticate a user.
- Run notebook tests in the order #14, #2, #15 and #13.
- Run clue tests in the order #9, #11 and #12.
- Replace NOTEBOOK_ID and CLUE_ID with the IDs returned by the API.
- Complete authenticated CRUD tests before logging out in test #31.
- Register two separate users before running ownership tests.
- Run rate limiting tests with a fresh rate limit window.
- Use a test database to avoid modifying shared project data.
- Do not commit session cookie files to GitHub.

```bash
#1. List all notebooks (GET /api/notebook)  
   curl -X GET http://localhost:4000/api/notebook

# Expected status response: 200
```

```bash
#2. Get one notebook by ID (GET /api/notebook/:id)  
   curl -i -b cookie.txt -X GET http://localhost:4000/api/notebook/NOTEBOOK_ID

# Expected status response: 200
```

```bash
#3. Get a notebook that does NOT exist (404)  
   curl -i -b cookie.txt -X GET http://localhost:4000/api/notebook/does-not-exist

# Expected status response: 404
```

```bash
#4. Fails validation (Missing fields)  
   curl -i -b cookie.txt -X POST http://localhost:4000/api/notebook \
  -H "Content-Type: application/json" \
  -d '{}'

# Expected status response: 400
```

```bash
#5. Fails validation (White space)  
curl -i -b cookie.txt -X POST http://localhost:4000/api/notebook \
  -H "Content-Type: application/json" \
  -d '{"title":" ","location":"Gallery 107","content":" "}'

# Expected status response: 400
```

```bash
#6. #List all clues (GET /api/clues)
   curl -X GET http://localhost:4000/api/clues

# Expected status response: 200
```

```bash
#7. Get one clue by ID (GET /api/clues/:id)
   curl -X GET http://localhost:4000/api/clues/1

# Expected status response: 200
```

```bash
#8. Get a clue that does NOT exist (404)
   curl -X GET http://localhost:4000/api/clues/9999

# Expected status response: 404
```
```bash
#9. Create a clue (POST /api/clues)
curl -i -b cookie.txt -X POST http://localhost:4000/api/clues \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Paint Sample Evidence",
    "forensicAction": "Analyze Traces and Residue",
    "stickyNote": "A paint sample was discovered.",
    "clueExpanded": "A paint sample is found near the crime scene.",
    "footnote": "Check the painting for unusual details.",
    "locationName": "Gallery 107",
    "targetAICGalleryId": 2147480090,
    "linkedArtworkId": 21533,
    "linkedSuspectId": 1,
    "targetAICAPIMetadataField": "title"
  }'

# Expected status response: 201
```
```bash
#10. Fails verification (Missing fields)
    curl -i -b cookie.txt -X POST http://localhost:4000/api/clues \
  -H "Content-Type: application/json" \
  -d '{}'

# Expected status response: 400
```

```bash
#11. Update a clue (PUT /api/clues/:id)
     curl -i -b cookie.txt -X PUT http://localhost:4000/api/clues/CLUE_ID \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Updated Clue Title",
    "forensicAction": "Analyze Traces and Residue",
    "stickyNote": "The paint sample has been examined.",
    "clueExpanded": "The paint sample may connect a suspect to the crime scene.",
    "footnote": "Compare the sample with the painting.",
    "locationName": "Gallery 107",
    "targetAICGalleryId": 2147480090,
    "linkedArtworkId": 21533,
    "linkedSuspectId": 1,
    "targetAICAPIMetadataField": "title"
  }'

# Expected status response: 200
```

```bash
#12. Delete a clue (DELETE /api/clues/:id)
    curl -i -b cookie.txt -X DELETE http://localhost:4000/api/clues/CLUE_ID

# Expected status response: 200
```

```bash
#13. Delete a notebook entry (DELETE /api/notebook/:id)
    curl -i -b cookie.txt -X DELETE http://localhost:4000/api/notebook/NOTEBOOK_ID

# Expected status response: 204
```

```bash
#14. Create a notebook entry (POST /api/notebook)
curl -i -b cookie.txt -X POST http://localhost:4000/api/notebook \
  -H "Content-Type: application/json" \
  -d '{
    "title":"Test Entry",
    "location":"Gallery 107",
    "content":"Testing notebook creation."
  }'

# Expected status response: 201
```

```bash
#15. Update a notebook entry (PUT /api/notebook/:id)
curl -i -b cookie.txt -X PUT http://localhost:4000/api/notebook/NOTEBOOK_ID \
  -H "Content-Type: application/json" \
  -d '{
    "title":"Updated Entry",
    "location":"Gallery 107",
    "content":"Testing notebook updates."
  }'

# Expected status response: 200
```

```bash
#16. Update a notebook entry that does NOT exist (PUT /api/notebook/:id)
curl -i -b cookie.txt -X PUT http://localhost:4000/api/notebook/does-not-exist \
  -H "Content-Type: application/json" \
  -d '{
    "title":"Updated Entry",
    "location":"Gallery 107",
    "content":"Updated content."
  }'

# Expected status response: 404
```

```bash
#17. Delete a notebook entry that does NOT exist (DELETE /api/notebook/:id)
curl -i -b cookie.txt -X DELETE http://localhost:4000/api/notebook/does-not-exist

# Expected status response: 404
```

## Notebook Query Parameter Testing

```bash
#18. Search notebook entries
curl -i "http://localhost:4000/api/notebook?search=fingerprint"
# Expected status response: 200
```

```bash
#19. Filter notebook entries by location
curl -i "http://localhost:4000/api/notebook?location=Gallery%20107"
# Expected status response: 200
```

```bash
#20. Sort notebook entries by title
curl -i "http://localhost:4000/api/notebook?sortBy=title&order=asc"
# Expected status response: 200
```

```bash
#21. Test notebook pagination
curl -i "http://localhost:4000/api/notebook?page=2&limit=10"
# Expected status response: 200
```

```bash
#22. Test an invalid sortBy value
curl -i "http://localhost:4000/api/notebook?sortBy=invalid"
# Expected status response: 400
```

```bash
#23. Combine filtering, sorting and pagination
curl -i "http://localhost:4000/api/notebook?location=Gallery%20107&sortBy=title&order=asc&page=1&limit=5"
# Expected status response: 200
```

## Auth query curl test
```bash
#24. Register a new user (POST /api/auth/register)  
curl -i -X POST http://localhost:4000/api/auth/register \
   -H "Content-Type: application/json" \
   -d '{"username":"testuser","email":"test@example.com","password":"password123"}'

# Expected status response: 201
```

```bash
#25. Duplicate registration (POST /api/auth/register)
curl -i -X POST http://localhost:4000/api/auth/register \
   -H "Content-Type: application/json" \
   -d '{"username":"testuser","email":"test@example.com","password":"password123"}'

# Expected status response: 400
```

```bash
#26. Login successful (POST /api/auth/login)
curl -i -c cookie.txt -X POST http://localhost:4000/api/auth/login \
   -H "Content-Type: application/json" \
   -d '{"email":"test@example.com","password":"password123"}'

# Expected status response: 200
```

```bash
#27. Login wrong password (POST /api/auth/login)
curl -i -X POST http://localhost:4000/api/auth/login \
   -H "Content-Type: application/json" \
   -d '{"email":"test@example.com","password":"wrongpassword"}'

# Expected status response: 401
```

```bash
#28. Current user while logged in (GET /api/auth/me)
curl -i -b cookie.txt http://localhost:4000/api/auth/me

# Expected status response: 200
```

```bash
#29. Current user while logged out (GET /api/auth/me)
curl -i http://localhost:4000/api/auth/me

# Expected status response: 401
```

```bash
#30. Access a protected notebook route without login (POST /api/notebook)
curl -i -X POST http://localhost:4000/api/notebook \
   -H "Content-Type: application/json" \
   -d '{"title":"Test","location":"Gallery 102","content":"Test entry"}'

# Expected status response: 401
```

```bash
#31. Logout (POST /api/auth/logout)
curl -i -b cookie.txt -X POST \
   http://localhost:4000/api/auth/logout

# Expected status response: 204
```

```bash
#32. Access a protected clue route without login (POST /api/clues)
curl -i -X POST http://localhost:4000/api/clues \
   -H "Content-Type: application/json" \
   -d '{"title":"Test Clue","location":"Gallery 102"}'

# Expected status response: 401
```

```bash
#33. ownership check when updating another user's notebook entry (PUT /api/notebook/:id)
   # Register User A
curl -i -X POST http://localhost:4000/api/auth/register \
   -H "Content-Type: application/json" \
   -d '{"username":"userA","email":"userA@example.com","password":"password123"}'
# Register User B
curl -i -X POST http://localhost:4000/api/auth/register \
   -H "Content-Type: application/json" \
   -d '{"username":"userB","email":"userB@example.com","password":"password123"}'
   # User A logs in and creates a notebook entry  
curl -i -c userA.txt -X POST http://localhost:4000/api/auth/login \
   -H "Content-Type: application/json" \
   -d '{"email":"userA@example.com","password":"password123"}'
curl -i -b userA.txt -X POST http://localhost:4000/api/notebook \
   -H "Content-Type: application/json" \
   -d '{"title":"Owned Entry","location":"Gallery 102","content":"Ownership test"}'

   # User B logs in and attempts to modify User A's entry  
curl -i -c userB.txt -X POST http://localhost:4000/api/auth/login \
   -H "Content-Type: application/json" \
   -d '{"email":"userB@example.com","password":"password123"}'
curl -i -b userB.txt -X PUT \
   http://localhost:4000/api/notebook/NOTEBOOK_ID \
   -H "Content-Type: application/json" \
   -d '{"title":"Hacked"}'

# Expected status response: 403
```

```bash
#34. ownership check when deleting another user's notebook entry (DELETE /api/notebook/:id)
curl -i -b userB.txt -X DELETE \
   http://localhost:4000/api/notebook/NOTEBOOK_ID

# Expected status response: 403
```

```bash
#35. Login rate limiting (POST /api/auth/login)
for i in 1 2 3 4 5 6
do
curl -s -o /dev/null -w "%{http_code}\n" \
   -X POST http://localhost:4000/api/auth/login \
   -H "Content-Type: application/json" \
   -d '{"email":"test@example.com","password":"wrong"}'
   done

# Expected status response: 401, 401, 401, 401, 401, 429
```

```bash
#36. Verify Helmet verification security headers (HEAD /api/notebook)
curl -I http://localhost:4000/api/notebook

# Expected response headers include: Content-Security-Policy, X-Frame-Options, X-Content-Type-Options, Referrer-Policy
```

## Additional Authentication Tests

Use a local test database for these examples. Registration and login share a rate limiter, so allow the rate limit window to reset between groups of failed requests if necessary.

```bash
#37. Registration with a short password
curl -i -X POST http://localhost:4000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"shorttest","email":"short@example.com","password":"12345"}'

# Expected status response: 400
```

```bash
#38. Registration with an invalid email
curl -i -X POST http://localhost:4000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"emailtest","email":"invalidemail","password":"password123"}'

# Expected status response: 400
```

```bash
#39. Registration with missing fields
curl -i -X POST http://localhost:4000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{}'

# Expected status response: 400
```

```bash
#40. Login with a nonexistent account
curl -i -X POST http://localhost:4000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"nonexistent@example.com","password":"password123"}'

# Expected status response: 401
```

```bash
#41. Verify session is invalid after logout
# Run after test #31 using the previous session cookie.
curl -i -b cookie.txt http://localhost:4000/api/auth/me

# Expected status response: 401
```

## Clue Ownership Testing

Use two registered users with separate authenticated session cookies
(userA.txt and userB.txt), as shown in test #33.

```bash
#42. User A creates a clue
curl -i -b userA.txt -X POST http://localhost:4000/api/clues \
  -H "Content-Type: application/json" \
  -d '{
    "title":"Ownership Test Clue",
    "forensicAction":"Search For Physical Evidence",
    "stickyNote":"A fingerprint was discovered.",
    "clueExpanded":"This clue belongs to User A.",
    "footnote":"Compare the fingerprint with suspect records.",
    "locationName":"Gallery 107",
    "targetAICGalleryId":2147480090,
    "linkedArtworkId":21533,
    "linkedSuspectId":3,
    "targetAICAPIMetadataField":"title"
  }'

# Expected status response: 201
# Copy the returned clue ID for the following tests.
```

```bash
#43. Update another user's clue
curl -i -b userB.txt -X PUT http://localhost:4000/api/clues/CLUE_ID \
  -H "Content-Type: application/json" \
  -d '{"title":"Unauthorized Update"}'

# Expected status response: 403
```

```bash
#44. Delete another user's clue
curl -i -b userB.txt -X DELETE http://localhost:4000/api/clues/CLUE_ID

# Expected status response: 403
```

```bash
#45. Successfully update your own clue
curl -i -b userA.txt -X PUT http://localhost:4000/api/clues/CLUE_ID \
  -H "Content-Type: application/json" \
  -d '{"title":"Ownership Test Updated"}'

# Expected status response: 200
```

```bash
#46. Delete your own test clue
curl -i -b userA.txt -X DELETE http://localhost:4000/api/clues/CLUE_ID

# Expected status response: 200
```