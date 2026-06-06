import './Card.css';

const Card = (props) => {

  return (
    <div className="Card">
      <img src={props.img} alt="store_img" />
        <h2>{props.name}</h2>
        <p>{props.hours}</p>   
    </div>
  )
}

export default Card