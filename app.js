const form = document.querySelector(".form")
const inputs = document.querySelectorAll("input")
const verifyBtn = document.querySelector(".submit")

const toggleFilledClass = function (field) {
    if (field.value) {
        field.classList.add("filled")
    } else {
        field.classList.remove("filled")
    }
}

const isAllInputFilled = function () {
    return Array.from(inputs).every(function(input) {
        return input.value 
    })
}

const getOtpText = function () {
    let text = "";
    inputs.forEach(function(input){
        text += input.value
    })
    return text;
}

const verifyOTP = function () {
    if (isAllInputFilled()) {
        const OTP = getOtpText()
        alert(`Your OTP is ${OTP}`)
    }
}

// Important
inputs.forEach(function(input, currentIndex){
    toggleFilledClass(input)

    // Paste event
    input.addEventListener("paste", function(e){
        e.preventDefault()
        const text = e.clipboardData.getData("text")
        console.log(e)
        inputs.forEach(function(item, index){
            if (index >= currentIndex && text[index - currentIndex]) {
                item.focus();
                item.value = text[index - currentIndex] || "";
                toggleFilledClass(item)
                verifyOTP()
            }
        })
    })

    // Backspace event
    input.addEventListener("keydown", function(e){
        console.log(e)
        if (e.keyCode === 8) {
            e.preventDefault()
            input.value = ""
            toggleFilledClass(input)
            if (input.previousElementSibling) {
                input.previousElementSibling.focus()
            }
        } else {
            if (input.nextElementSibling && input.value) {
                input.nextElementSibling.focus()
            }
        }
    })
})

form.addEventListener("input", function(e){
    const target = e.target
    const value = target.value
    console.log({target, value})
    console.log(e)
    toggleFilledClass(target)

    if (target.nextElementSibling) {
        target.nextElementSibling.focus()
    }
    verifyOTP()
})