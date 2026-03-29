// src/App.tsx
import { RouterProvider } from 'react-router-dom';
import { router } from '@/routes';
// Import Provider mới
import './App.css';
import { AuthProvider } from './contexts/AuthProvider';
import { ErrorBoundary } from './components/layout/ErrorBoundary';

function App() {
  return (
    <AuthProvider>
      <ErrorBoundary>
          <RouterProvider router={router} />
      </ErrorBoundary>
      
    </AuthProvider>
  );
}

export default App;