const input = document.getElementById('text-input');
const button = document.getElementById('check-btn');
const result = document.getElementById('result');

button.addEventListener('click', () => {
    const regex = input.value.toLowerCase().replace(/[^A-Za-z0-9]/g,'')

    if(input.value === ''){
        alert('Please input a value')
    } else if (input.value.length === 1){
        result.innerText = `${input.value} is a palindrome`
    } else if (regex === [...regex].reverse().join('') ) {
        result.innerText = `${input.value} is a palindrome`
    } else { 
        result.innerText = `${input.value} is not a palindrome`
    }
})