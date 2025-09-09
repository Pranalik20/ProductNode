let db=require("../../db.js");

exports.saveProd=(name,category,price,quantity)=>
{
    return new Promise((resolve,reject)=>{

        db.query("insert into product values('0',?,?,?,?)",[name,category,price,quantity],(err,result)=>{
            if(err){
                console.error(err);
                reject("product not save");
            }
            else{
                console.log(result);
                resolve("product save successfully.....");
            }
        });
    });
}

exports.getAllProd=()=>{
    return new Promise((resolve,reject)=>{
        db.query("select * from product",(err,result)=>{
            if(err)
            {
                reject(err);
            }
            else
            {
                resolve(result);
            }
        });
    });
}

exports.delProdById=(pid)=>{
    return new Promise((resolve,reject)=>{
        db.query("delete from product where id=?",[pid],(err,result)=>{
            if(err){
                reject(err);
            }
            else{
                resolve("success");
            }
        });
    });
}

exports.finalUpdateProd=(id, name, category, price, quantity)=>{
    return new Promise((resolve,reject)=>{
        db.query("update product set name=?, category=?, price=?, quantity=? where id=?",[name, category, price, quantity, id] , (err,result)=>{
            if(err){
                reject(err);
            }
            else{
                console.log("Update result:", result); 
                resolve("success");
            }
        });
    });
}

exports.getprodByName = (name, category) => {
    return new Promise((resolve, reject) => {
        db.query(
            "SELECT * FROM product WHERE name LIKE ? or category LIKE ?",
            ['%' + name + '%', '%' + category + '%'],
            (err, result) => {
                if (err) {
                    reject(err);
                } else {
                    resolve(result);
                }
            }
        );
    });
};


// exports.getprodByCategory=(category)=>{
//     return new Promise((resolve,reject)=>{
//         db.query("select * from product where category like '%"+category+"%'",(err,result)=>{
//             if(err){
//                 reject(err);
//             }
//             else{
//                 resolve(result);
//             }
//         })
//     });
// }


