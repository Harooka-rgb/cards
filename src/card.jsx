function Card(props) {
    return (
        <div className="card" style={{backgroundColor: props.bgColor}}>
            <img src={props.image} alt="" />
            <p>{props.text}</p>
        </div>
    );
}

export default Card;