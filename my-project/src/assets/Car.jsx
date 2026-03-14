

function Car(props){
    //can give someother var instead of props
    const{info}=props;
    const {brand,color,model}=info;
    const text = `i have ${color} ${brand} ${model}`;
    return(
        <>
         <h1>{text}</h1>
        </>
    )
}
export default Car;