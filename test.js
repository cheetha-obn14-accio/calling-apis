
// async function hello(){
// //   console.log("1")
//   let response = await fetch("https://jsonplaceholder.typicode.com/todos/")
//   let data = await response.json()
// //   console.log("2",data[0])
//    return data[0]

// }


// hello()
// .then(res => console.log(res))
// .catch(err => console.log(err))

// let x = await hello() 
// console.log("x",x)

import axios from "axios"

// axios.get("https://jsonplaceholder.typicode.com/todos/")
// .then(response => console.log(response.data[0]) )
// .catch(err => console.log(err))


// curl -X POST 'https://fakestoreapi.com/products'  -d '{"title": "New Product", "price": 29.99}'
// fetch("https://fakestoreapi.com/products",{
//     method: "POST",
//     headers: {
//         "Content-Type" : "application/json"
//     },
//     body: JSON.stringify({title: "New Product", price: 29.99})
// })
// .then(res => res.json())
// .then(data => console.log(data))
// .catch(err => console.log(err))

axios.post("https://fakestoreapi.com/products", {title: "New Product", price: 29.99} )
.then(res => console.log(res.data))
.catch(err => console.log(err))