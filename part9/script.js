//1
let hold=document.getElementById("changeTextButton").
addEventListener("click",function(){
    console.log(this);
    let paragraph=document.getElementById("myParagraph");
    paragraph.textContent="the para is changed";
});     


//2
document.getElementById("highlightFirstCity").
addEventListener('click',function(){
    let citiesList=document.getElementById("citiesList");
    citiesList.firstElementChild.classList.add("highlight");
})

//3
document.getElementById("changeOrder").
addEventListener('click',function(){
    let coffeeType=document.getElementById("coffeeType");
    coffeeType.textContent="Espresso";
    coffeeType.style.backgroundColor="brown"
    coffeeType.style.padding="5px"
})

//4
document.getElementById("addNewItem").
addEventListener("click",function(){
    let newItem=document.createElement("li")
    newItem.textContent="butter";
    document.getElementById("shoppingList").appendChild(newItem);
})

//5
document.getElementById("removeLastTask").
addEventListener("click",function(){
    let taskList=document.getElementById("taskList");
    taskList.lastElementChild.remove()
})

//6
document.getElementById("clickMeButton").
addEventListener("mouseover",function(){
    alert("stop")
})

//7
document.getElementById("teaList").
addEventListener("click",function(event){
    if(event.target && event.target.matches(".teaItem")){
        alert("you selected:"+event.target.textContent);
    }
})
 
//8
document.getElementById("feedbackInput").
addEventListener("click",function(event){
    const inputId=event.target.id;
    const label=document.querySelector('label[for="'+inputId+'"]');
    
})



















//In normal functions, this is dynamic and depends on how the function is called.
//  For example, if it's used as an object method or an event handler,
//  this refers to the object or the DOM element that called it.
// In arrow functions, this is lexically bound, meaning it inherits this from the surrounding scope where the function was defined.
//  It does not have its own this, and it cannot be changed using .call(), .apply(), or .bind().