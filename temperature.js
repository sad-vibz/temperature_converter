const textbox = document.getElementById('tmp_inp');
const toFarenheit = document.getElementById('c_to_f');
const toCelsius = document.getElementById('f_to_c');
const result = document.getElementById('num_res');
const unit = document.getElementById('unit');
const result_box = document.getElementById('result_spc');
let temp;


function c_unit_C(){
    unit.textContent = "C";
    result.textContent = "0.0";
}
function f_unit_F(){
    unit.textContent = "F";
    result.textContent = "0.0";
}

function convert(){
    if(toFarenheit.checked && textbox.value.trim() != ""){
        result.textContent = Math.round((Number(textbox.value)*9/5 +32)*100)/100;
        console.log(typeof textbox.value, textbox.value);
    }

    else if(toCelsius.checked && textbox.value.trim() !=""){
        result.textContent = Math.round(((Number(textbox.value)-32) * (5/9))*100)/100;
        console.log(textbox.value);
    }
    else{
        result.textContent = "Enter a Temperature value";
    }
}
