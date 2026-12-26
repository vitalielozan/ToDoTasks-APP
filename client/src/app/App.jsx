import { Toaster } from 'react-hot-toast';
import { useState, useEffect } from 'react';
import { useTasksContext } from '../hooks/useTasksContext.js';
import Header from '../components/layout/Header.jsx';
import Dashboard from '../components/dashboard/Dashboard.jsx';
import TaskList from '../components/tasks/TaskList.jsx';
import TaskSkeleton from '../components/ui/TaskSkeleton.jsx';
import ErrorMessage from '../components/ui/ErrorMessage.jsx';

function App() {
  const { loading, error, retryTasks } = useTasksContext();
  const [theme, setTheme] = useState(() => localStorage.getItem('taskflow-theme') || 'dark');
  useEffect(() => {
    document.documentElement.dataset.bsTheme = theme;
    localStorage.setItem('taskflow-theme', theme);
  }, [theme]);

  return (
    <div className='app-background'>
      <Header theme={theme} setTheme={setTheme} />
      <main className="workspace">
        {loading ? <TaskSkeleton /> : error ? (
          <ErrorMessage message={error} onRetry={retryTasks} />
        ) : (
          <>
            <Dashboard />
            <TaskList />
          </>
        )}
      </main>
      <Toaster
        position='top-right'
        toastOptions={{
          duration: 3000,
          style: {
            background: '#202020',
            color: '#fff',
            border: '1px solid #444',
            borderRadius: '12px',
          },
          success: { iconTheme: { primary: '#00d9ff', secondary: '#141414' } },
        }}
      />
    </div>
  );
}

export default App;
