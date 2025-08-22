function pressBtn (digits) {
    document.getElementById("showContent").value += digits;
};

function answerTo () {
    const showContent = document.getElementById("showContent").value;
    const showAnswer = document.getElementById("showAnswer");

    if(showContent === ''){
        showAnswer.style.fontSize = '0'
    }else{
            try {
        const anotherOne = document.getElementById("showContent").value = eval(showContent);
        showAnswer.innerHTML = anotherOne;
    } catch {
        document.getElementById("showContent").value = 'Error';
        anotherOne.innerHTML = showAnswer;   
    }
    document.getElementById("showContent").value = '';
    showAnswer.style.color = 'white';
    showAnswer.style.fontSize = '16px';
    };
};

function cancelIt (){
    document.getElementById("showContent").value = '';
    document.getElementById("showAnswer").textContent = '';
}

function deleteOne(){
    const erase = document.getElementById("showContent");
    erase.value = erase.value.slice(0, -1);
};