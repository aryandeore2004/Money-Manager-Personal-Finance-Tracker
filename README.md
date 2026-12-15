# 💰 Money Manager – Personal Finance Tracker

A full-stack personal finance management application built using **React, Spring Boot, and MySQL**. It helps users manage income, track expenses, organize transactions, and analyze their financial activities through interactive dashboards and reports.

The application is Dockerized using Docker Compose for easy setup and execution.

## 🚀 Features

- **Authentication:** User registration, login, JWT authentication and email-based account activation.
- **Dashboard:** Financial overview with total income, expenses, balance and recent transactions.
- **Income Management:** Add, view, categorize, delete and export income records.
- **Expense Management:** Track expenses, manage transactions and export expense records.
- **Category Management:** Create and organize custom income and expense categories.
- **Transaction Filtering:** Filter and analyze financial records.
- **Reports & Analytics:** Income and expense analysis, category-wise breakdowns, interactive charts and Excel exports.
- **Email Integration:** Send financial reports through Brevo SMTP.
- **Profile Management:** Manage user details and upload profile images using Cloudinary.
- **Docker Support:** Separate containers for frontend, backend and MySQL, managed through Docker Compose.

## 🛠️ Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, JavaScript, Vite, CSS |
| Backend | Java 23, Spring Boot 3.5.5 |
| Database | MySQL 8.4 |
| Security | Spring Security, JWT |
| ORM | Spring Data JPA, Hibernate |
| API | REST APIs, Axios |
| Charts | Recharts |
| Email | Brevo SMTP |
| Image Storage | Cloudinary |
| Web Server | Nginx |
| Containerization | Docker, Docker Compose |
| Version Control | Git, GitHub |

## 🏗️ Project Structure

```text
Money-Manager/
│
├── .env.example
├── .gitignore
├── docker-compose.yml
│
├── moneymanager/          # Spring Boot Backend
│   ├── src/
│   ├── Dockerfile
│   └── pom.xml
│
└── moneymanagerwebapp/    # React Frontend
    ├── src/
    ├── Dockerfile
    ├── nginx.conf
    └── package.json
```

## ⚙️ Getting Started

### Prerequisites
- Docker Desktop
- Docker Compose

### 1. Clone the Repository

```bash
git clone https://github.com/aryandeore2004/Money-Manager-Personal-Finance-Tracker.git
cd Money-Manager-Personal-Finance-Tracker
```

### 2. Configure Environment Variables

Create your local `.env` file using the example:

```bash
cp .env.example .env
```

Update the database, Brevo SMTP, JWT and Cloudinary credentials in `.env`.

### 3. Build and Run

```bash
docker compose up --build -d
```

### 4. Access the Application

| Service | URL |
|---|---|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:8080/api/v1.0 |
| MySQL | localhost:3307 |

### Docker Commands

```bash
# View running containers
docker compose ps

# View application logs
docker compose logs -f

# Stop containers
docker compose down
```

## 📸 Screenshots

Add screenshots of the dashboard, income and expense management, and reports here.

## 👨‍💻 Author

**Aryan Deore**

- GitHub: [@aryandeore2004](https://github.com/aryandeore2004)

---

⭐ If you find this project useful, consider giving it a star!
