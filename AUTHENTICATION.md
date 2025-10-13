# Authentication System

This blog app implements a comprehensive JWT-based authentication system with the following features:

## Features

- **User Registration**: Secure user registration with validation
- **User Login**: Email/password authentication
- **JWT Tokens**: Access and refresh token system
- **Password Security**: Bcrypt hashing with salt rounds
- **Input Validation**: Comprehensive validation for passwords, emails, and usernames
- **Authorization Middleware**: Route protection with role-based access
- **Password Change**: Secure password update functionality

## API Endpoints

### Authentication Routes

#### Register User
```
POST /api/v1/auth/register
Content-Type: application/json

{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "SecurePass123!",
  "full_name": "John Doe",
  "bio": "Blog author",
  "avatar_url": "https://example.com/avatar.jpg",
  "website_url": "https://johndoe.com"
}
```

#### Login User
```
POST /api/v1/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "SecurePass123!"
}
```

#### Refresh Token
```
POST /api/v1/auth/refresh
Content-Type: application/json

{
  "refreshToken": "your-refresh-token"
}
```

#### Change Password
```
POST /api/v1/auth/change-password
Authorization: Bearer your-access-token
Content-Type: application/json

{
  "currentPassword": "OldPass123!",
  "newPassword": "NewPass123!"
}
```

#### Get Current User
```
GET /api/v1/auth/me
Authorization: Bearer your-access-token
```

#### Logout
```
POST /api/v1/auth/logout
Authorization: Bearer your-access-token
```

## Environment Variables

Add these to your `.env` file:

```env
# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=24h
JWT_REFRESH_SECRET=your-super-secret-refresh-key-change-this-in-production
JWT_REFRESH_EXPIRES_IN=7d
```

## Password Requirements

- Minimum 8 characters
- Maximum 128 characters
- At least one uppercase letter
- At least one lowercase letter
- At least one number
- At least one special character
- Cannot be a common weak password

## Username Requirements

- Minimum 3 characters
- Maximum 30 characters
- Only letters, numbers, underscores, and hyphens
- Must start with a letter

## Using Authentication Middleware

### Protect Routes
```typescript
import { requireAuth } from '../middlewares/authentication.js';

// Require authentication
router.get('/protected', requireAuth, (req, res) => {
  const user = req.user; // { id, email, isAdmin }
  res.json({ message: 'Protected route', user });
});
```

### Require Admin Access
```typescript
import { requireAdmin } from '../middlewares/authentication.js';

// Require admin authentication
router.get('/admin', requireAdmin, (req, res) => {
  res.json({ message: 'Admin only route' });
});
```

### Optional Authentication
```typescript
import { optionalAuth } from '../middlewares/authentication.js';

// Optional authentication (user may or may not be logged in)
router.get('/public', optionalAuth, (req, res) => {
  const user = req.user; // undefined if not authenticated
  res.json({ message: 'Public route', user });
});
```

## Response Format

### Successful Authentication
```json
{
  "user": {
    "id": 1,
    "username": "johndoe",
    "email": "john@example.com",
    "full_name": "John Doe",
    "bio": "Blog author",
    "avatar_url": "https://example.com/avatar.jpg",
    "website_url": "https://johndoe.com",
    "is_active": true,
    "is_admin": false,
    "created_at": "2024-01-01T00:00:00.000Z",
    "updated_at": "2024-01-01T00:00:00.000Z"
  },
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Error Responses
```json
{
  "message": "Validation failed",
  "details": "Password must contain at least one uppercase letter"
}
```

## Security Features

- **Password Hashing**: Bcrypt with 12 salt rounds
- **JWT Security**: Separate secrets for access and refresh tokens
- **Input Sanitization**: XSS protection through input sanitization
- **Validation**: Comprehensive input validation
- **Token Expiration**: Configurable token lifetimes
- **Rate Limiting**: Can be added to prevent brute force attacks

## Frontend Integration

### Storing Tokens
```javascript
// Store tokens in localStorage or httpOnly cookies
localStorage.setItem('accessToken', response.accessToken);
localStorage.setItem('refreshToken', response.refreshToken);
```

### Making Authenticated Requests
```javascript
const token = localStorage.getItem('accessToken');
fetch('/api/v1/auth/me', {
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  }
});
```

### Handling Token Refresh
```javascript
async function refreshAccessToken() {
  const refreshToken = localStorage.getItem('refreshToken');
  const response = await fetch('/api/v1/auth/refresh', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refreshToken })
  });
  
  if (response.ok) {
    const data = await response.json();
    localStorage.setItem('accessToken', data.accessToken);
    localStorage.setItem('refreshToken', data.refreshToken);
  }
}
```
