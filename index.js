const navs = document.querySelectorAll('.Sidebar div > span');
const steps = document.querySelectorAll('section');
const nextStep = document.querySelectorAll('.button');
const goBack = document.querySelectorAll('.btn');
const option = document.querySelectorAll('.option')
const Switch = document.querySelector('.switch');
const options = document.querySelector('.options');
const monthly = document.querySelector('.month');
const yearly = document.querySelector('.year');
const choices = document.querySelectorAll('.choice > div');
const add_ons = document.querySelectorAll('.add-ons');
const planChosen = document.querySelector('.plan');
const pricePlan = document.querySelector('.price');
const priceAdd_ons = document.querySelectorAll('.add_ons_Price');
const finishPrice = document.querySelectorAll('.finishPrice');
const total = document.querySelector('.total');
const InputSwitch = document.querySelector('.switch input');
const optionPrices = document.querySelectorAll('.optionPrice');
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
let finalPricePlan = 0;
let finiprices = [];



function renderStep(){
    navs.forEach((n, i) => n.classList.toggle("change", !steps[i].classList.contains("hidden")))
}

function choiceOption(element, price){
    option.forEach((o, i) => o.classList.toggle("optionClicked", option[i].children[1].firstElementChild.textContent === element))

    planChosen.textContent = `${element}(${InputSwitch.checked ? "Yearly" : "Monthly"})`
    pricePlan.textContent = `+$${price}/${InputSwitch.checked ? "yr" : "mo"}`
    finalPricePlan = price
    
}

function toggleAddon(index,checked, price){
    if(checked){
        finiprices[index] = price
        finishPrice[index].textContent = `+$${price}/${InputSwitch.checked ? "yr" : "mo"}`
        choices[index].classList.add("choiceClicked");
        add_ons[index].classList.remove("hidden");
    }else{
        finiprices[index] = 0;
        choices[index].classList.remove("choiceClicked");
        add_ons[index].classList.add("hidden");
    }
}

function resetAddon(){
    choices.forEach((a,i) => {
        a.classList.remove("choiceClicked");
        a.querySelector("input").checked = false;
        add_ons[i].classList.add("hidden");
        finiprices[i] = 0;
    })

}

function validateStep1() {
  let valid = true;

  steps[0].querySelectorAll(".error").forEach(el => el.remove());
  [nameInput, emailInput, phoneInput].forEach(i => i.classList.remove("border-red-500"));

  if (nameInput.value.trim() === "") {
    showError(nameInput, "Name is required");
    valid = false;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(emailInput.value.trim())) {
    showError(emailInput, "Enter a valid email address");
    valid = false;
  }

  
  const phoneRegex = /^[+0-9\s-]{6,}$/;
  if (!phoneRegex.test(phoneInput.value.trim())) {
    showError(phoneInput, "Enter a valid phone number");
    valid = false;
  }

  return valid;
}

function validateStep2(){
    return document.querySelector(".option.optionClicked") !== null;
}
function validateStep3(){
    return document.querySelector(".choice input:checked") !== null ;
}

function showError(input, message) {
  const error = document.createElement("p");
  error.textContent = message;
  error.classList.add("error", "text-red-500", "text-xs", "-mt-[1.5rem]", "text-right");
  input.classList.add("border-red-500");
  input.insertAdjacentElement("afterend", error);
}


choices[0].querySelector("input").addEventListener("change", e => toggleAddon(0, e.target.checked, InputSwitch.checked ? 10 : 1));
choices[1].querySelector("input").addEventListener("change", e => toggleAddon(1, e.target.checked, InputSwitch.checked ? 20 : 2));
choices[2].querySelector("input").addEventListener("change", e => toggleAddon(2, e.target.checked, InputSwitch.checked ? 20 : 2));


option[0].addEventListener('click',() => choiceOption("Arcade", InputSwitch.checked ? 90 : 9));

option[1].addEventListener('click',() => choiceOption("Advanced", InputSwitch.checked ? 120 : 12));

option[2].addEventListener('click',() => choiceOption("Pro", InputSwitch.checked ? 150 : 15));


Switch.addEventListener('click',() => {

    monthly.classList.toggle("text-gray-400", InputSwitch.checked);
    yearly.classList.toggle("!text-blue-950", InputSwitch.checked);
    document.querySelectorAll('.add').forEach(a => a.classList.toggle("!hidden", !InputSwitch.checked))
    option.forEach((o, i) => o.classList.remove("optionClicked"))
    resetAddon();
  
    optionPrices[0].textContent =`${InputSwitch.checked ? "$90/yr" : "$9/mo"}`
    optionPrices[1].textContent =`${InputSwitch.checked ? "$120/yr" : "$12/mo"}`
    optionPrices[2].textContent =`${InputSwitch.checked ? "$150/yr": "$15/mo"}`
        
})

nextStep.forEach(element => {
    element.addEventListener('click', (e) => {
        if(element === nextStep[0] && !validateStep1()){
            e.preventDefault();
            return;
        }
        if(element === nextStep[1] && !validateStep2()){
            e.preventDefault();
            alert("You must select your plan")
            return;
        }
         if(element === nextStep[2] && !validateStep3()){
            e.preventDefault();
            alert("You must pick at least one Add-ons")
            return;
        }
        element.closest("section").classList.add("hidden");
        element.closest("section").nextElementSibling.classList.remove("hidden");
        renderStep();
    })
})

goBack.forEach(element => {
    element.addEventListener('click', () =>{
        element.closest("section").classList.add("hidden");
        element.closest("section").previousElementSibling.classList.remove("hidden");
        renderStep();
    })
})

nextStep[1].addEventListener('click',() => {
    priceAdd_ons[0].textContent =`${InputSwitch.checked ? "+$10/yr" : "+$1/mo"}`
    priceAdd_ons[1].textContent =`${InputSwitch.checked ? "+$20/yr" : "+$2/mo"}`
    priceAdd_ons[2].textContent =`${InputSwitch.checked ? "+$20/yr": "+$2/mo"}`
})
nextStep[2].addEventListener('click', () => {
    let FinalTotal = finalPricePlan + finiprices.reduce((acc, a) => acc + a , 0);
    total.textContent = `+$${FinalTotal}/${InputSwitch.checked ? "yr" : "mo"}`

})




