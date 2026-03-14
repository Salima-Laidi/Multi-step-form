const steps = document.querySelectorAll(".side-bar span");
const stepBlocks = document.querySelectorAll(".column");
const nexts = document.querySelectorAll(".next");
const backs = document.querySelectorAll(".back");
const confirm = document.querySelector(".confirm");
const inputs = document.querySelectorAll(".step-one input");
const firstError = document.querySelectorAll(".error-one");
const secondError = document.querySelectorAll(".error-two");
const thirdError = document.querySelectorAll(".error-three");
//step two elements
const options = document.querySelectorAll('input[type="radio"]');
const optionsLabels = document.querySelectorAll(".option");
const optionName = document.querySelectorAll(".option .name");
const optionPrice = document.querySelectorAll(".option span");
const checked = document.querySelector("#check");
// step three elements
const adds = document.querySelectorAll(' .step-three input[type="checkbox"]');
const addsLabels = document.querySelectorAll(".add");
const boxs = document.querySelectorAll(".box");
const addName = document.querySelectorAll(".add .content .titre");
const addPrice = document.querySelectorAll(".price");
// step four elements
const special = document.querySelectorAll(".special");
const sideBar = document.querySelector(".side-bar");
const stepfourContainer = document.querySelector(".mini-container");
const totale = document.querySelector(".total");



const stepTwoArray = [90, 120, 150];
const stepThreeArray = [10, 20, 20];






//BUTTONS


// next buttons
nexts.forEach(function(next, index){
    next.addEventListener("click", function(e){
        // we use e.preventDefault() to prevent the default behavior of the button which is to submit the from and refresh the page ( we use it when we use the click event on button that is inside a form)
        e.preventDefault();
        // i will use a variable to check if all the inputs in the first step are filled or not because i want to make sure that all of them are filled before moving to the next step but the other steps have only one input so i will just check if it is filled or not
        let allFilled = true;
        // the validation for the first step is different from the other steps because it has multiple inputs and i want to make sure that all of them are filled before moving to the next step but the other steps have only one input so i will just check if it is filled or not
        if(index === 0){
            inputs.forEach(function(input, index){
                if(input.value === ""){
                    input.style.border = "1px solid var(--Red-500)";
                    firstError[index].style.display = "block";
                    allFilled = false;
                }
            // the validation for the email 
            if(!inputs[1].value.includes("@gmail.com") && inputs[1].value !== ""){
                inputs[1].style.border = "1px solid var(--Red-500)";
                secondError[0].style.display = "block";
                allFilled = false;
            }
            // the validation for the phone number
            if(inputs[2].value.length !== 10 && inputs[2].value !== ""){
                inputs[2].style.border = "1px solid var(--Red-500)";
                secondError[1].style.display = "block";
                allFilled = false;
            }

            })
            if(allFilled){
                stepBlocks[0].style.display = "none";
                stepBlocks[1].style.display = "flex";
                steps.forEach(function(step){
                    step.style.background = "transparent";
                    step.style.border = "1px solid var(--White)";
                    step.style.color = "var(--White)";
                })
                steps[1].style.background = "var(--Blue-200)";
                steps[1].style.color = "var(--Blue-950)";
                steps[1].style.border = "none";
                steps[1].style.transition = "0.3s";
            }
        } // validation for the second step is to check if the user has chosen a plan or not because if the user didn't choose a plan we don't want to move to the next step
        else if(index === 1){
            // if the user didn't choose a plan choosedName and choosedPrice will be empty strings because we set them to empty strings at the beginning and we will update them when the user choose a plan but if the user didn't choose a plan they will remain empty strings so we can use that to check if the user chose a plan or not
            if(optionIndex === null){
                optionsLabels.forEach(function(optionLabel , index){
                    optionLabel.style.border = "1px solid var(--Red-500)";
                    thirdError[index].style.display = "block";
                })
            }else{
                stepBlocks[1].style.display = "none";
                stepBlocks[2].style.display = "flex";
                steps.forEach(function(step){
                    step.style.background = "transparent";
                    step.style.border = "1px solid var(--White)";
                    step.style.color = "var(--White)";
                })
                steps[2].style.background = "var(--Blue-200)";
                steps[2].style.color = "var(--Blue-950)";
                steps[2].style.border = "none";
                steps[2].style.transition = "0.3s";
            }
        } // we need to fill the step four after the user click the next button in the step three because we want to show the user a summary of what he chose in the step two and the add ons that he chose in the step three, so we can`t fill the step four before the user click the next button in the step three because we don't know what the user will choose in the step three, so we need to wait until the user click the next button in the step three because the variables will be undified because they are empty
        else if(index === 2){
            stepBlocks[2].style.display = "none";
                stepBlocks[3].style.display = "flex";
                steps.forEach(function(step){
                    step.style.background = "transparent";
                    step.style.border = "1px solid var(--White)";
                    step.style.color = "var(--White)";
                })
                steps[3].style.background = "var(--Blue-200)";
                steps[3].style.color = "var(--Blue-950)";
                steps[3].style.border = "none";
                steps[3].style.transition = "0.3s";

            // we call this function to fill step four when we go from step three to step four
            displayStepFour();
        }
    })
});



