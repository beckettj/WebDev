const toggle = document.getElementById('toggle');
toggle.addEventListener('click', () => {
    document.body.classList.toggle('white-bg')
});

const factList = [
    "The first Olympic Games took place in 776 BC.",
    "Gold medals are actually mostly made of silver!",
    "Tug of War used to be an Olympic event!",
    "The 2012 London Games were the first where every country had female athletes.",
    "WashU's own Francis Field hosted the Olympics in 1904!"
];
const factButton = document.querySelector('#fact-btn');
factButton.addEventListener('click', ()=>{
    showFact();
})
let index = 0;
function showFact() {
    const randomFact = factList[index%factList.length];
    document.querySelector("#fact-display").innerText = randomFact;
    index++
}
const voteButton = document.querySelector("#submit"); 
const voteInput = document.querySelector("#name");

voteButton.addEventListener('click', (event)=>{
    event.preventDefault();
    voteInput.value = ""; 
    voteInput.style.color = blue;
});