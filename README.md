JobConnect – MERN Stack Job Portal

JobConnect is a full-stack job portal that connects job seekers with recruiters through a centralized platform. Job seekers can explore job opportunities and apply for positions, while recruiters can publish and manage job openings.

🚀 Live Demo

"Visit JobConnect" (https://job-connect-upendher.vercel.app)

✨ Features

Job Seeker

- User registration and login.
- Browse available jobs.
- Search and explore job opportunities.
- View job details.
- Apply for jobs.
- Manage personal profile.
- Track application status.
- Withdraw applications.

Recruiter

- Recruiter registration and login.
- Create and publish job openings.
- Manage posted jobs.
- View candidate applications.
- Update application statuses.

Admin

- Admin dashboard.
- Manage users.
- Manage recruiters.
- Monitor job postings and platform activity.

🛠️ Technology Stack

Layer| Technology
Frontend| React.js, Vite
Backend| Node.js, Express.js
Database| MongoDB
ODM| Mongoose
Authentication| JWT
API| REST API
HTTP Client| Axios
Deployment| Vercel, Render

🏗️ Application Workflow

        User Registration
                |
                v
          Role Selection
                |
       +--------+--------+
       |                 |
       v                 v
   Job Seeker         Recruiter
       |                 |
       v                 v
   Browse Jobs       Post Jobs
       |                 |
       v                 v
   Apply for Jobs    Manage Jobs
       |                 |
       v                 v
 Track Applications Review Candidates

⚙️ Local Setup

1. Clone the repository

git clone YOUR_GITHUB_REPOSITORY_URL
cd YOUR_PROJECT_FOLDER

2. Backend Setup

cd backend
npm install

Create your backend environment file and configure:

- MongoDB connection URL.
- JWT secret.
- Server port.
- Frontend URL.
- Other required application settings.

Start the backend:

npm run dev

3. Frontend Setup

cd frontend
npm install

Configure the frontend API base URL.

Start the frontend:

npm run dev

🔐 Security

- JWT-based authentication.
- Role-based access control.
- Protected routes.
- Server-side input validation.
- User-specific data access.
- Environment-based configuration.

Never commit ".env" files or production credentials to GitHub.

🧪 Testing

Test the backend API and frontend workflows, including:

- Registration and login.
- Role-based dashboard access.
- Job creation and browsing.
- Job applications.
- Application status updates.
- Logout functionality.

🔮 Future Improvements

- Resume upload and management.
- Advanced job recommendations.
- Email notifications.
- Recruiter analytics dashboard.
- Saved jobs and bookmarks.
- Real-time application updates.
- AI-powered resume matching.

👨‍💻 Author

Upendher Chary

- GitHub: "upendher5G1" (https://github.com/upendher5G1)
- LinkedIn: "Upendher" (https://www.linkedin.com/in/upendher)

---

⭐ If you find this project useful, consider giving the repository a star.
