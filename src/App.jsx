import React from 'react'
import Header from './assets/componets/Header'
import Showcase from './assets/componets/Showcase'
import Benefits from './assets/componets/Benefits'

export const App = () => {
  return (
    <div>
      <Header> </Header>
      <main>
        <Showcase/>
        <Image />
        <Benefits/>
      </main>
      <footer/>
    </div>

  )
}
  