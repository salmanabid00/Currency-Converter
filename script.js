const Base_URL= "https://latest.currency-api.pages.dev/v1/currencies"

const dropDownS = document.querySelectorAll(".dropDown select");
const btn= document.querySelector(" form button");

const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");

const msg= document.querySelector(".msg");




 let i=0;



for( let select of dropDownS){
  for (currCode in countryList){
  let newOption= document.createElement("option");
  newOption.innerText= currCode;
  newOption.value= currCode;

  if(select.name==="from" && currCode==="USD"){
    newOption.selected= "selected"

  
}else if(select.name==="to" && currCode==="PKR"){
    newOption.selected= "selected"
}
select.appendChild(newOption);
  }

  select.addEventListener("change",(evt)=>{
    updateFlag(evt.target);
  })
}

 const updatExcahngeRate= async ()=>{
    let amount = document.querySelector(".amount input");
  let amtValue = amount.value;
  if(amtValue===" " || amtValue<1){
    amtValue=1;
    amount.value="1";
  }



  const URL = `${Base_URL}/${fromCurr.value.toLowerCase()}.json`;
  let response= await fetch(URL);
  let data = await response.json();
 let rate = data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];
  let finalAmount= amtValue* rate;
  msg.innerText= `${amtValue} ${fromCurr.value} = ${finalAmount.toFixed(2)} ${toCurr.value}`;
   
 }


const updateFlag = (element) => {
  let currcCode = element.value;
  let countryCode = countryList[currcCode];

  let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;

  let img = element.parentElement.querySelector("img");

  img.src = newSrc;
};



btn.addEventListener("click", (evt)=>{
  evt.preventDefault();
  updatExcahngeRate();

  
})

window.addEventListener("load",()=>{
  updatExcahngeRate();

})
