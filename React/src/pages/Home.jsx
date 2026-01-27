import React from 'react'
import  Form  from '../hooks/Form'
import Parents from '../components/Parents'
import State from '../hooks/State'
import Profile from '../components/Profile'

const Home = () => {
  return (
    <div>
        <Form/>
        <Parents/>
        <State/>
        <Profile 
        name="buvi"
        age={21}
        skills={["React","java","c"]}
        />

    </div>
  )
}

export default Home