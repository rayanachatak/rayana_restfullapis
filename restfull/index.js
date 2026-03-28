const console = require("console");
const express=require("express");
const app=express();
const methodOverride = require('method-override');
const port=8080;

app.use(express.urlencoded({extended:true}));
app.use(methodOverride('_method'));
app.use(express.json());
const { v4: uuidv4 } = require('uuid');
const path=require("path");
const { json } = require("stream/consumers");
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.static(path.join(__dirname,"public")));
let posts=[
    {
        id:uuidv4(),
        username:"@apnacollege",
        content:"I love coding!"
    },
    {   id:uuidv4(),
        username:"@RayanaChatak",
        content:"Hard work is important to achieve success",
    },
     {
        id:uuidv4(),
        username:"@ZenithChatak",
        content:"I got selected for my 1st internship!",
    },
]
app.get("/posts",(req,res)=>{
   res.render("index.ejs",{posts});
})
app.get("/posts/new",(req,res)=>{
    res.render("new.ejs");
})
app.get("/posts/:id",(req,res)=>{
    let{id}=req.params;
    let post=posts.find((p)=>id===p.id);
    // console.log(post);
    res.render("show.ejs",{post});
})
app.patch("/posts/:id",(req,res)=>{
    let{id}=req.params;
    let post=posts.find((p)=>id===p.id);
    let newcontent=req.body.content;
    post.content=newcontent;
    res.redirect("/posts");
})
app.get("/posts/:id/edit",(req,res)=>{
    let {id}=req.params;
    let post=posts.find((p)=>id===p.id); 
    res.render("edit.ejs",{post});
})

app.post("/posts",(req,res)=>{
    let id=uuidv4();
    let {username,content}=req.body;
    posts.push({id,username,content});
    res.redirect("/posts");
})
app.delete("/posts/:id",(req,res)=>{
    let {id}=req.params;
    posts=posts.filter((p)=>id!==p.id.toString());
    res.redirect("/posts");
})

app.listen(port,(req,res)=>{
    console.log(`request recieved on the port${port}`);
})