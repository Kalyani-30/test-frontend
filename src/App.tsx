import React from 'react';
import { Routes, Route, BrowserRouter } from 'react-router-dom';
import './App.css';
import Addguest from './component/Addguest';
import AddGuestsModal from './component/AddGuestsModel';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient();
function App() {
  return (
    <div className="App">
      <QueryClientProvider client={queryClient}>
        <Routes>
          {/* Show chatbot on root path */}
          <Route path="/" element={< Addguest/>} />
        </Routes>
      </QueryClientProvider>
   
    


    </div>
  );
}

export default App;