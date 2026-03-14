import React from 'react'
import ReactDOM from 'react-dom/client';
import './index.css'
import { UserCard } from './components/UserCard';


ReactDOM.createRoot(document.getElementById("root"))
.render(
    <React.StrictMode>
      <UserCard />
    </React.StrictMode>
  );