// back buttons

backs.forEach(function(back, index){
    back.addEventListener("click", function(e){
        e.preventDefault();
        stepBlocks[index + 1].style.display = "none";
        stepBlocks[index].style.display = "flex";
        steps.forEach(function(step){
                step.style.background = "transparent";
                step.style.border = "1px solid var(--White)";
                step.style.color = "var(--White)";
            })
            steps[index].style.background = "var(--Blue-200)";
            steps[index].style.color = "var(--Blue-950)";
            steps[index].style.border = "none";
            steps[index].style.transition = "0.3s";
    })
})





// confirm
confirm.addEventListener("click", function(e){
        e.preventDefault();
    stepBlocks[3].style.display = "none";
    stepBlocks[4].style.display = "flex";
})






//step one

//i need to use the input event because it fires when the user types in the input and also when the user paste something in the input
//it removes the error effect when the input is filled
inputs.forEach(function(input, index){
    input.addEventListener("input", function(){
        input.style.border = "";
        firstError[index].style.display = "";
        secondError[0].style.display = "";
        secondError[1].style.display = "";
    })
})

// it prevents the user from entering  anything other than letters in the first and the second input
inputs[0].addEventListener("input", function(){
    this.value = this.value.replace(/[0-9]/g, "");
})
inputs[1].addEventListener("input", function(){
    this.value = this.value.replace(/[0-9]/g, "");
})
// it prevents the user from entering  anything other than numbers in the phone number input
inputs[2].addEventListener("input", function(){
    this.value = this.value.replace(/[^0-9]/g, "");
})





// step two




let choosedType = "Monthly";
let choosedType2 = "Month";
let choosedType3 = "mo";
let optionIndex = null;


// to choose your plan 
options.forEach(function(option, index){
    option.addEventListener("change", function(){
        // reset all the options
        optionsLabels.forEach(function(label){
            label.style.border = "";
            label.style.background = "";
        })
        // to remove the error effect when the user choose a plan
        thirdError.forEach(function(error){
            error.style.display = "";
        })
        // highlight the choosed option
        optionsLabels[index].style.border = "1px solid var(--Purple-600)";
        optionsLabels[index].style.background = "var(--Blue-100)";
        // we better store the choosed option index only so when we change the plan type it`s name and price will be updated in step four, otherwise if we store it`s name and price in variables when we change the plan the price will stay fixed in step four and wont be updated with the plan type
        optionIndex = index;
    })
})





