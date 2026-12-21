# Job Application Tracker

A responsive full-stack web application built using the MERN stack to help job seekers manage, organize, and track their job applications in one place.

## Developer Information

- **Developer:** Devendra Mewada
- **Project:** Job Application Tracker
- **Assessment:** Software Developer Intern
- **Organization:** Frigga Cloud Labs
- **Technology Stack:** MERN

## 1. Problem Statement

Job seekers often apply to multiple companies through different platforms. Managing application details, interview progress, offers, and rejections manually can become difficult and disorganized.

This application provides a centralized platform to record job applications, monitor their progress, and retrieve relevant information efficiently.

## 2. Project Objectives

- Simplify job application management.
- Provide a centralized dashboard for tracking application status.
- Implement complete CRUD functionality.
- Demonstrate frontend, backend, and database integration.
- Implement input validation and error handling.
- Follow maintainable software development practices.

## 3. Key Features

- Add new job applications.
- View all saved applications.
- Edit existing application details.
- Update application status.
- Delete applications with confirmation.
- Search applications by company name or job position.
- Filter applications by status.
- Combine search and status filters.
- View dashboard statistics.
- Store application data persistently in MongoDB.
- Display loading, empty, success, and error states.
- Retry failed data requests.
- Responsive desktop and mobile interface.

### Application Statuses

- Applied
- Interview
- Offer
- Rejected

## 4. Technology Stack

| Technology | Purpose |
| --- | --- |
| React.js | Frontend user interface |
| Vite | Frontend development and build tool |
| JavaScript | Application programming language |
| CSS | Styling and responsive layout |
| Node.js | Backend runtime environment |
| Express.js | REST API development |
| MongoDB | Database |
| Mongoose | Database modeling and validation |
| Joi | Request validation |
| CORS | Cross-origin request configuration |
| dotenv | Environment variable management |
| Nodemon | Backend development server |
| Oxlint | Frontend static code analysis |
| Git | Version control |
| Code0 | AI-assisted development |

## 5. Application Architecture

The project follows a separated frontend and backend architecture.

```text
User
  |
React Frontend
  |
HTTP Requests / REST API
  |
Express Routes
  |
Validation Middleware
  |
Application Controllers
  |
Mongoose Model
  |
MongoDB Database
```

The frontend communicates with the backend through REST API requests. The backend validates incoming data, executes application logic, and performs database operations through Mongoose.

Centralized error-handling middleware provides consistent API error responses.

## 6. Project Structure

