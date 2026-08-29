# ☕ Coffee Shop Management System

## 📌 Overview

A full-stack Coffee Shop Management System developed using Java Spring Boot, MySQL, HTML, CSS, and JavaScript.

The system allows customers to register and log in, view the coffee menu, add items to their cart, place orders, and view their order history. An admin can manage coffee products, view orders, and monitor dashboard statistics.

## ✨ Features

### 👤 Customer

* Register and Login
* View Coffee Menu
* Add Coffee to Cart
* Place Orders
* View Order History

### 👨‍💼 Admin

* Secure Admin Login
* Add Coffee
* Edit Coffee
* Delete Coffee
* View All Orders
* View Dashboard Statistics

## 🛠️ Technologies Used

### Backend

* Java
* Spring Boot
* Spring Security
* JWT Authentication
* Spring Data JPA
* Hibernate
* Maven

### Frontend

* HTML5
* CSS3
* JavaScript

### Database

* MySQL
* MySQL Workbench

### Tools

* Eclipse
* VS Code
* Git
* GitHub
* Postman

## 🏗️ Project Architecture

```text
Frontend (HTML + CSS + JavaScript)
              ↓
        REST API Requests
              ↓
      Spring Boot Backend
              ↓
   Controller → Service → Repository
              ↓
        JPA / Hibernate
              ↓
           MySQL
```

## 🔄 Application Workflow

### Customer Workflow

```text
Register / Login
       ↓
JWT Authentication
       ↓
View Coffee Menu
       ↓
Add Coffee to Cart
       ↓
Checkout
       ↓
Place Order
       ↓
View Order History
```

### Admin Workflow

```text
Admin Login
     ↓
Admin Dashboard
     ↓
Manage Coffee
 ┌───┼────┐
 ↓   ↓    ↓
Add Edit Delete
     ↓
View All Orders
     ↓
Dashboard Statistics
```

## 🔐 Authentication & Security

The application uses Spring Security and JWT Authentication to secure user access.

* User authentication is handled through login.
* JWT is used for authenticated requests.
* Protected functionality is restricted to authorized users.
* Admin functionality is accessible only to authorized administrators.

## 🗄️ Database

MySQL is used as the relational database for storing application data.

The system manages data related to:

* Users
* Coffee Products
* Cart
* Orders
* Order Items

Spring Data JPA and Hibernate are used to communicate with the MySQL database.

## 🔌 API Modules

The backend provides REST APIs for:

* Authentication
* Coffee Management
* Cart Management
* Order Management
* Admin Dashboard

## 📸 Screenshots

### 🏠 Home Page

![Home Page](Screenshots/1_home.png)

### 🔐 Login Page

![Login Page](Screenshots/2_login.png)

### ☕ Coffee Menu

![Coffee Menu](Screenshots/3_menu.png)

### 🛒 Cart

![Cart](Screenshots/4_cart.png)

### 💳 Checkout

![Checkout](Screenshots/5_checkout.png)

### 👨‍💼 Admin Page

![Admin Page](Screenshots/6_adminpage.png)

### ☕ Add Coffee

![Add Coffee](Screenshots/7_addCoffee.png)

### ⚙️ Manage Coffee

![Manage Coffee](Screenshots/8_manage.png)

### 📦 Orders

![Orders](Screenshots/9_orders.png)

### 📋 All Orders

![All Orders](Screenshots/10_All_orders.png)

## 🚀 How to Run

### Prerequisites

* Java JDK
* Maven
* MySQL
* Eclipse or VS Code
* Web Browser

### 1. Clone the Repository

```bash
git clone https://github.com/payal-207/Coffee-Shop-Management-System.git
```

### 2. Configure MySQL

Create the required MySQL database and configure the database connection in the Spring Boot application.

Update the database username and password in the application configuration file.

### 3. Run the Backend

Open the backend project in Eclipse or VS Code and run the Spring Boot application.

You can also use:

```bash
mvn spring-boot:run
```

### 4. Run the Frontend

Open the frontend project using VS Code and run it using a local development server such as Live Server.

### 5. Test the Application

Use the frontend to interact with the application and Postman to test the REST APIs.

## 🧪 Testing

The REST APIs can be tested using Postman for:

* User Registration
* User Login
* Coffee Management
* Cart Operations
* Order Operations
* Admin Operations

## 🔮 Future Enhancements

* Online Payment Integration
* Order Status Tracking
* Email Notifications
* Product Search and Filtering
* Customer Reviews and Ratings
* Cloud Deployment

## 👩‍💻 Author

**Payal Yelure**

CSE Student | Java Full Stack Developer | Machine Learning Enthusiast

[GitHub](https://github.com/payal-207)
