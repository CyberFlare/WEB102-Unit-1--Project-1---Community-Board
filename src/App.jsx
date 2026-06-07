import './App.css';
import Card from './components/Card.jsx';

const App = () => {

  return (
    <div className="App">
      <h1>SoCal GA Locals Schedule</h1> 
      <div className="cards">
        <Card name="Project CCG" city="Alhambra" hours="BO3: Sun 3 PM & Wed 6 PM" img="https://storefronts-assets.tcgplayer.com/media/32944aec-cc0d-425d-bc54-ba3f5b5da771/bc1b9b8c-c280-4dfb-bd9b-b769a9138862/circle%20logo.png" site="https://projectccg.com"/>
        <Card name="Topspot Cards" city="Anaheim" hours="BO3: Sun 5 PM, BO1: Thurs 6 PM" img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyNaI6Z3Ox7EVTXkjQ78LhumM-LSnPdJRtOw&s" site="https://topspot.cards/"/>
        <Card name="Top Deck Keep" city="Riverside" hours="BO1: Mon 7 PM" img="https://cdn.melee.gg/userphotos/organizationprofiles/bec9b113-89dd-11ea-be3a-b10e32d07e07.jpg?v=0"site="https://top-deck-keep.shoplightspeed.com/"/>
        <Card name="Core TCG" city="Pasadena" hours="BO3: Tues 4 PM" img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTu4DuvMaadMUqRoFMXAHV6mmCP3VTIkHSv0A&s" site="https://coretcg.com/"/>
        <Card name="Chrono & Cosmo" city="Fontana" hours="BO1: Tues 7 PM" img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOGScxsUMc8uitNSOs3Ec5S4nX9XQAYkkdKA&s" site="https://chronoandcosmo.tcgplayerpro.com/"/>
        <Card name="Tilted Gaming" city="Cerritos" hours="BO1: Tues 7 PM" img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJFbVjjQ7ldMlqW7qsIU6fhd5BFlBzvyZamQ&s" site="https://tiltedgamingtcg.com/"/>
        <Card name="It's GameTime!" city="Los Angeles" hours="BO3: Wed 6 PM" img="https://www.itsgametimela.com/images/logo.png" site="https://www.itsgametimela.com/"/>
        <Card name="Games For Meeple" city="Diamond Bar" hours="BO1: Thurs 7 PM, B03: Sat 5 PM" img="https://s3-eu-west-1.amazonaws.com/tpd/logos/64b5b277b13130d350ea3139/0x0.png" site="https://www.instagram.com/gamesformeeple/?hl=en"/>
        <Card name="King Fandom" city="Canoga Park" hours="BO1: Fri 5:30 PM" img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkYT7lM0FU2fcBXQ7XM_22odntdL8PrYPXhg&s"site="https://www.instagram.com/_kingfandom/?hl=en"/>
        <Card name="The Light" city="Ontario" hours="BO3: Fri 6 PM" img="https://s3-media0.fl.yelpcdn.com/bphoto/0D8JdDd2ENE41hPMUb5u9Q/348s.jpg" site="https://www.facebook.com/TheLightGames/"/>
        <Card name="PokeBox USA" city="San Gabriel" hours="BO3: Fri 7PM" img="https://www.pokeboxusa.com/cdn/shop/files/POKEBOX_USA.png?v=1698048976&width=800" site="https://www.pokeboxusa.com/"/>
        <Card name="RWT Collective" city="Los Angeles" hours="BO1: 6:30 PM, BO3: Sat 1 PM" img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLxkg_lRD2qvLZQWYON_kFFMnM9FflwoDuzA&s" site="https://www.rwtcollective.com/"/>
      </div>
    </div>
  )
}

export default App