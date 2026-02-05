function getData() {
    return new Promise((resolve, reject) => {
        setTimeout( function(){
        const data = {name: "John", age: 30};
        resolve(data);

    }, 1000);
    })
   
};


getData()
.then( data => {
    console.log("here is your data:", data);
})
.catch( error => {
    console.error("Error:", error);
});

//using the async and the await 

async function fetchData(){

    try {
        const response = await fetch('http://localhost:3000/dadta');

        const data = await response.json();

        console.log(data);



    }

    catch(error){

        console.error("Error in fetching data:", error);


    }

}