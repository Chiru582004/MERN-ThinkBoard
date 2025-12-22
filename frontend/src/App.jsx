import { Route ,Routes } from 'react-router';

import HomePage from './pages/HomePage';
import CreatePage from './pages/CreatePage';
import NoteDetailPage from './pages/NoteDetailPage';
import Snowfall from 'react-snowfall';

const App = () => {
  return ( 
    <div data-theme = "coffee"> 
      <Snowfall color='#82C3D9' />
      
      <Routes>
        <Route path="/" element={<HomePage/>} />
        <Route path="/create" element={<CreatePage/>} />
        <Route path="/note/:id" element={<NoteDetailPage/>} />
      </Routes>
    </div>
  );
};

export default App;
