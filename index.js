require('dotenv'). config()|

console.log("chai aur code");

const express = require('express')

const app = express()

const port = 4000

app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.get('/twitter', (req, res) => {
    res.send('ishandot.com')
})

app.get('/login', (req, res) => {
    res.send('please login ')
})
app.listen(process.env.port, () => {
    console.log(`Example app listening on port ${port}`)
})
