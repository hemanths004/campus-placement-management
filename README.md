# Campus Placement Management System

## Overview

A full‑stack **Campus Placement Management System** built with a **Spring Boot** backend (multi‑module Maven) and a **React** frontend powered by **Vite**. The application supports:
- Student registration and Google OAuth authentication
- In‑charge (admin) portal for creating, editing, and deleting job opportunities
- Application tracking, resume uploads, and interview scheduling
- RESTful APIs with CORS configuration for seamless frontend‑backend integration

## Project Structure

```
mini_project/
├─ model/           # Shared library – JPA entities, repositories, and business logic
├─ controller/      # Spring Boot application (backend) – REST controllers & services
├─ view/            # React + Vite frontend
│   ├─ src/         # React components, pages, hooks
│   ├─ public/      # Static assets (index.html, favicons)
│   └─ package.json # npm scripts and dependencies
└─ pom.xml          # Parent Maven pom aggregating modules
```

## Prerequisites

- **Java 17** (or later) – `java -version`
- **Maven Wrapper** (included) – no separate Maven installation required
- **Node.js 20+** and **npm** – `node -v && npm -v`
- MySQL database (configured in `controller/src/main/resources/application.properties`)

## Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/hemanths004/campus-placement-management.git
cd campus-placement-management
```

### 2. Backend (Spring Boot)
```bash
# From the project root
cd controller
./mvnw clean install   # builds all modules
./mvnw spring-boot:run # starts the API on http://localhost:8080
```
The backend will automatically create the MySQL schema if it does not exist.

### 3. Frontend (React + Vite)
```bash
cd ../view
npm install            # install dependencies (run once)
npm run dev            # starts dev server on http://localhost:5173
```
The Vite dev server proxies API calls to `http://localhost:8080` (CORS is already configured).

### 4. Running Tests
```bash
# From the project root (runs both backend and frontend tests)
./mvnw test            # JUnit tests for backend
cd view && npm run test # if you add Jest/React Testing Library tests
```

## Configuration

- **Database** – adjust the MySQL URL, username, and password in `controller/src/main/resources/application.properties`.
- **CORS** – the backend allows requests from `http://localhost:5173`. Update the `allowed-origins` property if you deploy elsewhere.
- **Port Customisation** – Vite defaults to `5173` and Spring Boot to `8080`. You can change them in `vite.config.ts` and `application.properties` respectively.

## Contributing

1. Fork the repo
2. Create a feature branch (`git checkout -b feature/xyz`)
3. Commit your changes and push
4. Open a Pull Request

Please follow the existing code style and run `npm run lint` / `mvn spotless:apply` before submitting.

## License

This project is licensed under the **MIT License** – see the `LICENSE` file for details.

---

*Happy coding!*
