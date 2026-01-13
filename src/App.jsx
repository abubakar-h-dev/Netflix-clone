import './App.css';
import Fifth from './Components/Fifth';
import Fourthpage from './Components/Fourthpage';
import Nav from './Components/Nav';
import Secpage from './Components/Secpage';
import Sixth from './Components/Sixth';
import Third from './Components/Third';
import Seven from './Components/Seven';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Login from './Components/Login';
import Main from './Components/Main';

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Nav />} />
          <Route path='/Login' element={<Login />} />
          <Route path='/Login/Main' element={<Main />} />
        </Routes>
        <Secpage />
        <Third />
        <Fourthpage />
        <Fifth />
        <Sixth />
        <Seven />
      </BrowserRouter>
    </>
  );
}



export default App;
