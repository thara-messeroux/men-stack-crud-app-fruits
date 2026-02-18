require('dotenv').config()
const express = require('express')
const app = express()
const Fruit = require('./models/fruit')

// Middlewares
// Load in our mongodb connection
require('./db/connection')

// I.N.D.U.C.E.S (RESTful Routes)
// Index - GET /fruit - get all the fruits and send back a pagE
// NEW - get /fruit/new - send back a form to create a new fruit
// DELETE - DELETE /fruit/:id - delete a fruit by id, delete some fruits based on the param passed
// UPDATE - PUT /fruit/:id - update a fruit by id, update some fruits based on the param passed
// CREATE - POST /fruit - create a new fruit with the data from the req.body, take data form the fruit/new form and add to the database
// EDIT - GET /fruit/:id/edit - send back a form to edit a specific fruit by id
// SHOW - GET /fruit/:id - get a single fruit by id and send back a page with that fruit's data, this will show one specific fruit

// Routes
app.get('/', (req, res) => {
    res.render("index.ejs")
})


app.listen(3000, () => console.log("We are gonna CRUD those Fruits on 3000"))