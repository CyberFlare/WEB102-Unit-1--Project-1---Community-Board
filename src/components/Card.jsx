import './Card.css';

const Card = (props) => {

  return (
    <div className="Card">
      <img src={props.img} alt="store_img" />
        <h2>{props.name}</h2>
        <p>{props.city}</p>
        <p>{props.hours}</p>
        <a href={props.site} target="_blank" rel="noopener noreferrer">
          <button>Website</button>
      </a> 
    </div>
  )
}

export default Card