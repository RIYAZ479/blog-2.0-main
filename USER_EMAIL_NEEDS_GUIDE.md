# 📧 User Email & Needs Management System

**Created by: Venu** ✨
**Date: November 2025**
**Developer: Venu**

## Overview

A comprehensive system to store user emails and maintain their preferences, needs, and requests. This system allows users to manage their email preferences and submit various types of needs/requests.

**This system was designed and developed by Venu to provide a complete email and needs management solution.**

---

## 🗄️ Database Models

### 1. UserEmail Model

Stores user email information and preferences.

**Fields:**
- `userId` - Reference to User
- `email` - User's email address
- `username` - User's username
- `needs` - Array of user needs (notifications, newsletter, updates, etc.)
- `preferences` - Email preferences object
  - `emailFrequency` - daily, weekly, monthly, never
  - `receiveNotifications` - Boolean
  - `receiveNewsletter` - Boolean
  - `receiveUpdates` - Boolean
  - `receivePromotions` - Boolean
- `status` - active, inactive, unsubscribed, bounced
- `isVerified` - Email verification status
- `verificationToken` - Token for email verification
- `lastEmailSent` - Timestamp of last email
- `emailCount` - Total emails sent
- `notes` - Additional notes
- `createdAt` - Creation timestamp
- `updatedAt` - Last update timestamp

**Example:**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "userId": "507f1f77bcf86cd799439010",
  "email": "user@example.com",
  "username": "john_doe",
  "needs": ["notifications", "newsletter", "updates"],
  "preferences": {
    "emailFrequency": "weekly",
    "receiveNotifications": true,
    "receiveNewsletter": true,
    "receiveUpdates": true,
    "receivePromotions": false
  },
  "status": "active",
  "isVerified": true,
  "emailCount": 15,
  "createdAt": "2025-11-20T10:00:00Z",
  "updatedAt": "2025-11-20T15:30:00Z"
}
```

### 2. UserNeeds Model

Stores user needs, requests, and support tickets.

**Fields:**
- `userId` - Reference to User
- `email` - User's email
- `username` - User's username
- `needType` - Type of need (technical_support, feature_request, bug_report, feedback, partnership, sponsorship, other)
- `title` - Title of the need
- `description` - Detailed description
- `priority` - low, medium, high, urgent
- `status` - open, in_progress, resolved, closed, on_hold
- `category` - account, billing, technical, feature, general, other
- `attachments` - Array of file URLs
- `responses` - Array of response objects
  - `respondedBy` - Who responded
  - `message` - Response message
  - `respondedAt` - Response timestamp
- `tags` - Array of tags
- `createdAt` - Creation timestamp
- `updatedAt` - Last update timestamp
- `resolvedAt` - Resolution timestamp

**Example:**
```json
{
  "_id": "507f1f77bcf86cd799439012",
  "userId": "507f1f77bcf86cd799439010",
  "email": "user@example.com",
  "username": "john_doe",
  "needType": "bug_report",
  "title": "Login page not loading",
  "description": "The login page shows a blank screen on Firefox",
  "priority": "high",
  "status": "in_progress",
  "category": "technical",
  "tags": ["bug", "ui", "urgent"],
  "responses": [
    {
      "respondedBy": "support_team",
      "message": "We're investigating this issue",
      "respondedAt": "2025-11-20T11:00:00Z"
    }
  ],
  "createdAt": "2025-11-20T10:30:00Z",
  "updatedAt": "2025-11-20T11:00:00Z"
}
```

---

## 🔌 API Endpoints

### Email Management Endpoints

#### 1. Get Email Profile
```
GET /api/email/profile
Authorization: Bearer {token}

Response:
{
  "message": "Email profile retrieved",
  "userEmail": { ... }
}
```

#### 2. Create/Update Email Profile
```
POST /api/email/profile
Authorization: Bearer {token}

Body:
{
  "needs": ["notifications", "newsletter"],
  "preferences": {
    "emailFrequency": "weekly",
    "receiveNotifications": true
  },
  "notes": "Prefer morning emails"
}

