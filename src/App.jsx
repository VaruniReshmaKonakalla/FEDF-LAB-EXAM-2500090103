import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import NavBar from './exam/NavBar';
import Home from './exam/Home';
import Registration from './exam/Registration';
import UserList from './exam/UserList';
import ApiDemo from './exam/ApiDemo';
import './style.css';

function App() {
  return (
    <Router>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/registration" element={<Registration />} />
        <Route path="/users" element={<UserList />} />
        <Route path="/api-demo" element={<ApiDemo />} />
      </Routes>
    </Router>
  );
}

export default App;
