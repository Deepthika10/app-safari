# CitySafari - Indian Travel & Food Discovery Platform

A full-stack web application for discovering travel information and authentic Indian restaurants across India.

## 🌟 Features

- **User Authentication**: Complete registration and login system with MySQL database
- **Indian Restaurant Discovery**: Search for authentic Indian restaurants by coordinates
- **Regional Cuisine Coverage**: North Indian, South Indian, Bengali, Rajasthani, Goan, and more
- **Interactive Location Search**: Quick access to major Indian cities
- **Responsive Design**: Modern, mobile-friendly interface
- **Sample Data Integration**: Rich fallback data when APIs are unavailable

## 🍛 Restaurant Categories

- **Regional Cuisines**: Punjabi, Tamil, Bengali, Rajasthani, Goan, Maharashtrian
- **Street Food**: Chaat, Pani Puri, Bhel Puri, Local Specialties
- **Fine Dining**: Traditional Indian fine dining experiences
- **Sweets & Desserts**: Indian mithai, traditional sweets
- **Biryani Houses**: Hyderabadi and Lucknowi biryani specialists
- **Coastal Cuisine**: Fresh seafood and coastal Indian flavors

## 🏙️ Supported Indian Cities

Mumbai, Delhi, Bangalore, Chennai, Kolkata, Hyderabad, Pune, Jaipur, Ahmedabad, Goa, Coimbatore, Guwahati

## 🛠️ Tech Stack

### Frontend
- **React 19.1.1** with TypeScript
- **Tailwind CSS** for styling
- **React Router** for navigation
- **Axios** for API communication

### Backend
- **Spring Boot 2.7.18**
- **MySQL 8** database
- **Maven** for dependency management
- **JPA/Hibernate** for database operations

## 📦 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- Java JDK 8 or higher
- MySQL Server
- Git

### Database Setup
```sql
CREATE DATABASE citysafari;
CREATE USER 'citysafari_user'@'localhost' IDENTIFIED BY 'your_password';
GRANT ALL PRIVILEGES ON citysafari.* TO 'citysafari_user'@'localhost';
```

### Backend Setup
```bash
cd backend-simple
java -jar target/citysafari-backend-simple-1.0.0.jar
```
Backend runs on `http://localhost:8080`

### Frontend Setup
```bash
cd frontend
npm install
npm start
```
Frontend runs on `http://localhost:3000`

## 🚀 Usage

1. **Register/Login**: Create an account or login to access features
2. **Explore Restaurants**: Browse Indian restaurants by location
3. **Search by Coordinates**: Enter latitude/longitude for precise searches
4. **Quick Locations**: Use preset buttons for major Indian cities
5. **View Details**: See restaurant information, ratings, and descriptions

## 📱 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/test` - Test backend connectivity

### Restaurants
- `GET /api/food?lat={lat}&lng={lng}` - Get restaurants by coordinates

### Other Services
- `GET /api/weather?destination={city}` - Weather information
- `POST /api/translate` - Text translation services

## 🗄️ Database Schema

### Users Table
```sql
CREATE TABLE users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    first_name VARCHAR(50),
    last_name VARCHAR(50),
    phone_number VARCHAR(15),
    role VARCHAR(20) DEFAULT 'USER',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

## 🌟 Current Status

- ✅ User Registration & Authentication (MySQL) - 9 users registered
- ✅ Indian Restaurant Discovery with Sample Data
- ✅ Regional Cuisine Categories
- ✅ Responsive Design
- ✅ Indian City Location Support
- 🚫 Travel Report Modal (Temporarily disabled)

## 🔧 Configuration

Frontend `.env`:
```
REACT_APP_API_URL=http://localhost:8080/api
```

Backend `application.properties`:
```properties
server.port=8080
spring.datasource.url=jdbc:mysql://localhost:3306/citysafari
spring.datasource.username=citysafari_user
spring.datasource.password=your_password
```

## 📄 License

This project is licensed under the MIT License.

---

**Made with 🇮🇳 for exploring India's rich culinary heritage**
