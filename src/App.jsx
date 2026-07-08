import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import AppRoutes from './routes/AppRoutes';

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
        toastClassName="!bg-surface/80 !backdrop-blur-xl !rounded-2xl !shadow-2xl !border !border-glass-border !font-sans !text-slate-200"
        progressClassName="!bg-gradient-to-r !from-primary-500 !to-purple-500"
      />
    </BrowserRouter>
  );
}

export default App;
