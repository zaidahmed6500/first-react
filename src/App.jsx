// import React from 'react'
// import Hero from './Components/Hero'
// import Footer from './Components/Footer'

// function App() {
//   return (
//     <Hero/>
//     <Footer/>
//   )
// }

// export default App



import React from 'react'
import Hero from './Components/Hero'
import Footer from './Components/Footer'
import Header from './Components/Header'
import Clients from './Components/Clients'
import Login from './Components/Login'
import Signup from './Components/Signup'


function App() {
  return (
    <>
      <Header/>
      <Hero />
      <Clients/>
      <Footer />
      <Login />
      <Signup />
    </>
  )
}

export default App
