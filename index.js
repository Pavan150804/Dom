async function get() {
    let  r= await fetch("https://fakestoreapi.com/products")
    try{
        if(!r.ok){
           throw new Error("something went wrong")
            
        }
        let data= await r.json()
        console.log(data);
        fetchdata(data)
        
    }
    catch(error){
        console.log(error.message);
        
    }
}
function fetchdata(data){
let container=document.getElementsByClassName("container")[0]
data.forEach(obj=> {
  let child=document.createElement("div")
  child.innerHTML=`
  <h4> ID:${obj.id} </h4>
  <img src='${obj.image}'>
  <p> PRICE:${obj.price} </p>
  `
  container.appendChild(child)
  
});
}
get()


