import profilePic from "./assets/profilePic.jpg";

function Card() {
  return (
    <div className="Card">
      <h2>This is my card</h2>
      <p className="card-text">I am coding for four hours</p>
      <img className="card-image" src={profilePic} alt="Profile picture" />
    </div>
  );
}

export default Card;
