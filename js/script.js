async function getData(){
    let res = await fetch("https://jsonplaceholder.typicode.com/posts");
    let data = await res.json();
    return data;
}

function showData(data){
    console.log(data);
    let html = "";
    for (let index = 0; index < 10; index++) {
        let id = data[index]["id"];
        let title = data[index].title;
        console.log(id,title);
        html +=`<div>
            <h2>${id}</h2>
            <p>${title}</p>
            <hr>
        </div>`
        
    }
    const postData = document.getElementById("postData");
    postData.innerHTML = html;
}

async function start(){
    let data = await getData();
    console.log(data);
    showData(data);
}
start();



// Delete
fetch('https://jsonplaceholder.typicode.com/posts/1', {
  method: 'DELETE',
})
 .then((response) => console.log("Delete Successfuly"))
 .catch(() => console.log("delete faild"));
// let x = fetch('https://jsonplaceholder.typicode.com/posts/1');
// x.then((x) => x.json()).then((x) => console.log(x))
// Create
fetch('https://jsonplaceholder.typicode.com/posts', {
  method: 'POST',
  body: JSON.stringify({
    title: 'foo',
    body: 'bar',
    userId: 1,
  }),
})
  .then((response) => console.log("Create Sucessfuly"))
  .catch(() => console.log("Create Faild"));

//   Update
fetch('https://jsonplaceholder.typicode.com/posts/1', {
  method: 'PUT',
  body: JSON.stringify({
    id: 1,
    title: 'foo',
    body: 'bar',
    userId: 1,
  }),
})
  .then((response) => console.log("Update Sucessfuly"))
  .catch(() => console.log("Update Faild"));