Netflix GPT
A full-stack AI-powered movie recommendation platform inspired by Netflix.
Users can browse movies, authenticate securely, and get AI-based movie suggestions.

--Features--
User Authentication (JWT + Cookies)
Browse Movies
AI/GPT Movie Recommendations
Responsive UI
Protected Routes
TMDB API Integration
PostgreSQL Database
Full Stack Architecture

--Tech Stack--
Frontend
React
Vite
Tailwind CSS
Redux Toolkit
React Router

Backend
Node.js
Express.js
PostgreSQL

Authentication
JWT Authentication
HTTP-only Cookies

APIs
TMDB API
Groq API 

----Authentication Flow----
User signs in
Backend validates credentials
JWT token is generated
JWT stored in HTTP-only cookies
Protected routes verify JWT


----Security Features----
Password Hashing using bcrypt
JWT Authentication
HTTP-only Cookies
Environment Variables for Secrets
Protected API Routes


----Future Improvements----
Watchlist Feature
Docker Deployment
Kubernetes Deployment
CI/CD Pipeline
Multi-language Support
User Profiles
