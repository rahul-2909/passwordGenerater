// const inputSlider = document.querySelector("[data-lengthSlider]");
// const lengthDisplay = document.querySelector("[data-lengthNumber]")
// const passwordDisplay = document.querySelector("[data-passwordDisplay]");
// const copybtn = document.querySelector("[data-copy]");
// const copyMsg = document.querySelector("[data-copyMsg]");
// const uppercaseCheck = document.querySelector("#uppercase");
// const lowercaseCheck = document.querySelector("#lowercase");
// const numbersCheck = document.querySelector("#numbers");
// const symbolsCheck = document.querySelector("#symbols");
// const indicator = document.querySelector("[data-indicator]");
// const generateBtn = document.querySelector(".GenerateButton");
// const allCheckBox = document.querySelectorAll("input[type=checkbox]");
// const symbols = "~!@#$%^&*()_-+={}[]:;<>,.?/|"


// let password = "";
// let passwordLength = 10;
// let checkCount = 1;
// handleSlider();

// function handleSlider() {
//     inputSlider.value = passwordLength;
//     lengthDisplay.innerText = passwordLength;
// }


// function setIndicator(color) {
//     indicator.style.backgroundColor = color;
//     // indicator.style

// }

// function getRandomInteger(min, max) {
//     return Math.floor(Math.random() * (max - min)) + min;
// }

// function generateRandomNumber() {
//     return getRandomInteger(0, 9);
// }

// function generateLowercase() {
//     return String.fromCharCode(getRandomInteger(97, 123));
// }

// function generateUppercase() {
//     return String.fromCharCode(getRandomInteger(65, 91));
// }

// function generateSymbole() {
//     const randomNum = getRandomInteger(0, symbols.length);
//     return symbols.charAt(randomNum)
// }

// function calcStrenth() {
//     let hasUpper = false;
//     let hasLower = false;
//     let hasNum = false;
//     let hasSym = false;

//     if (uppercaseCheck.checked) hasUpper = true;
//     if (lowercaseCheck.checked) hasLower = true;
//     if (numbersCheck.checked) hasNum = true;
//     if (symbolsCheck.checked) hasSym = true;

//     if (hasUpper && hasLower && (hasNum || hasSym) && passwordLength >= 8) {
//         setIndicator("#0f0");
//     } else if (
//         (hasLower || hasUpper) &&
//         (hasNum || hasSym) &&
//         passwordLength >= 6) {
//         setIndicator("#ff0");
//     } else {
//         setIndicator("#f00");
//     }
// }

// async function copyContent() {
//     try {
//         await navigator.clipboard.writeText(passwordDisplay.value);
//         copyMsg.innerText = "copied";
//     }
//     catch (e) {
//         copyMsg.innerText = "failed"
//     }
//     copyMsg.classList.add('active')
//     setTimeout(() => {
//         copyMsg.classList.remove('active');
//     }, 2000);

// }

// inputSlider.addEventListener('input', function (e) {
//     passwordLength = e.target.value;
//     handleSlider();
// })

// copybtn.addEventListener('click', function () {
//     if (passwordDisplay.value) {
//         copyContent();
//     }
// })
// function handleCheckBoxChange() {
//     checkCount = 0;
//     // allCheckBox.checked((checkBox) => {
//     //     if (checkBox.checked) {
//     //         checkCount++;
//     //     }
//     // });

//     allCheckBox.forEach((checkBox) => {
//         if (checkBox.checked) {
//             checkCount++;
//         }
//     });
    

//     if (passwordLength < checkCount) {
//         passwordLength = checkCount;
//         handleSlider();

//     }
// }

// allCheckBox.forEach((checkBox) => {
//     checkBox.addEventListener('change', handleCheckBoxChange());
// })

// function sfufflePassword(Array){

// }

// generateBtn.addEventListener('click', function () {
//     if (checkCount <= 0) return

//     if (passwordLength < checkCount) {
//         passwordLength = checkCount;
//         handleSlider();
//     }

//     // remove old password
//     password = "";

//     // if (uppercaseCheck.checked) {
//     //     password += generateUppercase();
//     // }
//     // if (lowercaseCheck.checked) {
//     //     password += generateLowercase();
//     // }
//     // if (numbersCheck.checked) {
//     //     password += generateRandomNumber();
//     // }
//     // if (symbolsCheck.checked) {
//     //     password += generateSymbole();
//     // }

//     let funcArr = [];

//     if(uppercaseCheck.checked)
//         funcArr.push(generateUppercase());

//     if(lowercaseCheck.checked)
//         funcArr.push(generateLowercase());

//     if(numbersCheck.checked)
//         funcArr.push(generateRandomNumber());

//     if(symbolsCheck.checked)
//         funcArr.push(generateSymbole());

//     for(let i=0; i<funcArr.length; i++){
//         password.funcArr[i]();
//     }

