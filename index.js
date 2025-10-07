let myLeads = [];

const inputEl = document.getElementById("input1"); 
const buttonEl = document.getElementById("button1"); 
const ulEl = document.getElementById("ul_el");
const buttonEl2 = document.getElementById("button3");
const TabBtn = document.getElementById("button2")
let LeadsFromLocalStorage = JSON.parse(localStorage.getItem("myLeads"))


TabBtn.addEventListener ("click",function SaveTab(){
  chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
    var activeTab = tabs[0];
    var activeTabId = activeTab.id;
    myLeads.push(tabs[0].url)
  localStorage.setItem("myLeads",JSON.stringify(myLeads))
  renderLeads()
  });
  
})

if(LeadsFromLocalStorage){
  myLeads = LeadsFromLocalStorage
  renderLeads()
}

buttonEl2.addEventListener("dblclick",function deleteAll(){
  localStorage.clear()
  myLeads = []
  renderLeads()
} )

buttonEl.addEventListener("click", function save() {
  myLeads.push(inputEl.value);
  inputEl.value = "";

 localStorage.setItem("myLeads",JSON.stringify(myLeads))
 renderLeads();

});

function renderLeads() {
  let listItems = "";

  for (let i = 0; i < myLeads.length; i++) {
    listItems += "<li><a target = '_blank' href="+myLeads+"'>" + myLeads[i] + "</a></li>";
  }

  ulEl.innerHTML = listItems;
}
