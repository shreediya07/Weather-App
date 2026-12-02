
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import './index.css';

// Render the React application inside the root element
ReactDOM.createRoot(document.getElementById('root')).render(

  // Enable React Strict Mode for development checks
  <React.StrictMode>

    {/* Enable routing between different pages */}
    <BrowserRouter
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true
      }}
    >
      {/* Display the main App component */}
      <App />
    </BrowserRouter>

  </React.StrictMode>
);
