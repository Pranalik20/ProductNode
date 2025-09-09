let express=require("express")
let bodyParser=require("body-parser");
let db=require("../db.js");
let router=require("./routes/route.js");
console.log(typeof router);
require("dotenv").config();

let app=express();

app.use(express.static("public"));
app.use(bodyParser.urlencoded({extended:true}))
app.use(express.urlencoded({ extended: true }));
app.set("view engine","ejs");
app.use(express.json());

app.use("/",router);


module.exports=app;