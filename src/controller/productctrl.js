let prodctrl=require("../models/prodModel.js")

exports.saveProd=((req,res)=>
{
    let{name,category,price,quantity}=req.body;
    let promise=prodctrl.saveProd(name,category,price,quantity);
    promise.then((result)=>
    {
        res.render("addprod.ejs",{msg:result});
    }).catch((err)=>
    {
        res.render("addprod.ejs",{msg:err});
    });  
});

exports.homePage=(req,res)=>{
    res.render("home.ejs");
}

exports.newprod=(req,res)=>{
    res.render("addprod.ejs",{msg:""});
}

exports.getAllProd=(req,res)=>{
    let promise=prodctrl.getAllProd();
    promise.then((result)=>{
        res.render("viewprod.ejs",{prodList:result});
    });
    promise.catch((err)=>{
        res.send(err);
    });
}


exports.delProd=(req,res)=>{
    let pid=parseInt(req.query.pid);
    let promise=prodctrl.delProdById(pid);
    promise.then((result)=>{
        let p=prodctrl.getAllProd();
        p.then((result)=>{
            res.render("viewprod.ejs",{prodList:result});
        });
        p.catch((err)=>{
            res.send(err);
        });
    });
    promise.catch((err)=>{
        
    });
}


exports.updateProd=(req,res)=>{
   res.render("updateProd.ejs",{
    name:req.query.name,
    category:req.query.category,
    price:req.query.price,
    quantity:req.query.quantity,
    id:req.query.id
   });
}


exports.prodFinalUpdate = (req, res) => {
    let { id, name, category, price, quantity } = req.body;

    let promise = prodctrl.finalUpdateProd(id, name, category, price, quantity); 

    promise.then((result) => {
        prodctrl.getAllProd().then((result) => {
            res.render("viewprod.ejs", { prodList: result });
        });
    }).catch((err) => {
        res.send("product not updated");
    });
};


exports.searchProdByName = ((req, res) => {
    let name=req.query.name || "";
    let category=req.query.category ||"";
    let promise=prodctrl.getprodByName(name,category);
    promise.then((result)=>{
        res.json(result);
    })
    promise.catch((err)=>{
        res.send("Something went Wrong");
    })
});





