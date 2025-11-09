import './App.css';
import Header from './Layout/Header';
import { Routes, Route } from 'react-router';
import Memes from './Pages/Memes';
import About from './Pages/About';
import PrivateRoutes from './Layout/PrivateRoutes';
import Profile from './Pages/Profile';
import ImageSlider from './Pages/Images';
import Pagination from './Pages/Pagination';
function App() {
  return (
    <div className="App">
      <Header />
      <Routes>
        <Route path="/" element={<Memes />} />
        <Route path="/about" element={<About />} />
        <Route path="/slider" element={<ImageSlider />} />
        <Route path="/pagination" element={<Pagination />} />
        <Route element={<PrivateRoutes />}>
          <Route path="/profile" element={<Profile />}></Route>
        </Route>
      </Routes>
    </div>
  );
}

export default App;