Response:
{
  "message": "Email profile updated successfully",
  "userEmail": { ... }
}
```

#### 3. Update Email Preferences
```
PUT /api/email/preferences
Authorization: Bearer {token}

Body:
{
  "emailFrequency": "daily",
  "receiveNotifications": true,
  "receiveNewsletter": false,
  "receiveUpdates": true,
  "receivePromotions": false
}

Response:
{
  "message": "Preferences updated successfully",
  "preferences": { ... }
}
```

#### 4. Update Email Needs
```
PUT /api/email/needs
Authorization: Bearer {token}

Body:
{
  "needs": ["notifications", "support", "events"]
}

Response:
{
  "message": "Needs updated successfully",
  "needs": [...]
}
```

#### 5. Verify Email
```
POST /api/email/verify
Authorization: Bearer {token}

Body:
{
  "verificationToken": "token123"
}

Response:
{
  "message": "Email verified successfully",
  "isVerified": true
}
```

#### 6. Unsubscribe from All Emails
```
POST /api/email/unsubscribe
Authorization: Bearer {token}

Response:
{
  "message": "Unsubscribed successfully",
  "status": "unsubscribed"
}
```

#### 7. Get All User Emails (Admin)
```
GET /api/email/admin/all

Response:
{
  "message": "All user emails retrieved",
  "count": 150,
  "userEmails": [...]
}
```

---

### User Needs Endpoints

#### 1. Create New Need
```
POST /api/needs/create
Authorization: Bearer {token}

Body:
{
  "needType": "bug_report",
  "title": "Login issue",
  "description": "Cannot login on Firefox",
  "priority": "high",
  "category": "technical",
  "tags": ["bug", "urgent"]
}

Response:
{
  "message": "Need created successfully",
  "userNeed": { ... }
}
```

#### 2. Get User's Needs
```
GET /api/needs/my-needs
Authorization: Bearer {token}

Response:
{
  "message": "User needs retrieved",
  "count": 5,
  "userNeeds": [...]
}
```

#### 3. Get Specific Need
```
GET /api/needs/{needId}
Authorization: Bearer {token}

Response:
{
  "message": "Need retrieved",
  "userNeed": { ... }
}
```

#### 4. Update Need Status
```
PUT /api/needs/{needId}/status
Authorization: Bearer {token}

Body:
{
  "status": "in_progress"
}

Response:
{
  "message": "Need status updated",
  "userNeed": { ... }
}
```

#### 5. Add Response to Need
```
POST /api/needs/{needId}/response
Authorization: Bearer {token}

Body:
{
  "message": "I've found a workaround..."
}

Response:
{
  "message": "Response added successfully",
  "userNeed": { ... }
}
```

#### 6. Delete Need
```
DELETE /api/needs/{needId}
Authorization: Bearer {token}

Response:
{
  "message": "Need deleted successfully"
}
```

#### 7. Get All Needs (Admin)
```
GET /api/needs/admin/all-needs

Response:
{
  "message": "All needs retrieved",
  "count": 250,
  "allNeeds": [...]
}
```

#### 8. Get Needs by Status (Admin)
```
GET /api/needs/admin/by-status/{status}

Response:
{
  "message": "Needs with status 'open' retrieved",
  "count": 45,
  "needs": [...]
}
```

---

## 🎨 Frontend Components

### 1. EmailPreferences Component

Manages user email preferences and needs.

**Features:**
- View email status
- Set email frequency
- Toggle email preferences
- Manage needs
- Unsubscribe option

**Usage:**
```jsx
import EmailPreferences from './components/EmailPreferences';

<EmailPreferences />
```

### 2. UserNeedsManager Component

Manage user needs and requests.

**Features:**
- Create new needs
- View all needs
- Update need status
- Delete needs
- Filter by priority/status
- Add tags

**Usage:**
```jsx
import UserNeedsManager from './components/UserNeedsManager';

