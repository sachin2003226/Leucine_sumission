# Equipment Tracker

A full-stack web application for managing equipment inventory with CRUD operations, search, filter, and sort functionality.

## Features

- ✅ View all equipment in a table format
- ✅ Add new equipment
- ✅ Edit existing equipment
- ✅ Delete equipment
- ✅ Search functionality
- ✅ Sort by any column
- ✅ Form validation
- ✅ Responsive design
- ✅ Mobile-friendly interface

## Tech Stack

**Frontend:**
- React 18
- Lucide React (for icons)
- CSS-in-JS styling

**Backend:**
- Node.js
- Express.js
- MongoDB with Mongoose
- CORS enabled

## Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v14 or higher)
- MongoDB (Community Edition)
- npm or yarn

## Installation & Setup

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd equipment-tracker
```

### 2. Backend Setup
```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file
echo "PORT=5000" > .env
echo "MONGODB_URI=mongodb://localhost:27017/equipment-tracker" >> .env

# Start MongoDB (if not running)
# On macOS: brew services start mongodb-community
# On Linux: sudo systemctl start mongod
# On Windows: net start MongoDB

# Start the backend server
npm run dev
```

The backend will run on `http://localhost:5000`

### 3. Frontend Setup
```bash
# Open a new terminal and navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the frontend development server
npm start
```

The frontend will run on `http://localhost:3000`

## Project Structure
```
equipment-tracker/
├── backend/
│   ├── server.js           # Main server file
│   ├── package.json        # Backend dependencies
│   ├── .env               # Environment variables
│   └── .gitignore
│
├── frontend/
│   ├── src/
│   │   ├── App.js         # Main React component
│   │   └── index.js       # Entry point
│   ├── package.json       # Frontend dependencies
│   └── public/
│
└── README.md
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/equipment` | Get all equipment |
| GET | `/api/equipment/:id` | Get single equipment |
| POST | `/api/equipment` | Create new equipment |
| PUT | `/api/equipment/:id` | Update equipment |
| DELETE | `/api/equipment/:id` | Delete equipment |

## Equipment Schema
```javascript
{
  name: String (required),
  type: String (Machine/Vessel/Tank/Mixer),
  status: String (Active/Inactive/Under Maintenance),
  lastCleanedDate: Date (required),
  timestamps: true
}
```

## Assumptions Made

1. **Single User System**: No authentication or multi-user support implemented
2. **Local MongoDB**: Database runs locally (not cloud-hosted)
3. **Date Validation**: Last cleaned date cannot be in the future
4. **Required Fields**: All fields are mandatory
5. **No File Uploads**: Equipment doesn't require image/document attachments

## What I Would Improve With More Time

### Short-term Improvements:
- Add unit and integration tests (Jest, React Testing Library)
- Implement pagination for large datasets
- Add export functionality (CSV/Excel)
- Include equipment images/photos
- Add bulk operations (delete multiple, import CSV)

### Medium-term Improvements:
- User authentication and authorization (JWT)
- Role-based access control (Admin/User)
- Activity logging and audit trail
- Email notifications for maintenance schedules
- Dashboard with analytics and charts

### Long-term Improvements:
- Microservices architecture
- Docker containerization
- CI/CD pipeline setup
- Cloud deployment (AWS/Azure/GCP)
- Mobile app (React Native)
- Barcode/QR code scanning
- Maintenance scheduling system
- Integration with IoT sensors

## Troubleshooting

**MongoDB Connection Error:**
```bash
# Check if MongoDB is running
mongosh

# If not, start MongoDB
brew services start mongodb-community  # macOS
sudo systemctl start mongod            # Linux
```

**Port Already in Use:**
```bash
# Change port in backend .env file
PORT=5001

# Or kill the process using the port
lsof -ti:5000 | xargs kill
```

**CORS Errors:**
- Ensure backend is running on port 5000
- Check that CORS is enabled in server.js

## Testing the Application

1. Start both backend and frontend servers
2. Open `http://localhost:3000` in your browser
3. Try adding a new equipment item
4. Test edit and delete functionality
5. Try the search feature
6. Click column headers to sort

## Contributing

Feel free to submit issues and enhancement requests!

## License

MIT License