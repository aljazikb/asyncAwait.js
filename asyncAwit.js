<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
    
</body>


<script>
/*  //old code
    function getUsers(){

         return new Promise((resolve, reject) => {

            fetch("https://jsonplaceholder.typicode.com/users")
            .then(response => response.json())
            .then(users => {
                console.log(users);
                resolve();
            })
            .catch(error => {
                reject(error);
            });
        })
    }
*/
    //added async keyword
     async function getUsers(){
        
            let response = await fetch("https://jsonplaceholder.typicode.com/users");
            let json = await response.json();
            console.log(json);
            return json;
            
    }
    
    
/* //old code
getUsers()
.then(() => {
    fetch("https://jsonplaceholder.typicode.com/posts") 
    .then(response => response.json())
    .then(posts => {
        console.log(posts);
    })
})
*/

//added await keyword
async function displayData(){
    await getUsers(); //wait for getUsers to complete

    let response=await fetch("https://jsonplaceholder.typicode.com/posts");
    let post=await response.json();
    console.log(post)
    return post;

}

displayData(); //call the async function


</script>
</html>