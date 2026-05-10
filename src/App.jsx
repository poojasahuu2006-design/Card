import './App.css'
import Usercard from './Usercard.jsx';

function App() {

  return (
    <div className='min-h-screen bg-gray-100 p-10'>

      <h1 className='text-center text-3xl font-bold mb-10 text-gray-800'>Our Team</h1>

      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center'>

        <Usercard
          name="Pooja Sharma"
          role="Frontend Developer"
          imgsrc="https://randomuser.me/api/portraits/women/44.jpg"
          color="red"
          title="hello"
        />

        <Usercard
          name="Rahul Verma"
          role="Backend Developer"
          imgsrc="https://randomuser.me/api/portraits/men/32.jpg"
        />

        <Usercard
          name="Priya Singh"
          role="UI/UX Designer"
          imgsrc="https://randomuser.me/api/portraits/women/68.jpg"
        />

        <Usercard
          name="Amit Kumar"
          role="Full Stack Developer"
          imgsrc="https://randomuser.me/api/portraits/men/75.jpg"
        />

        <Usercard
          name="Sneha Patel"
          role="Data Scientist"
          imgsrc="https://randomuser.me/api/portraits/women/90.jpg"
        />

        <Usercard
          name="Rohan Mehta"
          role="DevOps Engineer"
          imgsrc="https://randomuser.me/api/portraits/men/54.jpg"
        />

      </div>
    </div>
  )
}

export default App