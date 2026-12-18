# Job Application Tracker

A MERN stack web application to manage and track job applications in one place.

## Features

- Add new job applications.
- View all saved applications.
- Delete job applications.
- Search applications by company name or job role.
- Filter applications by status.
- Dashboard with application statistics.
- Store application data in MongoDB.

## Tech Stack

- **Frontend:** React.js, Vite, CSS, Axios
- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **ODM:** Mongoose

## Project Structure

```text
frigga-mern-project/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── .env
│   └── server.js
├── frontend/
│   ├── src/
│   └── package.json
└── README.md
```

## How to Run the Project

### 1. Clone the repository

```bash
git clone <your-github-repository-url>
```

### 2. Start the backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Run the backend:

```bash
npx nodemon server.js
```

### 3. Start the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL shown in the terminal.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/jobs` | Get all applications |
| POST | `/api/jobs` | Add an application |
| PUT | `/api/jobs/:id` | Update an application |
| DELETE | `/api/jobs/:id` | Delete an application |

## Code0 Development Activities

This section documents the development activities performed with Code0, including its assistance, independent verification, and outcomes.

### Activity 1: Project Architecture Analysis

**Task:** Analyzed the project structure and understood the responsibilities of the frontend, backend, and database.

**How Code0 helped:**
- Reviewed the backend folder structure.
- Explained the purpose of routes, controllers, models, and database configuration.
- Suggested a maintainable MERN architecture.

**Independent verification:** Compared the explanation with the actual project files.

**Outcome:** Understood the project architecture and component responsibilities.

### Activity 2: Frontend–Backend Integration Analysis

**Task:** Reviewed the React frontend and Express backend integration.

**How Code0 helped:**
- Analyzed Axios API calls.
- Reviewed GET, POST, PUT, and DELETE endpoints.
- Checked loading states, error handling, and form validation.
- Identified missing frontend improvements, including Edit/Update functionality.
- Explained how data flows between React, Express, Mongoose, and MongoDB.

**Independent verification:**
- Tested the GET API and verified the stored application.
- Tested the POST API and confirmed that a new application was saved.
- Verified that the React application displayed the retrieved MongoDB data.
- Compared Code0's analysis with the source code.

**Outcome:** Understood frontend–backend communication and identified areas for improvement.

### Activity 3: CRUD Functionality Analysis

**Task performed:** Used Code0 to analyze the CRUD operations and API integration in the Job Application Tracker.

**How Code0 helped:**
- Reviewed Create, Read, Update and Delete operations.
- Analyzed Axios communication with Express APIs.
- Reviewed MongoDB and Mongoose operations.
- Identified error-handling, validation and loading-state improvements.
- Suggested code quality, security and performance improvements.

**Independent verification and implementation:**
- Tested adding a new job application.
- Verified that applications were retrieved from MongoDB.
- Implemented the Edit and Update functionality using the PUT API.
- Tested deleting a job application.
- Verified that dashboard statistics update after application changes.

**Outcome:** Successfully implemented and tested all four CRUD operations. Identified additional improvements for future development.

**Note:** Code0's initial analysis identified the missing frontend Update functionality. This was subsequently implemented and independently tested.

### Activity 4: Loading States and Error Handling Analysis

**Task performed:** Used Code0 to analyze loading states, API error handling, and duplicate submission risks.

**How Code0 helped:**
- Reviewed error handling for GET, POST, PUT, and DELETE requests.
- Identified missing loading indicators during form submission and deletion.
- Identified inconsistent user-facing error messages.
- Analyzed possible duplicate submissions caused by repeated clicks.
- Suggested retry functionality and improved user feedback.

**Independent verification:**
- Reviewed the React API handlers in App.jsx.
- Verified the existing GET, POST, PUT, and DELETE workflows.
- Compared Code0's findings with the current implementation.

**Outcome:** Identified reliability and user-experience improvements, including request loading states, duplicate-submission prevention, and clearer error messages.

**Note:** This activity focused on code analysis and recommendations. Suggested improvements will be implemented and tested separately.

## Future Improvements

- Edit and update job applications.
- Improve user-facing error messages.
- Add loading indicators.
- Display application dates.
- Improve form validation.

## Known Limitations

- Authentication and user-specific accounts are not implemented.
- Application data is currently managed by a single user.
- The application requires a valid MongoDB connection.

## Screenshots

Screenshots of the application will be added here.