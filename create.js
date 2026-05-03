const mytitle= document.getElementById('title')
const myprice = document.getElementById('price')
const mytaxes = document.getElementById('taxes')
const mycatogry = document.getElementById('catogry')
const mytotal = document.getElementById('total')
const submitbtn = document.getElementById('create')
const mytbody = document.getElementById('mytbody')
const myads = document.getElementById('ads')
const myDiscount = document.getElementById('Discount')
const mycount = document.getElementById('count')
const inputSearch = document.getElementById('search')
const deleteAll = document.getElementById('deleteAll')
let updataIndex = null
let data = localStorage.getItem('product') ? JSON.parse(localStorage.getItem('product')) : [];
showData();
function total(){
    let result = (+myprice.value + +myads.value + +mytaxes.value - +myDiscount.value)
    mytotal.value = result
    return result
}
myprice.addEventListener("keyup", total);
myads.addEventListener("keyup", total);
mytaxes.addEventListener("keyup", total);
myDiscount.addEventListener("keyup", total);
submitbtn.addEventListener("click",(e)=>{
    if(submitbtn.innerText=="update"){
        updateData()
    }
    else{
        add(e)
    }
})
const add =(e)=>{
    e.preventDefault()
    if(mytitle.value === "" && myprice.value ==="") return
    let newtable={
    id: data.length + 1,
    mytitle: mytitle.value,
    myprice: myprice.value,   
    mytaxes: mytaxes.value,
    mycatogry: mycatogry.value,
    mytotal: mytotal.value
    }
    for(let y=0 ; y< mycount.value ; y++){
        data.push(newtable)
    }
    mytitle.value = '';
    myprice.value = '';
    mytaxes.value = '';
    mycatogry.value = '';
    mytotal.value = '';
    myads.value = '';
    myDiscount.value = '';
    mycount.value = '';
    localStorage.setItem('product', JSON.stringify(data)); 
    showData();
}
const updateData=(e)=>{
    data[updataIndex]=
{
    id: data[updataIndex].id,
    mytitle: mytitle.value,
    myprice: myprice.value,   
    mytaxes: mytaxes.value,
    mycatogry: mycatogry.value,
    mytotal: mytotal.value  
}
    submitbtn.innerText="create"
    submitbtn.classList.remove("bg-success")
    submitbtn.classList.add("bg-danger")
    mytitle.value = '';
    myprice.value = '';
    mytaxes.value = '';
    mycatogry.value = '';
    mytotal.value = '';
    mycount.value = '';
    updataIndex= null
    localStorage.setItem('product', JSON.stringify(data))
    showData();
}
function showData(dataNew = data) {
    mytbody.innerHTML = '';
dataNew.forEach((e,index)=>{
mytbody.innerHTML +=`<tr>
            <td class="text-white bg-dark">${e.id}</td>
            <td class="text-white bg-dark">${e.mytitle}</td>                   
            <td class="text-white bg-dark">${e.myprice}</td>
            <td class="text-white bg-dark">${e.mytaxes}</td>
            <td class="text-white bg-dark">${e.mycatogry}</td>
            <td class="text-white bg-dark">${e.mytotal}</td>
            <td class="text-white bg-dark"><button class="btn btn-outline-secondary rounded-pill px-4">complete</button></td>
            <td class="text-white bg-dark"><button class="btn btn-success rounded-pill px-4" onclick="updateE(${index})">updata</button></td>
            <td class="text-white bg-dark"><button class="btn btn-danger rounded-pill px-4" onclick="deleteE(${index})">delete</button></td>
            </tr>                   
`
    
})
}
function updateE(index){
const newdata = data[index]
    mytitle.value = newdata.mytitle;
    myprice.value = newdata.myprice;
    mytaxes.value = newdata.mytaxes;
    mycatogry.value = newdata.mycatogry;
    mytotal.value = newdata.mytotal;
    updataIndex = index
    submitbtn.innerText="update"
    submitbtn.classList.remove("bg-danger")
    submitbtn.classList.add("bg-success")
}
function deleteE(index){
    data.splice(index , 1)
    localStorage.setItem('product', JSON.stringify(data));
showData();
}
inputSearch.addEventListener("input",(e)=>{
    let filteredDate=data.filter((el)=>{
        return el.mytitle.includes(e.target.value)
    })
    showData(filteredDate)
})
deleteAll.addEventListener("click",(e)=>{
    data.splice(0);
    localStorage.setItem('product', JSON.stringify(data));
    showData()
})