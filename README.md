# Job Application Tracker

A full-stack MERN application designed to help users organize, manage, and track their job applications efficiently. Users can add applications, update their status, search records, and monitor their application progress through a dashboard.

## Features

- **Add Applications:** Add company name, job role, application date, and other relevant details.
- **View Applications:** Display all saved job applications.
- **Edit Applications:** Update existing application information.
- **Delete Applications:** Remove applications when they are no longer needed.
- **Status Tracking:** Track applications using Applied, Interview, Selected, and Rejected statuses.
- **Search and Filter:** Search applications and filter them based on their status.
- **Dashboard Statistics:** View application statistics and track progress.
- **Database Persistence:** Store application details in MongoDB.

## Technology Stack

### Frontend
- React.js
- Vite
- Axios
- CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

## Project Structure

```text
job-application-tracker/
│
├── backend/
│   ├── models/
│   ├── routes/
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
│
├── .gitignore
└── README.md
```

*Note: The structure above represents the main project files. Some folders and files may vary depending on the implementation.*

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB database
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/swetha99-code/job-application-tracker.git
cd job-application-tracker
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory and configure:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Start the backend server:

```bash
npx nodemon server.js
```

The backend server runs on port 5000.

### 3. Frontend Setup

Open a new terminal and navigate to the frontend directory:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL provided by Vite in your browser.

## Application Workflow

1. The user opens the Job Application Tracker.
2. The React frontend communicates with the Express backend through API requests.
3. The backend processes requests and interacts with MongoDB using Mongoose.
4. Application data is stored and retrieved from MongoDB.
5. The frontend displays updated application records and dashboard statistics.

## Code0 Activities

Code0 was used as an AI-assisted development and code-analysis tool to review the project architecture, functionality, integration, and error-handling approach.

### Code0 Activity 1: Project Architecture Analysis

**Task Performed:** Analyzed the overall MERN stack project architecture and folder organization.

**How Code0 Helped:**
- Reviewed the frontend and backend structure.
- Identified the responsibilities of different project components.
- Examined the separation between frontend, backend, and database layers.
- Suggested improvements for project organization.

**Independent Verification:**
- Reviewed the existing project folders and files.
- Verified the React frontend and Express backend structure.

**Outcome:** Improved understanding of the overall project architecture and component responsibilities.

### Code0 Activity 2: Frontend–Backend Integration Analysis

**Task Performed:** Analyzed communication between the React frontend and Express backend.

**How Code0 Helped:**
- Reviewed API communication using Axios.
- Examined frontend API request handling.
- Analyzed backend routes and request-response flow.
- Identified potential integration issues.

**Independent Verification:**
- Tested frontend and backend communication.
- Verified API operations and database connectivity.

**Outcome:** Better understanding of how frontend requests communicate with backend APIs and MongoDB.

### Code0 Activity 3: CRUD Operations Analysis

**Task Performed:** Reviewed the Create, Read, Update, and Delete operations of the Job Application Tracker.

**How Code0 Helped:**
- Analyzed application creation and retrieval.
- Reviewed update and delete functionality.
- Examined API request methods and data flow.
- Suggested ways to improve CRUD reliability.

**Independent Verification:**
- Tested adding new job applications.
- Verified that saved applications were displayed.
- Tested editing and updating application details.
- Verified application deletion.

**Outcome:** Reviewed and validated the core CRUD functionality of the application.

### Code0 Activity 4: Loading States and Error Handling Analysis

**Task Performed:** Used Code0 to analyze loading states, API error handling, and duplicate submission risks.

**How Code0 Helped:**
- Reviewed error handling for GET, POST, PUT, and DELETE requests.
- Identified missing loading indicators during form submission and deletion.
- Identified inconsistent user-facing error messages.
- Analyzed possible duplicate submissions caused by repeated clicks.
- Suggested retry functionality and improved user feedback.

**Independent Verification:**
- Reviewed the React API handlers in App.jsx.
- Verified the existing GET, POST, PUT, and DELETE workflows.
- Compared Code0's findings with the current implementation.

**Outcome:** Identified reliability and user-experience improvements, including request loading states, duplicate-submission prevention, and clearer error messages.

**Note:** This activity focused on code analysis and recommendations. Suggested improvements will be implemented and tested separately.

## Security

- Environment variables are stored in a local `.env` file.
- Sensitive configuration files are excluded using `.gitignore`.
- MongoDB connection credentials should not be committed to the repository.

## Application Screenshots

### Dashboard
![Dashboard](screenshots/dashboard.png)

### Recent Applications
![Recent Applications](screenshots/recent-applications.png)

### Add Application
![Add Application](screenshots/add-application.png)

### Edit Application
![Edit Application](screenshots/edit-application.png)

## Future Enhancements

- User authentication and authorization.
- Job application deadline reminders.
- Resume and document management.
- Advanced analytics and reporting.
- Email notifications for interview schedules.

## Author

**Swetha**

GitHub: [swetha99-code](https://github.com/swetha99-code)

## Repository

[Job Application Tracker – GitHub](https://github.com/swetha99-code/job-application-tracker)
