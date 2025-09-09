let searchProd=(str)=>{
    
    let xhttp=new XMLHttpRequest();
    xhttp.onreadystatechange=function(){
        if(this.readyState==4 && this.status==200){
            
            let jsonObj=JSON.parse(this.responseText);
           
            let tableBody=document.getElementById("tblbody");
           tableBody.innerHTML="";
            jsonObj.forEach((element ,index)=> {
                
                let row=document.createElement("tr");
                let col=document.createElement("td");
                col.innerHTML=(index+1);
                row.appendChild(col);

                col=document.createElement("td");
                col.innerHTML=element.name;
                row.append(col);

                col=document.createElement("td");
                col.innerHTML=element.category;
                row.append(col);

                col=document.createElement("td");
                col.innerHTML=element.price;
                row.append(col);

                col=document.createElement("td");
                col.innerHTML=element.quantity;
                row.append(col);

                col=document.createElement("td");
                col.innerHTML="<a href='/delprod?pid=${element.id}'>🗑️Delete</a>";
                row.appendChild(col);
        
                col = document.createElement("td");
                col.innerHTML = "<a href='/updprod?id=" + element.id + 
                "&name=" + encodeURIComponent(element.name) +
                "&category=" + encodeURIComponent(element.category) +
                "&price=" + encodeURIComponent(element.price) +
                "&quantity=" + encodeURIComponent(element.quantity) + "'>🔄Update</a>";
                row.appendChild(col);

                tableBody.appendChild(row); 
           });
        }
    };
    xhttp.open("get", "/searchProdByName?name=" + encodeURIComponent(str) + "&category=" + encodeURIComponent(str) , true);

    //xhttp.open("get","/searchProdByCategory?dc="+str,true);
    xhttp.send();
}

