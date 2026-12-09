require('dotenv').config()
const { cloneDeep } = require('lodash')
const express = require('express')

const app = express()

const user = {
  name: "Atul",
  joined: new Date("2024-01-15"),
  address: { city: "Delhi" },
  greet() { return "hi"; },
}

app.get('/', (req, res)=>{
    // const obj = structuredClone(user)
    const obj = cloneDeep(user)

    console.log('obj', obj)

    res.json(obj)
})

app.listen(process.env.PORT)