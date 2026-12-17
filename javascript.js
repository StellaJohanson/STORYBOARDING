const braindump_form = document.getElementById('braindump_form');
const braindump_list =document.getElementById('braindump_list');

function init(){
    console.log('Init');
}

function addIdea(idea){
    const listItem = document.createElement("li");
    listItem.innerHTML = `<span>${idea}</span>       <button class='Del'>Delete</button>`;
    braindump_list.appendChild(listItem)
}

braindump_form.addEventListener('submit', (event)=>{
    event.preventDefault();
    const x = document.getElementById('idea_input');
    const idea = x.value;
    addIdea(idea);
    x.value = ''
} )

braindump_list.addEventListener('click', (event)=>{
    console.log(event.target.className);
    if(event.target.className === 'Del'){
        const listItem =event.target.parentElement;
        console.log(listItem);
        braindump_list.removeChild(listItem);
    }
    
})

window.onload = init;