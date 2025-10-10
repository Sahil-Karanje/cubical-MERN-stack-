import './card.css'

const Card = ({ title, info }) => {
    return (
        <div className="info-card">
            <h3>{title}</h3>
            <hr />
            <p>{info}</p>
        </div>
    );
};

export default Card;
