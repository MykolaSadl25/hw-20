import "./Button.css";

function Button({onClick}){
    
    return(
        <>
        <button onClick={onClick} className="load-more" type="button">Load More</button>
        </>
    )
}

export default Button
