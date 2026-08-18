# Service On Call

Service On Call is a full-stack local service marketplace that helps customers find and request services from nearby professionals such as plumbers, electricians, carpenters, cleaners, and AC repair technicians.

## Features

- Customer signup and login
- PostgreSQL-backed user management
- Service category browsing
- Nearby professional listings
- Professional profile pages
- Service booking form
- Booking confirmation flow
- REST APIs using Spring Boot
- React frontend with React Router

## Tech Stack

### Frontend
- React
- JavaScript
- React Router
- HTML
- CSS
- Vite

### Backend
- Java
- Spring Boot
- Spring Data JPA
- Hibernate
- REST APIs

### Database
- PostgreSQL

### Tools
- Git
- GitHub
- Maven
- VS Code

## Architecture

React Frontend
        ↓
REST API
        ↓
Spring Boot
        ↓
Service Layer
        ↓
Repository Layer
        ↓
PostgreSQL

## Project Structure

```text
service-on-call/
├── frontend/
│   └── src/
│       ├── components/
│       └── pages/
├── src/
│   └── main/
│       ├── java/
│       │   └── com/serviceoncall/serviceoncall/
│       │       ├── controller/
│       │       ├── dto/
│       │       ├── entity/
│       │       ├── repository/
│       │       └── service/
│       └── resources/
├── pom.xml
└── README.md
