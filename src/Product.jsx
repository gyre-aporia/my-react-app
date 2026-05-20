function Product(props){
    return(
        <>
        <h1>{props.name}</h1>
        <p>Price: {props.price}</p>
        <button onClick={props.onBuy}>Buy</button>
        </>
    );
}

export default Product;