require('dotenv').config()
const express = require("express")
// or import express from "express"
const app= express()
const port= 3000

app.get('/',(req,res) =>{
    res.send("hello world!")
})

app.get('/twitter',(req,res) =>{
    res.send('hiteshdotcom')
})
app.get('/login', (req,res) =>{
    res.send('<h1>Please login at shubhankar </h1>')
})

app.get("/youtube" , (req,res) =>{
        res.send('<h2 >Chai aur code</h2>')
  
})
// app.listen(port, () =>{
//     console.log(`Example app listeting of ${port}`)
// } )
app.listen(process.env.PORT,()=>{
    console.log(`Example app listeting of ${port}`)
} )