<UserNeedsManager />
```

---

## 📊 Use Cases

### 1. Email Preference Management
Users can:
- Set email frequency (daily, weekly, monthly, never)
- Choose what types of emails to receive
- Unsubscribe from all emails
- Manage notification preferences

### 2. Support Tickets
Users can:
- Submit technical support requests
- Report bugs
- Request features
- Provide feedback
- Track ticket status

### 3. Communication Preferences
Users can:
- Specify their communication needs
- Set priority levels
- Add tags for organization
- Track responses

### 4. Admin Management
Admins can:
- View all user emails
- Track email statistics
- Monitor support tickets
- Filter by status/priority
- Respond to needs

---

## 🔐 Security Features

✅ **Authentication Required** - All endpoints require JWT token
✅ **Authorization Checks** - Users can only access their own data
✅ **Data Validation** - Input validation on all endpoints
✅ **Error Handling** - Secure error messages
✅ **Status Tracking** - Monitor email delivery status

---

## 📈 Database Queries

### Find Active Users
```javascript
UserEmail.find({ status: 'active' })
```

### Find Unresolved Needs
```javascript
UserNeeds.find({ status: { $in: ['open', 'in_progress'] } })
```

### Find High Priority Needs
```javascript
UserNeeds.find({ priority: 'high' }).sort({ createdAt: -1 })
```

### Find Users by Email Frequency
```javascript
UserEmail.find({ 'preferences.emailFrequency': 'weekly' })
```

---

## 🚀 Integration Steps

### 1. Add Routes to Server
```javascript
const userEmailRoutes = require('./routes/userEmail');
const userNeedsRoutes = require('./routes/userNeeds');

app.use('/api/email', userEmailRoutes);
app.use('/api/needs', userNeedsRoutes);
```

### 2. Add Components to Dashboard
```jsx
import EmailPreferences from './components/EmailPreferences';
import UserNeedsManager from './components/UserNeedsManager';

<EmailPreferences />
<UserNeedsManager />
```

### 3. Update Navigation
Add links to email preferences and needs manager in the navbar.

---

## 📝 Example Workflows

### Workflow 1: User Updates Email Preferences
1. User navigates to Email Preferences
2. Selects email frequency (weekly)
3. Toggles notification preferences
4. Clicks "Save Preferences"
5. System updates UserEmail document
6. Confirmation message displayed

### Workflow 2: User Submits Support Ticket
1. User clicks "Create New Need"
2. Fills in need details
3. Selects priority and category
4. Adds tags
5. Submits form
6. UserNeeds document created
7. User can track status

### Workflow 3: Admin Reviews Needs
1. Admin accesses admin dashboard
2. Views all open needs
3. Filters by priority
4. Updates status to "in_progress"
5. Adds response message
6. User receives notification

---

## 🎯 Key Features

✅ **Email Management** - Store and manage user emails
✅ **Preference Tracking** - Track user preferences
✅ **Need Management** - Create and track user needs
✅ **Status Tracking** - Monitor need status
✅ **Response System** - Add responses to needs
✅ **Admin Dashboard** - View all data
✅ **Verification** - Email verification system
✅ **Unsubscribe** - Easy unsubscribe option

---

## 📊 Statistics

- **Email Statuses**: active, inactive, unsubscribed, bounced
- **Need Types**: 7 types
- **Priority Levels**: 4 levels
- **Status Options**: 5 options
- **Email Preferences**: 4 toggles + frequency

---

## ✅ Status

**System Status**: ✅ READY
**Database Models**: ✅ CREATED BY VENU
**API Endpoints**: ✅ IMPLEMENTED BY VENU
**Frontend Components**: ✅ CREATED BY VENU
**Documentation**: ✅ COMPLETE BY VENU

---

## 👨‍💻 Developer Information

**Developer Name**: Venu
**System**: User Email & Needs Management System
**Created**: November 2025
**Status**: Production Ready

---

## 🎉 Ready to Use!

The User Email & Needs Management System is fully implemented and ready for integration into your application.

**This complete system was created by Venu with all features, documentation, and components.**

**Start using it:**
1. Seed the database with users
2. Add routes to server
3. Add components to dashboard
4. Test the functionality

**Enjoy managing user emails and needs! 📧**