```text
job-application-tracker/
|
|-- backend/
|   |-- config/
|   |   `-- db.js
|   |-- controllers/
|   |   `-- applicationController.js
|   |-- middleware/
|   |   |-- errorHandler.js
|   |   `-- validateApplication.js
|   |-- models/
|   |   `-- JobApplication.js
|   |-- routes/
|   |   `-- applicationRoutes.js
|   |-- .env.example
|   |-- package.json
|   |-- package-lock.json
|   `-- server.js
|
|-- frontend/
|   |-- public/
|   |-- src/
|   |   |-- api/
|   |   |   `-- applicationApi.js
|   |   |-- components/
|   |   |   |-- ApplicationCard.jsx
|   |   |   |-- ApplicationForm.jsx
|   |   |   |-- ApplicationList.jsx
|   |   |   |-- Dashboard.jsx
|   |   |   `-- SearchFilter.jsx
|   |   |-- App.jsx
|   |   |-- App.css
|   |   |-- index.css
|   |   `-- main.jsx
|   |-- .env.example
|   |-- index.html
|   |-- package.json
|   `-- package-lock.json
|
|-- .gitignore
`-- README.md
```

The structure above highlights the main application files.

## 7. Prerequisites

Install the following software before running the project:

- Node.js and npm
- MongoDB Community Server
- Git
- A modern web browser

### Development Environment

The project was developed and tested on Windows using:

| Tool | Version |
| --- | --- |
| Node.js | 26.15.1 |
| npm | 11.21.3 |
| MongoDB | 8.0.13 |
| Git | 2.56.1 |
| Vite | 8.4.5 |

## 8. Installation and Setup

Download or clone this repository using its GitHub URL and open the project root directory.

The following commands are intended for Windows PowerShell. On other operating systems, use npm instead of npm.cmd and the appropriate file-copy command.

### Step 1: Start MongoDB

Ensure that the MongoDB server is running locally on port 27017.

If MongoDB is installed as a Windows service, it can be started from an administrator PowerShell terminal:

```powershell
Start-Service -Name MongoDB
```

### Step 2: Backend Setup

Open a terminal in the project root directory:

```powershell
cd backend
npm.cmd ci
Copy-Item .env.example .env
npm.cmd run dev
```

The backend will be available at:

```text
http://127.0.0.1:5000
```

Health check:

```text
http://127.0.0.1:5000/api/health
```

### Step 3: Frontend Setup

Open another terminal in the project root directory:

```powershell
cd frontend
npm.cmd ci
Copy-Item .env.example .env
npm.cmd run dev
```

Open the application in your browser:

```text
http://localhost:5173
```

Keep MongoDB, the backend server, and the frontend development server running while using the application.

If the .env files already exist, review their values before replacing them.

## 9. Environment Variables

### Backend

Create backend/.env using backend/.env.example.

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/job-tracker
NODE_ENV=development
```

Optional backend settings:

```env
HOST=127.0.0.1
CLIENT_ORIGIN=http://localhost:5173
```

### Frontend

Create frontend/.env using frontend/.env.example.

```env
VITE_API_URL=http://127.0.0.1:5000/api
```

Actual environment files are excluded from version control. Example environment files are provided for setup.

## 10. Database Model

Database: job-tracker

Collection: jobapplications

| Field | Type | Validation |
| --- | --- | --- |
| company | String | Required, trimmed, maximum 100 characters |
| position | String | Required, trimmed, maximum 100 characters |
| status | String | Applied, interview, offer, or rejected |
| dateApplied | Date | Required in the stored document |
| notes | String | Optional, maximum 1000 characters |
| createdAt | Date | Automatically generated |
| updatedAt | Date | Automatically updated |

Status defaults to applied. The model provides a default application date when omitted.

## 11. REST API Documentation

Base URL:

```text
http://127.0.0.1:5000/api
```

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | /health | Check server availability |
| GET | /applications | Retrieve all applications |
| GET | /applications/:id | Retrieve one application |
| POST | /applications | Create an application |
| PATCH | /applications/:id | Update an application |
| DELETE | /applications/:id | Delete an application |

### Create Application Example

POST /api/applications

```json
{
  "company": "Infosys",
  "position": "Java Developer",
  "status": "applied",
  "dateApplied": "2026-12-21",
  "notes": "Waiting for a response."
}
```

### Update Application Example

PATCH /api/applications/:id

```json
{
  "status": "interview"
}
```

### Search and Filter Examples

```text
GET /api/applications?search=Java
GET /api/applications?status=interview
GET /api/applications?search=Java&status=interview
```

Search supports case-insensitive partial matching of company names and job positions.

### HTTP Status Codes

| Code | Meaning |
| --- | --- |
| 200 | Successful request |
| 201 | Application created |
| 400 | Invalid request or validation error |
| 404 | Resource or route not found |
| 409 | Duplicate-key conflict, if applicable |
| 500 | Internal server error |

## 12. Validation and Error Handling

### Frontend Validation

- Required company name and job position.
- Required application date.
- Maximum input lengths.
- Controlled form inputs.
- Submission state management.
- Delete confirmation.
- User-friendly error messages.

### Backend Validation

