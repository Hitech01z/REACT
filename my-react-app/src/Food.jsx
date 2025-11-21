

function Food(){

    const food1 = "Cake";
    const food2 = "Juice";

    return(
        <ul>
            <li>pie</li>
            <li>{food1}</li>
            <li>{food2.toUpperCase()}</li>
        </ul>
    );

}

export default Food