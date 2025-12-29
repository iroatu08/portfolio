import React from 'react';
import ReactDOM from 'react-dom/client';
import Theme from './styles/theme.jsx';
import './components/Projects/style.css';
import App from './App';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Theme>
      <App />
    </Theme>
  </React.StrictMode>
);

