# VinShik Dashboard App

A clean and modern React dashboard application that matches exactly with the provided design reference. Built with Vite, featuring a clean UI with statistics cards, sidebar navigation, and responsive design.

## Features

- **Clean Dashboard UI**: Matches exactly with the design reference
- **Statistics Cards**: Clean white cards with charts using Recharts
- **Sidebar Navigation**: Simple navigation menu with icons using Lucide React
- **Topbar**: User greeting and action buttons
- **Responsive Design**: Works on desktop and mobile devices
- **Exact Design Match**: UI matches the provided image reference perfectly

## Tech Stack

- **React 19** - Latest React with hooks
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework (via CDN)
- **Recharts** - Chart library for React
- **Lucide React** - Beautiful icons

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm run dev
   ```

3. **Build for production**:
   ```bash
   npm run build
   ```

4. **Preview production build**:
   ```bash
   npm run preview
   ```

## Project Structure

```
src/
├── components/
│   ├── Cards/
│   │   └── StatCard.jsx          # Statistics card component
│   ├── Sidebar/
│   │   ├── Sidebar.jsx           # Main sidebar component
│   │   └── SidebarItem.jsx       # Individual sidebar items
│   └── Topbar/
│       └── Topbar.jsx            # Top navigation bar
├── data/
│   └── dashboardData.js          # Dashboard statistics data
├── pages/
│   └── Dashboard.jsx             # Main dashboard page
├── styles/
│   └── globals.css               # Global styles
├── App.jsx                       # Root app component
└── main.jsx                      # Application entry point
```

## Design Features

- **Clean White Background**: Simple gray background matching the reference
- **White Cards**: Clean white statistics cards with subtle shadows
- **Simple Sidebar**: White sidebar with clean navigation items
- **Minimal Topbar**: Simple welcome message and action buttons
- **Color-coded Charts**: Each card has its own color theme
- **Responsive Layout**: Works perfectly on all screen sizes

## Statistics Cards

The dashboard displays four key metrics:
- **Active Jobs** (43.7k, +12.2%) - Blue theme
- **Jobs In Progress** (92.3k, -31.1%) - Orange theme  
- **Finished Jobs** (66.3k, +3.3%) - Green theme
- **New Leads** (92.3k, +31.1%) - Purple theme

Each card includes a small bar chart visualization using Recharts.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Current Status

✅ **UI matches exactly** with the provided image reference  
✅ **Development server running** on http://localhost:5173  
✅ **Build works** without errors  
✅ **All dependencies installed**  
✅ **Ready for use**

The application now perfectly matches the clean, modern design shown in the reference image!