- Joi validation for create and update requests.
- Required field and length validation.
- Allowed status validation.
- ISO date validation.
- MongoDB ObjectId validation.
- Unknown request field rejection.
- Empty update request rejection.
- Mongoose schema validation.

### Error Handling

- Invalid request data.
- Invalid application identifiers.
- Application not found.
- Unknown API routes.
- Malformed JSON requests.
- Database and server errors.
- Frontend network connection failures.
- Retry support for failed data retrieval.

Internal server error details are not exposed directly to API clients.

## 13. Testing and Quality Assurance

The application was tested through manual workflows, local validation checks, direct HTTP requests, browser testing, and static code analysis.

### Backend Testing

| Test Category | Result |
| --- | --- |
| Mongoose schema validation | Passed |
| MongoDB connection | Passed |
| CRUD controller checks | Passed |
| Route registration | Passed |
| Joi request validation | Passed |
| Centralized error handling | Passed |
| REST API CRUD operations | Passed |
| Search and filtering | Passed |
| Invalid request handling | Passed |

### Frontend Functional Testing

| Test Scenario | Result |
| --- | --- |
| Create application | Passed |
| Dashboard statistics | Passed |
| Data persistence after refresh | Passed |
| Edit application | Passed |
| Update application status | Passed |
| Search by company | Passed |
| Search by job position | Passed |
| Filter by status | Passed |
| Combined search and filter | Passed |
| Clear filters | Passed |
| Form validation | Passed |
| Cancel form | Passed |
| Cancel deletion | Passed |
| Confirm deletion | Passed |
| Backend error and recovery | Passed |
| Mobile responsiveness | Passed |

### Testing Summary

| Category | Result |
| --- | --- |
| Backend local and ad hoc checks | 52/52 passed |
| Backend HTTP checks | 25/25 passed |
| Major frontend functional scenarios | 16/16 passed |
| Mobile responsiveness checks | 7/7 passed |
| Form regression checks | 5/5 passed |
| Frontend lint warnings | 0 |
| Frontend lint errors | 0 |
| Final production build | Successful |

These counts represent manual and ad hoc verification activities. Some checks overlap. A dedicated automated test suite has not been implemented.

The backend was intentionally stopped to verify frontend connection-error handling. After restarting the backend, the application recovered its previously stored records.

### Code Quality Verification

Run from the frontend directory:

```powershell
npm.cmd run lint
npm.cmd run build
```

Final observed results:

- Oxlint: 0 warnings and 0 errors.
- Vite: 23 modules transformed.
- Production build completed successfully in 967 ms.

A React purity warning in the application form was resolved using lazy state initialization. The form opening, default date, existing date, and cancellation behavior were subsequently retested.

## 14. Code0 Usage Report

The Code0 VS Code extension was used during development as required by the Frigga Cloud Labs technical assessment.

AI-generated suggestions were reviewed, corrected where necessary, and independently verified before integration.

### Activity 1: Project Architecture Planning

**Code0 contribution:**

- Suggested a separated frontend and backend structure.
- Recommended REST API endpoints, database models, controllers, and middleware.
- Provided guidance on validation and error handling.

**Independent review and improvements:**

- Simplified the architecture to match the assessment scope.
- Excluded unnecessary authentication, routing, and state-management dependencies.
- Corrected version-control recommendations for environment files and generated directories.
- Used the Vite React entry-point structure.

**Verification:**

Reviewed the folder structure and implemented the selected architecture.

**Outcome:**

A modular and maintainable MERN application structure.

### Activity 2: MongoDB Connection Configuration

**Code0 contribution:**

- Suggested asynchronous MongoDB connection logic using Mongoose.
- Recommended environment-based configuration and connection error handling.

**Independent review and improvements:**

- Added missing connection-string validation.
- Configured a five-second server selection timeout.
- Added connection host and database-name logging.
- Corrected configuration file placement.

**Verification:**

Performed JavaScript syntax checks and established an actual connection to the local MongoDB server.

**Outcome:**

