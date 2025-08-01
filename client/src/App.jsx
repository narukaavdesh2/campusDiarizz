import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/home';
import SignIn from './pages/signInAsAlumini';
import SignUp from './pages/signUpAsAlumini';
import AllProfiles from './pages/AllProfiles';

import Profile from './pages/profile';
import Header from './components/header';
// import PrivateRoute from './components/PrivateRoute';



export default function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/sign-in-as-alumini' element={<SignIn />} />
        <Route path='/sign-up-as-alumini' element={<SignUp />} />
        <Route path='/profile' element={<Profile />} />
        <Route path="/AllProfiles" element={<AllProfiles />} />
          {/* <Route path='/create-post' element={<CreateListing />} /> */}

        
        

        {/* <Route element={<PrivateRoute />}>
          <Route path='/profile' element={<Profile />} />
          <Route path='/create-post' element={<CreateListing />} />
          
        </Route> */}
      </Routes>
    </BrowserRouter>
  );
}