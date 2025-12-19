import axios from "axios"


axios.get("http://localhost:5001/hello")
.then(res => console.log(res.data))
.catch(err => console.log(err))