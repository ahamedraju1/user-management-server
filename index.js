const express = require('express')
const app = express()
const port = process.env.PORT || 3000
const cors = require('cors')


app.use(cors());
app.use(express.json())

app.get('/', (req, res) => {
    res.send('users server is running')
})


const users = [
    { id: 1, name: 'sabana', email: 'sabana@gmail.com' },
    { id: 2, name: 'sabanoor', email: 'sabanoor@gmail.com' },
    { id: 3, name: 'sabila', email: 'sabila@gmail.com' },
]

app.get('/users', (req, res)=>{
    res.send(users);
})

app.post('/users', (req, res)=>{
     console.log('users post method');
     console.log('get the data from server', req.body);
     const newUser = req.body
     newUser.id = users.length + 1;
     users.push(newUser);    

     res.send(newUser);
})

app.listen(port, () => {
    console.log(`users get the server data from port ${port}`)
})