Successfully connected the backend to the job-tracker database with explicit startup failure handling.

### Activity 3: Mongoose Schema Development

**Code0 contribution:**

- Suggested the job application schema.
- Recommended required fields, status enumeration, trimming, and timestamps.

**Independent review and improvements:**

- Added company and position length restrictions.
- Added notes length restrictions.
- Configured default values.
- Reviewed validation behavior and used asynchronous model validation.

**Verification:**

Executed nine schema checks covering valid data, missing fields, invalid status, length restrictions, invalid dates, default values, and trimming.

**Outcome:**

All nine schema validation checks passed.

### Activity 4: CRUD Controller Development

**Code0 contribution:**

- Suggested CRUD controller organization.
- Provided guidance on search, filtering, regular-expression escaping, and ObjectId validation.

**Independent review and improvements:**

- Added reusable validation helpers.
- Restricted supported request fields.
- Implemented literal partial search with regular-expression escaping.
- Added strict identifier and status validation.
- Enabled validation during database updates.
- Standardized response and error-handling behavior.

**Verification:**

Performed syntax checks, controller export checks, and direct HTTP testing of create, read, update, delete, search, and filter operations.

**Outcome:**

Functional REST API controllers with consistent responses and validation.

### Activity 5: Joi Request Validation Middleware

**Code0 contribution:**

- Suggested separate create and update validation schemas.
- Recommended reusable validation middleware and route integration.

**Independent review and improvements:**

- Corrected an incompatible validation API suggestion.
- Replaced incorrect safeParse usage with Joi validate.
- Configured validation options and error collection.
- Rejected unknown fields and empty update requests.
- Preserved model defaults and normalized validated input.
- Corrected middleware execution and error forwarding.

**Verification:**

Performed syntax checks, 17 request-validation checks, route-handler checks, and six HTTP validation checks.

**Outcome:**

Reusable request validation middleware that rejects invalid data before database operations.

### Code0 Usage Conclusion

Code0 assisted with planning, implementation suggestions, and validation design. Its suggestions were not accepted blindly. Independent review, corrections, and practical testing were used to verify the final implementation.

## 15. Screenshots and Demo

The following screenshots demonstrate the application using sample job application records.

### Dashboard

![Application Dashboard](screenshots/dashboard.png)

### Add Application

![Add Application Form](screenshots/add-application.png)

### Edit Application

![Edit Application Form](screenshots/edit-application.png)

### Search and Filter

![Search and Filter](screenshots/search-filter.png)

### Mobile Responsive View

<img src="screenshots/mobile-view.png" alt="Mobile Responsive View" width="350">

### Error Handling

![Backend Connection Error Handling](screenshots/error-handling.png)

### Demo Video

Watch the project demonstration covering CRUD operations,
dashboard statistics, search, filtering, project architecture,
and Code0 usage.

[Watch Project Demo Video](https://drive.google.com/file/d/1ZHgYv-HWlcidhnW2EwuuVe8iZ7oh_E9z/view)

## 16. Known Limitations

- Designed as a local, single-user application.
- User authentication and authorization are not implemented.
- Pagination and advanced date-based filtering are not implemented.
- A dedicated automated test suite is not included.
- The health endpoint reports server availability rather than database readiness.
- The application is not intended for unrestricted public production use without additional security controls.

## 17. Future Improvements

- User registration and authentication.
- User-specific application records.
- Interview reminders and notifications.
- Advanced analytics and reporting.
- Pagination and sorting controls.
- CSV export.
- Automated unit and integration tests.
- Secure cloud deployment.

## 18. Conclusion

The Job Application Tracker demonstrates full-stack development using the MERN stack, including database integration, REST API design, CRUD operations, frontend state management, validation, error handling, responsive design, and practical testing.

The project was developed as part of the Frigga Cloud Labs Software Developer Intern technical assessment.

Developed by Devendra Mewada.
