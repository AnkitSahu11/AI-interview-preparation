# AI Interview Preparation & Tailored Resume Generator 🚀

An AI-powered full-stack web application that helps job seekers prepare for interviews and create customized, ATS-friendly resumes based on their target job descriptions.

Users can upload their existing PDF resume or provide a self-description along with a target Job Description (JD). The application analyzes their profile and generates a personalized interview preparation strategy with AI-powered insights.

## ✨ Key Features

### 🔐 Authentication
- User Registration and Login
- JWT-based Authentication
- HTTP-only Cookie Security
- Password Hashing using bcrypt
- Token Blacklisting for Logout

### 🤖 AI-Powered Interview Preparation
- AI-generated interview preparation reports
- Resume and Job Description matching score
- Technical Interview Questions with model answers
- Behavioral Interview Questions with model answers
- Explanation of interview question intentions
- Identification of missing skills and knowledge gaps
- Personalized day-by-day preparation roadmap

### 📄 AI Resume Generator
- Upload existing PDF resumes
- Generate tailored resumes based on target job descriptions
- ATS-friendly resume formatting
- Download customized resumes as PDF

### 📊 Personalized Analysis
- Resume-to-job-description matching
- Skill gap analysis
- Personalized learning recommendations
- Structured interview preparation strategy

## 🛠️ Tech Stack

### Frontend
- React.js 19
- Vite
- JavaScript
- HTML5
- CSS3

### Backend
- Node.js
- Express.js 5
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt

### AI Integration
- Google Gemini API
- Gemini 3 Flash Preview
- Zod

### Additional Libraries & Tools
- Multer – File Upload
- PDF-Parse – PDF Text Extraction
- Puppeteer – PDF Generation
- Cookie-Parser
- CORS
- dotenv
- Git & GitHub

## 📂 Project Structure

```text
AI-interview-preparation/
│
├── Backend/
│   ├── src/
│   ├── server.js
│   ├── package.json
│   └── .gitignore
│
├── Frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── .gitignore
│
├── .gitignore
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/AnkitSahu11/AI-interview-preparation.git
```

### 2. Navigate to the Project

```bash
cd AI-interview-preparation
```

### 3. Backend Setup

```bash
cd Backend
npm install
```

Create a `.env` file inside the Backend folder.

Add the following environment variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
```

Configure any additional variables required by your backend code.

Start the backend using the script configured in Backend/package.json.

For example:

```bash
npm run dev
```

### 4. Frontend Setup

Open another terminal:

```bash
cd Frontend
npm install
```

Create a `.env` file inside the Frontend folder:

```env
VITE_API_URL=http://localhost:5000
```

Replace the URL if your backend runs on a different port or API base path.

Start the frontend:

```bash
npm run dev
```

### 5. Open the Application

Visit:

```text
http://localhost:5173
```

## 🔄 Application Workflow

1. Register or log in to the application.
2. Upload your existing PDF resume or enter your self-description.
3. Provide the target Job Description.
4. Submit the information for AI analysis.
5. Receive a personalized interview preparation report.
6. Review technical and behavioral interview questions.
7. Analyze your skill gaps and preparation roadmap.
8. Generate and download your tailored ATS-friendly PDF resume.

## 🔒 Security

- Sensitive credentials are stored in environment variables.
- Passwords are hashed using bcrypt.
- JWT authentication is handled through HTTP-only cookies.
- Token blacklisting is implemented for authentication management.
- Environment files are excluded from Git tracking.

## 🎯 Project Objective

The main objective of this project is to simplify interview preparation by combining Artificial Intelligence, resume analysis, and personalized learning recommendations into a single platform.

It helps candidates understand their strengths, identify skill gaps, prepare for technical and behavioral interviews, and create job-specific resumes.

## 👨‍💻 Developer

**Ankit Sahu**

B.Tech Computer Science Engineering Student | Full Stack Developer

- GitHub: https://github.com/AnkitSahu11

---

⭐ If you find this project useful, consider giving it a star!
