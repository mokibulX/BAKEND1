const express = require("express")
const app = express()
const {v4: uuid4} = require("uuid") 
const methodOverride = require("method-override") 

// Generate a unique id

const path = require("path")
const { url } = require("inspector")
app.use(express.static(path.join(__dirname, "public")))
app.use(express.urlencoded({ extended: true }))
app.set("views", path.join(__dirname, "views"))
app.set("view engine", "ejs")
app.use(methodOverride("_method"))

let list = [{
  id: uuid4() ,
  username: "First Item",
  message: "soleman",
}, {

  id: uuid4(),
  username: "Second Item",
  message: "John Doe",
}, {

  id: uuid4(),
  username: "Third Item",
  message: "farhan ali",
 
}]


app.get("/post", (req, res) => {
  res.render("index", { title: "Home Page", list: list })
})


app.get("/post/new", (req, res) => {
  res.render("new", { title: "Create New Post" })
})

app.post("/post", (req, res) => {
 let { username, message, } = req.body
 list.push({ username, message, id: uuid4() })
 res.redirect("/post")
})

app.get("/post/:id", (req, res) => {
  let {id} = req.params
  let post = list.find(item => item.id === id)
  res.render("show", {title: "Show Route", post: post })
})



app.get("/post/:id/edit", (req, res) => {
  let { id } = req.params
  let post = list.find(item => item.id === id)
 res.render("edit", { title: "Edit Post", post: post })
}) 

app.patch("/post/:id", (req, res) => {
  let { id } = req.params;
  let newPost = req.body.message;
  let post = list.find(item => item.id === id)
  post.message = newPost;
  res.redirect("/post/" + id)
})

app.delete("/post/:id", (req, res) => {
  let { id } = req.params;
  list = list.filter(item => item.id !== id);
  res.redirect("/post");
})

app.listen(3000, () => {
  console.log("Server is running on port 3000")
})
