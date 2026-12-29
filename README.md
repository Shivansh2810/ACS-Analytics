ACS Analytics -- AI-Powered Business Intelligence Platform
Live Demo: https://acs-analytics-one.vercel.app/\
Backend API: https://acs-analytics-api.onrender.com\
GitHub Repository: https://github.com/Shivansh2810/ACS-Analytics
Overview
ACS Analytics is a web-based Business Intelligence platform that enables
users to upload CSV datasets, analyze business data, and create
interactive dashboards with visual representations of their data.

The platform simplifies data analysis by transforming raw datasets into
meaningful visual insights through interactive charts, KPI cards, and
data tables.
Features
- User Authentication: User registration and login.
- CSV Upload: Upload CSV files for analysis.
- Interactive Dashboards: Create dashboards using uploaded
  datasets.
- KPI Cards: Display aggregated metrics such as sales, quantity,
  and profit.
- Data Visualization: Generate bar charts, line charts, and pie
  charts.
- Dataset Analysis: Visualize data based on selected columns.
- Raw Data Table: View uploaded dataset records.
- Cloud Deployment: Frontend, backend, and database hosted online.
Tech Stack
  Category          Technologies
  Frontend          React.js, Vite
Styling           Tailwind CSS
Charts            Recharts
Backend           Node.js, Express.js
Database          MongoDB Atlas
Authentication    JWT, bcryptjs
File Upload       Multer
Deployment        Vercel, Render
Version Control   Git, GitHub
System Architecture
             User
               |
               v
       React + Vite Frontend
          (Vercel)
               |
               v
       REST API (Express.js)
           (Render)
               |
          +----+----+
          |         |
          v         v
       MongoDB    CSV Processing
        Atlas          |
                       v
                Data Visualization
                   (Recharts)
Project Structure
ACS-Analytics/
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── ...
│   ├── package.json
│   └── vercel.json
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── middleware/
│   │   ├── routes/
│   │   └── server.js
│   ├── package.json
│   └── .env.example
└── README.md
Getting Started
Follow these instructions to run the project locally.
1. Clone the Repository
git clone https://github.com/Shivansh2810/ACS-Analytics.git
cd ACS-Analytics
2. Backend Setup
cd server
npm install
Create a .env file inside the server directory using .env.example
as a reference.

Configure the required environment variables:
PORT=5000
NODE_ENV=development
CLIENT_ORIGIN=http://localhost:5173
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d
Start the backend:
npm run dev
Backend runs at http://localhost:5000.
3. Frontend Setup
Open another terminal:
cd client
npm install
Create a .env file inside the client directory:
VITE_API_URL=http://localhost:5000/api
Start the frontend:
npm run dev
Frontend runs at http://localhost:5173.
Deployment
  Component   Platform
  Frontend    Vercel
Backend     Render
Database    MongoDB Atlas

Live Application: https://acs-analytics-one.vercel.app/

Note: The backend uses Render's free instance, which may take some time
to respond after a period of inactivity.
Future Improvements
- AI-powered automated data insights.
- Natural language queries for datasets.
- Advanced data filtering and exploration.
- More visualization options.
- Export dashboards and reports.
- Real-time analytics and collaboration.
Author
Shivansh Shekhar
B.Tech -- Information and Communication Technology
Dhirubhai Ambani Institute of Information and Communication Technology
(DA-IICT)
License
This project is developed for educational and portfolio purposes.
