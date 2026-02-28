import React from 'react'
import { Header } from './components/Header';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { Pagination } from './components/pagination';
import { Testimonial } from './components/Testimonial';
import { Contact } from './components/Contact';
import { ToastContainer} from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';


function App () {
  return (
    <div className=' w-full overflow-hidden'>
      <ToastContainer/>
      <Header/>
      <About/>
      <Projects/>
      <Pagination/>
      <Testimonial/>
      <Contact/>
    </div>
  )
}
export default App;