// to choose monthly or yearly plan
// change event is used to detect when the user changes the state of the checkbox that means  when it checked or unchecked
checked.addEventListener("change", function(){
    //checked property is used to check if the checkbox is checked or not it returns true if the checkbox is checked and false if it is unchecked
    if(this.checked){
        choosedType = "Yearly";
        choosedType2 = "Year";
        choosedType3 = "yr";
        // changing step two prices
        optionPrice.forEach(function(price, index){
            price.innerHTML = `$ ${stepTwoArray[index]}/yr`;
            special[index].style.display = "block";
        })

        // changing step three prices
        addPrice.forEach(function(price, index){
            price.innerHTML = `$ ${stepThreeArray[index]}/yr`;
        })
        
    }
    // if the checkbox is unchecked we need to reset the prices to the monthly prices and hide the special offer
    else{
        choosedType = "Monthly";
        choosedType2 = "Month";
        choosedType3 = "mo";
        // changing step two prices
        optionPrice.forEach(function(price, index){
            price.innerHTML = `$ ${stepTwoArray[index]/10}/mo`;
            special[index].style.display = "none";
        })
        // changing step three prices
        addPrice.forEach(function(price, index){
            price.innerHTML = `$ ${stepThreeArray[index]/10}/mo`;
        })
    }
    // we call this function when the chekbox state change because we need to update the step four prices when the user change the plan type
    displayStepFour();
})



// step three

let addsIndex = [];


adds.forEach(function(add, index){
    add.addEventListener("change", function(){
        if(add.checked){
            addsLabels[index].style.border = "1px solid var(--Purple-600)";
            addsLabels[index].style.background = "var(--Blue-100)";
            boxs[index].style.background = "var(--Purple-600)";
            // we better store the choosed adds index so when we change the plan type there price will be updated in step four, but when we store it`s name and price in variables there price will stay fixed in step four and wont be updated with the plan type
            addsIndex.push(index);

        }else{
            addsLabels[index].style.border = "";
            addsLabels[index].style.background = "";
            boxs[index].style.background = "";
            addsIndex =  addsIndex.filter(function(i){
                return i !== index;
            })
        }
    })
})




// step four
function displayStepFour(){
    let totalAdds = 0;
    stepfourContainer.innerHTML = `
        <div class="chosen-option">
            <div class="choosed">
                <p>${optionName[optionIndex].textContent} (${choosedType})</p>
                <a href="#second-step">Change</a>
            </div>
            <span>${optionPrice[optionIndex].textContent}</span>
        </div>
        <hr>
    `;
    for(let i = 0; i<addsIndex.length; i++){
        let element = document.createElement("div");
        element.className = "chosen-add";
        element.innerHTML = `
        <p>${addName[addsIndex[i]].textContent}</p>
        <p class="cost">${addPrice[addsIndex[i]].textContent}</p>
        `;
        // we need to add regular expression to remove the $ sign from the price because parseInt can`t turn the string into a number if it has the sign $
        stepfourContainer.append(element);
        // we use textContent to get the text inside the element
        totalAdds += parseInt(addPrice[addsIndex[i]].textContent.replace(/[$]/g, ''));
    }
    totale.innerHTML = `
    <p>Total (per ${choosedType2})</p>
    <span>+$${parseInt(optionPrice[optionIndex].textContent.replace(/[$]/g, '')) + totalAdds}/${choosedType3}</span>
    `;
    // i used stepfourContainer.querySelector("a") to select the change link because this link is inside the step four in javascript not in html that`s why we needed to do it inside next button code and we needed to used stepFourContainer not document
    stepfourContainer.querySelector("a").addEventListener("click", function(){
        stepBlocks[3].style.display = "none";
        stepBlocks[1].style.display = "flex";
        steps.forEach(function(step){
            step.style.background = "transparent";
            step.style.border = "1px solid var(--White)";
            step.style.color = "var(--White)";
        })
        steps[1].style.background = "var(--Blue-200)";
        steps[1].style.color = "var(--Blue-950)";
        steps[1].style.border = "none";
        steps[1].style.transition = "0.3s";
        })
}