# Lost & Found Connect

A comprehensive web platform for connecting people who have lost items with those who have found them.

## Features

### User Management
- User registration, login, and profile management
- Email verification upon registration
- User rating/reputation system

### Item Management
- Create and manage "Lost" and "Found" item listings
- Multi-image upload (up to 5 images per item)
- Location selection with advanced mapping
- Mark items as "Recovered" or "Returned"

### Search & Discovery
- Keyword-based search across item names and descriptions
- Filtering by item type and categories
- Proximity search with map visualization
- Visual display of search results on interactive maps

### Communication
- In-app messaging system
- Email notifications for messages and potential matches
- Real-time notifications

### Administrative Features
- Admin dashboard for content moderation
- User management (view, suspend, delete accounts)
- Analytics and reporting
- Premium listing options with payment integration

## Technology Stack

### Frontend
- **React** - Dynamic, component-based UI
- **JavaScript** - Modern JavaScript (ES6+)
- **Material-UI** - Modern, responsive design components
- **React Router** - Client-side routing
- **Axios** - HTTP client for API communication
- **React Query** - Data fetching and caching

### Backend
- **Spring Boot** - Robust RESTful API
- **Spring Security** - Authentication and authorization
- **Spring Data JPA** - Database operations
- **Spring Mail** - Email services
- **JWT** - Token-based authentication

### Database
- **MySQL** - Relational database

### Third-Party Integrations
- **Google Maps API** - Geolocation and mapping
- **Stripe API** - Payment processing
- **Social Media APIs** - Sharing functionality

## Project Structure

```
khojna/
├── frontend/                 # React frontend application
│   ├── public/
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/          # Page components
│   │   ├── services/       # API services
│   │   ├── hooks/          # Custom React hooks
│   │   ├── utils/          # Utility functions
│   │   └── contexts/       # React contexts
│   └── package.json
├── backend/                 # Spring Boot backend application
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   │   └── com/lostfound/
│   │   │   │       ├── controller/    # REST controllers
│   │   │   │       ├── service/       # Business logic
│   │   │   │       ├── repository/    # Data access layer
│   │   │   │       ├── model/         # Entity models
│   │   │   │       ├── dto/           # Data transfer objects
│   │   │   │       ├── config/        # Configuration classes
│   │   │   │       ├── security/      # Security configuration
│   │   │   │       └── exception/     # Exception handling
│   │   │   └── resources/
│   │   │       └── application.yml
│   │   └── test/
│   └── pom.xml
├── docker-compose.yml       # Local development setup
└── README.md
```

## Quick Start

### Prerequisites
- Java 17 or higher
- Node.js 18 or higher
- Docker and Docker Compose
- MySQL (or use Docker)

### Local Development Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd khojna
   ```

2. **Start the database**
   ```bash
   docker-compose up -d mysql
   ```

3. **Start the backend**
   ```bash
   cd backend
   ./mvnw spring-boot:run
   ```

4. **Start the frontend**
   ```bash
   cd frontend
   npm install
   npm start
   ```

5. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8080
   - API Documentation: http://localhost:8080/swagger-ui.html

## Environment Variables

### Backend (.env)
```env
# Database
DB_URL=jdbc:mysql://localhost:3306/lostfound
DB_USERNAME=root
DB_PASSWORD=password

# JWT
JWT_SECRET=your-jwt-secret-key
JWT_EXPIRATION=86400000

# Email
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USERNAME=your-email@gmail.com
SMTP_PASSWORD=your-app-password

# Google Maps
GOOGLE_MAPS_API_KEY=your-google-maps-api-key

# Stripe
STRIPE_SECRET_KEY=your-stripe-secret-key
STRIPE_PUBLISHABLE_KEY=your-stripe-publishable-key
```

### Frontend (.env)
```env
REACT_APP_API_URL=http://localhost:8080/api
REACT_APP_GOOGLE_MAPS_API_KEY=your-google-maps-api-key
REACT_APP_STRIPE_PUBLISHABLE_KEY=your-stripe-publishable-key
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/verify-email` - Email verification
- `POST /api/auth/refresh` - Refresh JWT token

### Items
- `GET /api/items` - Get items with filters
- `POST /api/items` - Create new item
- `GET /api/items/{id}` - Get item by ID
- `PUT /api/items/{id}` - Update item
- `DELETE /api/items/{id}` - Delete item
- `POST /api/items/{id}/images` - Upload item images

### Messages
- `GET /api/messages` - Get user messages
- `POST /api/messages` - Send message
- `PUT /api/messages/{id}/read` - Mark message as read

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `GET /api/users/{id}` - Get user by ID

### Admin
- `GET /api/admin/items` - Get all items (admin)
- `GET /api/admin/users` - Get all users (admin)
- `PUT /api/admin/users/{id}/suspend` - Suspend user (admin)

## Deployment

### Docker Deployment
```bash
# Build and run with Docker Compose
docker-compose up --build
```

### Manual Deployment
1. **Database**: Set up MySQL database
2. **Backend**: Deploy Spring Boot JAR to server
3. **Frontend**: Build and deploy to web server
4. **Images**: Store in local file system or cloud storage
5. **Email**: Configure SMTP settings

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please contact the development team or create an issue in the repository. 