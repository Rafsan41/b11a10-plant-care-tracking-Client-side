Track your plants, create care schedules, and keep everything synced across all your devices with <strong> LeafGo</strong>. This repository combines a React (Vite) frontend with an Express and MongoDB backend, and Firebase Auth for login (Email/password and Google).

✨ Features
User authentication (Email/Password & Google)

Add/Edit/Delete plants with images & care details

Personal “My Plants” dashboard

Watering/fertilizing/repotting schedules

Save favorites via localStorage

Protected routes (only logged-in users can access)

RESTful API with MongoDB Atlas


🧱 Tech Stack
Frontend: React (Vite), React Router, Tailwind/DaisyUI, SweetAlert2

Auth: Firebase Authentication

Backend: Node.js, Express.js, MongoDB (Atlas)

State/Utils: Context API, localStorage

Build/Tooling: Vite, ESLint 


🗄️ API Endpoints (Express)

Base URL: ${VITE_API_BASE} (http://localhost:500](https://plant-care-tracking-server.vercel.app/)



Plants
GET /plants — all plants

GET /plants/:id — single plant

POST /plants — create plant (body: { name, image, waterEveryDays, lastWateredAt, ... })

PUT /myplants/:id — update plant by id

DELETE /myplants/:id — delete plant by id



Users

POST /users — create user profile (first login)

GET /users/:id — get profile by Mongo _id

PUT /users/:id — update profile { displayName, photoURL }