//     for(let i=0; i<passwordLength-funcArr.length; i++){
//         let randomIndex = getRandomInteger(0,funcArr.length);
//         password += funcArr[randomIndex]();
//     }
     
//     password = sfufflePassword(Array.from(password))

//     passwordDisplay.value = password;

//     calcStrenth();
// })

// // solve this error for above code
// // Uncaught TypeError: allCheckBox.checked is not a function
// //     at handleCheckBoxChange (script.js:104:17)
// //     at script.js:118:41
// //     at NodeList.forEach (<anonymous>)
// //     at script.js:117:13
// // handleCheckBoxChange @ script.js:104
// // (anonymous) @ script.js:118
// // (anonymous) @ script.js:117

// ------------------------------------------------------------------------------------------------

const inputSlider = document.querySelector("[data-lengthSlider]");
const lengthDisplay = document.querySelector("[data-lengthNumber]");
const passwordDisplay = document.querySelector("[data-passwordDisplay]");
const copybtn = document.querySelector("[data-copy]");
const copyMsg = document.querySelector("[data-copyMsg]");
const uppercaseCheck = document.querySelector("#uppercase");
const lowercaseCheck = document.querySelector("#lowercase");
const numbersCheck = document.querySelector("#numbers");
const symbolsCheck = document.querySelector("#symbols");
const indicator = document.querySelector("[data-indicator]");
const generateBtn = document.querySelector(".GenerateButton");
const allCheckBox = document.querySelectorAll("input[type=checkbox]");
const symbols = "~!@#$%^&*()_-+={}[]:;<>,.?/|";

let password = "";
let passwordLength = 10;
let checkCount = 0;

handleSlider();

function handleSlider() {
    inputSlider.value = passwordLength;
    lengthDisplay.innerText = passwordLength;
}

function setIndicator(color) {
    indicator.style.backgroundColor = color;
}

function getRandomInteger(min, max) {
    return Math.floor(Math.random() * (max - min)) + min;
}

function generateRandomNumber() {
    return getRandomInteger(0, 10);
}

function generateLowercase() {
    return String.fromCharCode(getRandomInteger(97, 123));
}

function generateUppercase() {
    return String.fromCharCode(getRandomInteger(65, 91));
}

function generateSymbol() {
    const randomNum = getRandomInteger(0, symbols.length);
    return symbols.charAt(randomNum);
}

function calcStrength() {
    let hasUpper = uppercaseCheck.checked;
    let hasLower = lowercaseCheck.checked;
    let hasNum = numbersCheck.checked;
    let hasSym = symbolsCheck.checked;

    if (hasUpper && hasLower && (hasNum || hasSym) && passwordLength >= 8) {
        setIndicator("#0f0");
    } else if ((hasLower || hasUpper) && (hasNum || hasSym) && passwordLength >= 6) {
        setIndicator("#ff0");
    } else {
        setIndicator("#f00");
    }
}

async function copyContent() {
    try {
        await navigator.clipboard.writeText(passwordDisplay.value);
        copyMsg.innerText = "Copied!";
    } catch (e) {
        copyMsg.innerText = "Failed!";
    }
    copyMsg.classList.add('active');
    setTimeout(() => {
        copyMsg.classList.remove('active');
    }, 2000);
}

inputSlider.addEventListener('input', function (e) {
    passwordLength = e.target.value;
    handleSlider();
});

copybtn.addEventListener('click', function () {
    if (passwordDisplay.value) {
        copyContent();
    }
});

function handleCheckBoxChange() {
    checkCount = 0;
    allCheckBox.forEach((checkBox) => {
        if (checkBox.checked) {
            checkCount++;
        }
    });

    if (passwordLength < checkCount) {
        passwordLength = checkCount;
        handleSlider();
    }
}

allCheckBox.forEach((checkBox) => {
    checkBox.addEventListener('change', handleCheckBoxChange);
});

function shufflePassword(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array.join('');
}

generateBtn.addEventListener('click', function () {
    if (checkCount <= 0) return;

    if (passwordLength < checkCount) {
        passwordLength = checkCount;
        handleSlider();
    }

    password = "";
    let funcArr = [];

    if (uppercaseCheck.checked) funcArr.push(generateUppercase);
    if (lowercaseCheck.checked) funcArr.push(generateLowercase);
    if (numbersCheck.checked) funcArr.push(generateRandomNumber);
    if (symbolsCheck.checked) funcArr.push(generateSymbol);

    // Ensure at least one character of each selected type
    for (let i = 0; i < funcArr.length; i++) {
        password += funcArr[i]();
    }

    // Fill the rest of the password length with random characters
    for (let i = 0; i < passwordLength - funcArr.length; i++) {
        let randomIndex = getRandomInteger(0, funcArr.length);
        password += funcArr[randomIndex]();
    }

    // Shuffle the password
    password = shufflePassword(Array.from(password));

    passwordDisplay.value = password;

    calcStrength();
});

