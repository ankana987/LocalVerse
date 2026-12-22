# 🌐 LocalVerse – Explore. Discover. Shop Local.

**An Interactive 3D Virtual Marketplace for Local Businesses**

LocalVerse is an immersive, interactive 3D virtual marketplace designed to bridge the gap between local businesses and digital commerce. It allows users to explore local businesses in a virtual world, discover unique products, visit digital storefronts, and experience AI-powered marketing and collaborative group buying.

By combining immersive 3D environments, modern web technologies, and AI-driven capabilities, LocalVerse aims to transform how people discover, connect with, and support local businesses.

## ✨ Key Features

### 🌍 1. Immersive 3D Virtual Marketplace
- Explore an interactive 3D marketplace.
- Navigate through a virtual environment.
- Discover local businesses through an engaging digital experience.
- Experience a new way of exploring products and stores.

### 🏪 2. Digital Storefronts
- Dedicated digital storefronts for local businesses.
- Discover products offered by different businesses.
- Browse product information and business details.
- Connect local sellers with potential customers.

### 🤖 3. AI-Powered Marketing
- AI-driven marketing assistance for local businesses.
- Generate creative product marketing content.
- Help businesses improve their digital presence.
- Simplify promotional activities using AI.

### 🛍️ 4. Group Buying
- Enable customers to participate in collaborative purchases.
- Encourage collective purchasing through group-buying opportunities.
- Help customers discover shared purchasing opportunities.
- Create new opportunities for local businesses to increase sales.

### 🔐 5. Authentication & Business Management
- User authentication and registration.
- Dedicated business and customer experiences.
- Backend-powered management of users, businesses, and products.

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React.js |
| 3D Experience | Interactive 3D web environment |
| Styling | CSS / Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| AI Integration | Google Gemini API |
| API Architecture | REST APIs |
| Authentication | Backend authentication services |

## 🏗️ Project Architecture

LocalVerse follows a full-stack architecture that connects the interactive frontend with backend services, database models, and AI-powered functionality.

```text
LocalVerse/
│
├── frontend/
│   ├── components/
│   ├── pages/
│   ├── island3d/
│   └── services/
│
├── backend/
│   ├── routes/
│   │   ├── auth/
│   │   ├── business/
│   │   ├── product/
│   │   ├── groupBuy/
│   │   └── aiMarketing/
│   │
│   ├── models/
│   │   ├── User
│   │   ├── Business
│   │   ├── Product
│   │   └── GroupBuy
│   │
│   ├── services/
│   │   └── Gemini/
│   │
│   ├── validators/
│   └── utilities/
│
└── README.md
```

*Note: This is a high-level representation of the project structure.*

## ⚙️ Getting Started

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- MongoDB
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/ankana987/LocalVerse.git
```

### 2. Navigate to the Project

```bash
cd LocalVerse
```

### 3. Install Dependencies

Install the dependencies separately inside the frontend and backend directories:

```bash
cd frontend
npm install
```

```bash
cd ../backend
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the backend directory and configure the required credentials.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
GEMINI_API_KEY=your_gemini_api_key
```

Add any additional environment variables required by your application.

### 5. Run the Application

Start the backend server:

```bash
cd backend
npm run dev
```

Start the frontend in another terminal:

```bash
cd frontend
npm run dev
```

Open the local URL displayed by your frontend development server.

## 🎯 Vision

LocalVerse envisions a future where local commerce is not limited to traditional websites or physical marketplaces.

By bringing together immersive virtual environments, AI-powered business tools, and collaborative shopping experiences, LocalVerse aims to empower local entrepreneurs, improve product discoverability, and create meaningful connections between businesses and communities.

**Explore a new world of local commerce with LocalVerse.**

## 👩‍💻 Contributors

Developed by **Team LocalVerse**.

## 📄 License

This project is developed for educational and innovation purposes. Add an appropriate open-source license before distributing it publicly.
