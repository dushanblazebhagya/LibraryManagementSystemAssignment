# Library Management System

A simple full-stack Library Management System built as part of a Software Engineering Internship Assignment. This application allows users to Create, Read, Update, and Delete (CRUD) book records using a C# .NET backend and a React + TypeScript frontend.

## Tech Stack

### Backend
- **C# .NET 10**
- **Entity Framework Core**
- **SQLite Database**
- **Visual Studio 2022**
- **RESTful API Architecture**

### Frontend
- **React**
- **TypeScript**
- **Axios (API calls)**

## Features

### Authentication
- Login
- Signup
- JWT-based authentication

### Book Management (CRUD)
- Create new book records
- View list of books
- Update book information
- Delete book records

## How to Run the Project

### Backend Setup (C# .NET)

1. Open the backend project in Visual Studio 2022.
2. Visual Studio will automatically restore NuGet packages.
3. If needed, restore manually:
   ```bash
   dotnet restore
4. Apply database migrations:
   ```bash
   dotnet ef database update
5. Run the backend:
   ```bash
   dotnet run

The backend will run on: http://localhost:5226


### Frontend Setup (React + TypeScript)

1. Open the frontend folder in Visual Studio Code.
2. Install dependencies:
   ```bash
   npm install
3. Start the frontend application:
   ```bash
   npm start

The frontend will run on: http://localhost:3000


  
