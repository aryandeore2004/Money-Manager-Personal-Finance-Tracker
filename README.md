# 💰 Money Manager – Personal Finance Tracker

A full-stack personal finance application built with **React, Spring Boot and MySQL**. Track income and expenses, organize them into categories, filter your transactions and analyze your finances with interactive dashboards, reports and Excel exports.

## 🌐 Live Demo

| Service               | Link                                                                                                                                         |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| 🖥️ **Frontend (App)** | [money-manager-frontend-1j4d.onrender.com](https://money-manager-frontend-1j4d.onrender.com)                                                 |
| ⚙️ **Backend (API)**  | [money-manager-backend-zmnj.onrender.com/api/v1.0](https://money-manager-backend-zmnj.onrender.com/api/v1.0)                                 |
| 🗄️ **Database**       | Hosted on [TiDB Cloud Starter](https://tidbcloud.com) (MySQL-compatible)                                                                     |
| ❤️ **Health Check**   | [/api/v1.0/health](https://money-manager-backend-zmnj.onrender.com/api/v1.0/health)                                                          |
| 📦 **Source Code**    | [github.com/aryandeore2004/Money-Manager-Personal-Finance-Tracker](https://github.com/aryandeore2004/Money-Manager-Personal-Finance-Tracker) |

> ⏳ The app is hosted on Render. If it has been idle, the first request can take up to a minute while the server wakes up. Please wait and refresh once.

## 📸 Screenshots

| Login                           | Sign Up                            |
| ------------------------------- | ---------------------------------- |
| ![Login](screenshots/login.png) | ![Sign up](screenshots/signup.png) |

**Dashboard**

![Dashboard](screenshots/dashboard.png)

**Categories**

![Categories](screenshots/category.png)

**Reports**

![Reports](screenshots/reports.png)

## 🚀 Features

- **Authentication:** Registration with email account activation (the activation link opens the app's login page), login with JWT, and automatic logout when the session expires.
- **Dashboard:** Total balance, income and expenses, recent transactions and a financial overview chart.
- **Income & Expense Management:** Add, edit, delete and export records, with pagination on the lists.
- **Category Management:** Create, edit and delete custom income and expense categories. A category that is still used by records cannot be deleted.
- **Transaction Filtering:** Filter by type, date range and keyword, and sort the results.
- **Reports & Analytics:** Income and expense analysis, category-wise breakdowns, interactive charts, Excel download and email reports.
- **Email Integration:** Reports and scheduled daily emails sent through the Brevo API.
- **Profile Management:** Profile image upload using Cloudinary.
- **Responsive Design:** Works on desktop, tablet and mobile, including the mobile navigation menu.
- **Docker Support:** Separate containers for frontend, backend and MySQL, managed with Docker Compose.

## 🛠️ Tech Stack

| Layer         | Technologies                                                        |
| ------------- | ------------------------------------------------------------------- |
| Frontend      | React 18, JavaScript, Vite, Tailwind CSS, React Router              |
| Backend       | Java 23, Spring Boot 3.5.5                                          |
| Database      | MySQL 8.4 (local Docker), TiDB Cloud Starter (production)           |
| Security      | Spring Security, JWT                                                |
| ORM           | Spring Data JPA, Hibernate                                          |
| API           | REST APIs, Axios                                                    |
| Charts        | Recharts                                                            |
| Email         | Brevo (HTTP API)                                                    |
| Image Storage | Cloudinary                                                          |
| Testing       | Vitest, React Testing Library                                       |
| Web Server    | Nginx (Docker)                                                      |
| Deployment    | Render (app), TiDB Cloud Starter (database), Docker, Docker Compose |

## 🏗️ Project Structure

```text
Money-Manager/
│
├── .env.example
├── docker-compose.yml
├── screenshots/                 # README images
│
├── moneymanager/                # Spring Boot backend
│   ├── src/main/java/in/aryandeore/moneymanager/
│   │   ├── config/              # Security and CORS
│   │   ├── controller/          # REST controllers
│   │   ├── service/             # Business logic
│   │   ├── repository/          # Spring Data JPA repositories
│   │   ├── entity/              # JPA entities
│   │   ├── dto/                 # Request/response objects
│   │   ├── security/            # JWT filter
│   │   ├── exception/           # Error responses
│   │   └── util/                # JWT utility
│   ├── Dockerfile
│   └── pom.xml
│
└── moneymanagerwebapp/          # React frontend
    ├── public/                  # Favicon and app icons
    ├── src/
    │   ├── components/          # Reusable UI components
    │   ├── pages/               # App pages
    │   ├── hooks/               # Custom hooks
    │   ├── context/             # App state
    │   ├── util/                # API setup, auth, validation helpers
    │   └── tests/               # Unit tests
    ├── Dockerfile
    ├── nginx.conf
    ├── vitest.config.js
    └── package.json
```

## ⚙️ Getting Started

### Prerequisites

- Docker Desktop with Docker Compose

### 1. Clone the Repository

```bash
git clone https://github.com/aryandeore2004/Money-Manager-Personal-Finance-Tracker.git
cd Money-Manager-Personal-Finance-Tracker
```

### 2. Configure Environment Variables

```bash
cp .env.example .env
```

Fill in your database, Brevo, JWT and Cloudinary values in `.env` (see the tables below).

### 3. Build and Run

```bash
docker compose up --build -d
```

### 4. Open the App

| Service  | URL                            |
| -------- | ------------------------------ |
| Frontend | http://localhost:5173          |
| Backend  | http://localhost:8080/api/v1.0 |
| MySQL    | localhost:3307                 |

### Useful Docker Commands

```bash
docker compose ps          # running containers
docker compose logs -f     # live logs
docker compose down        # stop everything
```

### Run Without Docker (development)

```bash
# Backend (needs Java 23, Maven and a running MySQL; set the variables below first)
cd moneymanager
mvn spring-boot:run

# Frontend
cd moneymanagerwebapp
npm install
npm run dev
```

For the frontend, create `moneymanagerwebapp/.env`:

```env
VITE_API_URL=http://localhost:8080/api/v1.0
VITE_CLOUDINARY_CLOUD_NAME=your_cloud_name
VITE_CLOUDINARY_UPLOAD_PRESET=your_upload_preset
```

## 🔐 Environment Variables

**Backend**

| Variable                     | Required | Description                                                                                             |
| ---------------------------- | -------- | ------------------------------------------------------------------------------------------------------- |
| `SPRING_DATASOURCE_URL`      | Yes      | JDBC URL, for example `jdbc:mysql://host:3306/moneymanager` (see the TiDB example below for production) |
| `SPRING_DATASOURCE_USERNAME` | Yes      | Database user                                                                                           |
| `SPRING_DATASOURCE_PASSWORD` | Yes      | Database password                                                                                       |
| `JWT_SECRET`                 | Yes      | Long random secret (at least 32 characters) used to sign tokens                                         |
| `BREVO_API_KEY`              | Yes      | Brevo API key used to send emails                                                                       |
| `MAIL_FROM`                  | Yes      | Sender address verified in Brevo                                                                        |
| `FRONTEND_URL`               | Yes      | Public URL of the frontend                                                                              |
| `ACTIVATION_URL`             | Yes      | Public URL of the backend, used to build the account activation link                                    |
| `DDL_AUTO`                   | No       | Hibernate schema mode (default `update`)                                                                |
| `SHOW_SQL`                   | No       | Set to `false` in production to keep logs clean                                                         |

**Frontend (build time)**

| Variable                        | Description                                 |
| ------------------------------- | ------------------------------------------- |
| `VITE_API_URL`                  | Backend API base URL, ending in `/api/v1.0` |
| `VITE_CLOUDINARY_CLOUD_NAME`    | Cloudinary cloud name                       |
| `VITE_CLOUDINARY_UPLOAD_PRESET` | Cloudinary unsigned upload preset           |

## ☁️ Deploying on Render

The live app is deployed from this repository. Pushing to GitHub redeploys it automatically.

**Database (TiDB Cloud Starter)**

The production database runs on [TiDB Cloud Starter](https://tidbcloud.com), which is MySQL-compatible, so the app uses the normal MySQL driver. Tables are created automatically by Hibernate on first start (`DDL_AUTO=update`).

1. Create a TiDB Cloud Starter cluster and open it, then click **Connect** (Connect With: _General_).
2. Copy the host, port (`4000`), username and password, and create a database such as `moneymanager`.
3. TiDB Cloud Starter only accepts secure (TLS) connections, so the JDBC URL needs the `sslMode` setting. Set these on the backend service:

```env
SPRING_DATASOURCE_URL=jdbc:mysql://<host>:4000/moneymanager?sslMode=VERIFY_IDENTITY&enabledTLSProtocols=TLSv1.2,TLSv1.3
SPRING_DATASOURCE_USERNAME=<username from the Connect dialog, for example xxxxxx.root>
SPRING_DATASOURCE_PASSWORD=<your TiDB password>
```

Never commit real database credentials to GitHub. Keep them in Render's environment settings.

**Backend (Docker web service, root directory `moneymanager`)**

Set the backend environment variables from the table above. For the live deployment:

```env
FRONTEND_URL=https://money-manager-frontend-1j4d.onrender.com
ACTIVATION_URL=https://money-manager-backend-zmnj.onrender.com
```

**Frontend (Static Site, root directory `moneymanagerwebapp`)**

- Build command: `npm install && npm run build`
- Publish directory: `dist`
- Environment: `VITE_API_URL=https://money-manager-backend-zmnj.onrender.com/api/v1.0` plus the two Cloudinary variables
- **Rewrite rule (important):** in the Static Site's **Redirects/Rewrites** tab add `Source: /*` → `Destination: /index.html` → `Action: Rewrite`. Without it, refreshing a page such as `/dashboard` shows "Not Found", because it is a single-page app.

If the frontend is deployed with the included Dockerfile instead, Nginx already handles this in `nginx.conf`.

## 📡 API Overview

Base URL: `/api/v1.0`. All endpoints need a `Bearer` token except the public ones marked below.

| Area            | Method and path                                                       | Description                                                                                                                                                  |
| --------------- | --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Auth (public)   | `POST /register`                                                      | Create an account and send the activation email. Returns a clear message if the email is already registered, and re-sends the link if it was never activated |
| Auth (public)   | `GET /activate?token=`                                                | Activate an account, then redirect to the app's `/login` page                                                                                                |
| Auth (public)   | `POST /login`                                                         | Log in and receive a JWT                                                                                                                                     |
| Profile         | `GET /profile`                                                        | Current user details                                                                                                                                         |
| Health (public) | `GET /health`, `/status`                                              | Check that the server is running                                                                                                                             |
| Categories      | `GET /categories`, `GET /categories/{type}`                           | List categories, or by `income` / `expense`                                                                                                                  |
| Categories      | `POST /categories`, `PUT /categories/{id}`, `DELETE /categories/{id}` | Create, update, delete                                                                                                                                       |
| Incomes         | `GET /incomes`                                                        | Current month's incomes                                                                                                                                      |
| Incomes         | `POST /incomes`, `PUT /incomes/{id}`, `DELETE /incomes/{id}`          | Create, update, delete                                                                                                                                       |
| Expenses        | `GET /expenses`                                                       | Current month's expenses                                                                                                                                     |
| Expenses        | `POST /expenses`, `PUT /expenses/{id}`, `DELETE /expenses/{id}`       | Create, update, delete                                                                                                                                       |
| Dashboard       | `GET /dashboard`                                                      | Totals and recent transactions                                                                                                                               |
| Filter          | `POST /filter`                                                        | Filter and sort transactions                                                                                                                                 |
| Reports         | `GET /reports/summary`, `/income`, `/expense`, `/export`              | Report data and export                                                                                                                                       |
| Reports         | `POST /reports/email`                                                 | Email a report                                                                                                                                               |
| Export          | `GET /excel/download/income`, `/excel/download/expense`               | Download Excel files                                                                                                                                         |
| Export          | `GET /email/income-excel`, `/email/expense-excel`                     | Email Excel files                                                                                                                                            |

## 🧪 Testing

Frontend unit tests use **Vitest** and **React Testing Library**:

```bash
cd moneymanagerwebapp
npm test            # run all tests once
npm run test:watch  # re-run on changes
```

They cover the validation, formatting and session-expiry helpers, pagination, the protected-route auto logout, the mobile navigation menu, and the income edit and category delete flows.

## 👨‍💻 Author

**Aryan Deore**

- GitHub: [@aryandeore2004](https://github.com/aryandeore2004)

---

⭐ If you find this project useful, consider giving it a star!
