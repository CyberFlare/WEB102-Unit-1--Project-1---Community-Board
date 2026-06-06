import './App.css';
import Card from './components/Card.jsx';

const App = () => {

  return (
    <div className="App">
      <h1>SoCal GA Locals</h1> 
      <div className="cards">
        <Card name="Games For Meeple" hours="BO1: Thurs 7 PM, B03: Sat 5 PM" img="https://s3-eu-west-1.amazonaws.com/tpd/logos/64b5b277b13130d350ea3139/0x0.png"/>
        <Card name="Chrono & Cosmo" hours="BO1: Tues 7PM" img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOGScxsUMc8uitNSOs3Ec5S4nX9XQAYkkdKA&s"/>
        <Card name="PokeBox USA" hours="" img=""/>
        <Card name="Project CCG" hours="" img=""/>
        <Card name="Top Spot" hours="" img=""/>
        <Card name="RWT" hours="" img=""/>
        <Card name="Top Deck Keep" hours="" img=""/>
        <Card name="Core TCG" hours="" img=""/>
        <Card name="Tilted Gaming" hours="" img=""/>
        <Card name="It;s GameTime!" hours="" img=""/>
        <Card name="King Fandom" hours="" img=""/>
        <Card name="The Light" hours="" img=""/>
      </div>
    </div>
  )
}

export default App