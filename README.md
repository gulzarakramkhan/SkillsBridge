# SkillsBridge
SkillsBridge is an online freelancing marketplace platform that connects freelancers with customers who are looking for professional services. Freelancers can create profiles, showcase their skills, list their services, and receive work opportunities. Created MERN Stack.


Freelancing Platform:
Users can upload tasks / projects
Freelancers can complete them.


routes --> All the routes(e.g: authRoutes, userRoutes, projectRoutes, payementRoutes)
controllers --> Function that will handle the request and send the response
models --> All database models and schema
config --> All connection related code (usually connecting to other services, db, ai)
utils --> All the utility functions are there
.env --> Contains all the important values (like api keys, passwords etc)
.env-example: Contains same keys as env but not the actual value (used by other users as reference)


Project Sturcture
|
-frontend
    |
    - React Folder
-backend
      |
      - config
      - controllers
      - middlewares
      - models
      - routes
      - utils
      - server.js
      - .env
      - .env-example
-.gitignore
-README.md

Backend Dependencies:
express --> Creating server
mongoose -->Interacting with mongodb
cors --> Allowing different frontend to access our backend 
nodemon (dev dev) --> Auto restarting server
dotenv --> For accessing varaibles defined in .env files
mongoose --> Interacting with mongodb
cors --> Allowing different frontend to access our backend
nodemon (dev dep) --> Auto restarting server
dotenv --> For accessing varaibles defined in .env files
bcrypt --> For hashing password
jsonwebtoken --> For creating and managing jwt tokens
cookie-parser --> Used to read the cookies coming from frontend
multer --> Used to handle file uploads from frontend

auth --> Register, Login, Logout
