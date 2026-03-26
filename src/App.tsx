// src/App.tsx
import { RouterProvider } from 'react-router-dom';
import { router } from '@/routes';
// Import Provider mới
import './App.css';
import { AuthProvider } from './contexts/AuthProvider';

function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  );
}

export default App;