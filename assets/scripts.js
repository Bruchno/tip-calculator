let data_for_calculations = {
    bill: undefined,
    tip: undefined,
    persons: undefined
}

function changeInput(e, fild, person=false) {
    let summ = e.target.value;
    let val_bill = validateInput(summ, person);    
    data_for_calculations[fild] = val_bill ? summ : undefined;
    let change_class;
    if(val_bill) {
        change_class = "success-input";
        totalCalculator();
    } else {
        change_class = "err-input";     
        clearOutput();   
    }
    errInput($('#' + fild), change_class);
    return change_class == "success-input";
}

function validateInput(value, person) {
    if (!value) return false;                
    if (isNaN(value)) return false;  
    if (+value <= 0) return false;    
    if (!person) return true;       
    if (!Number.isInteger(+value)) return false;     
    return true;
}
function errInput (el, addClass) {
    let parent = getParrent(el);
    let id = getId (el);    
    $(parent).attr("class", "input-wrap " + id + " " + addClass);
}
function getId (el){
    return $(el).attr('id');
}
function getParrent(el) {
    return el.closest(".input-wrap");
}
function allReset() {
    clearFilds();
    deleteData ();
    deleteTips();
    btnDisabled(true);
}
function btnDisabled (status) {
    $('#btn-reset').prop('disabled', status);
    if(status) {
        $('#btn-reset').prop('class', 'btn_reset');
    }
}
function clearFilds() {
    let allInputs = $(':input[type="number"]');
    $.each(allInputs, function(i) {
        $(allInputs[i]).val('');
        let id = $(allInputs[i]).attr('id');
        let parent = getParrent(allInputs[i]);
        $(parent).attr('class', "input-wrap " + id);
    });
    clearOutput();
}
function clearOutput() {
    let output_val = $('.value-block');
    $.each(output_val, function(i) {        
        $(output_val[i]).text('0.00');
    });
}
function deleteData () {
    $.each(data_for_calculations, function(key) {
        data_for_calculations[key] = 'undefined';
    });
}
function deleteTips() {
    let allTips = $(':input[type=radio]');
    $.each(allTips, function (i) {
        $(allTips[i]).prop('checked', false);
    });
    data_for_calculations.tip = 'undefined';
}
function totalCalculator() {
    let total = true;
    let i = 0;
    $.each(data_for_calculations, function(key, value) {
        if(!value){ total = false; } else {i++;}
        if(key == 'tip' && value !== 'undefined') { guise(); }
    });
    let btn_reset = $('#btn-reset');    
    if(i > 0 && i < 3) {
        btn_reset.addClass("wait");
        return false;
    }    
    if(total) {
        calculate ();        
        btnDisabled(false);
        btn_reset.removeClass('wait');
        btn_reset.addClass("reset");                
    }
    return true;
}
function calculate () {
    if(data_for_calculations.bill == 'undefined' || 
        data_for_calculations.persons == 'undefined' || 
        data_for_calculations.tip == 'undefined') {
            btnDisabled(true);
            return false;
        }
    let start_sum = data_for_calculations.bill / data_for_calculations.persons;
    let interes = data_for_calculations.tip;
    let for_person_interes = start_sum * interes / 100;
    let total = start_sum + for_person_interes;
    $('#output-person').text(Math.trunc(for_person_interes * 100) / 100);
    $('#output-total').text(total.toFixed(2));
}

function guise() {   
    let allInputs = $(':input[type="number"]');
    $.each(allInputs, function(i) {
        let current = allInputs[i];
        let id = getId (current);
        if(!current.value) {
            errInput (current, "err-input");      
            if(id == "persons") {
                beSero ('block');
            }            
        }
    });
    $('#interest-custom').prop('disabled', false);
}
function beSero (dsp){
    $('.be-zero').css('display', dsp);
}

$(document).ready(function() {
        $('#bill').on('input', (e) => {
            changeInput(e, 'bill');
        });
        $('input[type="radio"]').on('change', function() {  
            data_for_calculations.tip = $(this).val();            
            totalCalculator();
        });
        $('#persons').on('input', (e) => {
            let valid = changeInput(e, 'persons', true);
            if(valid) { beSero ('none'); }
        });
        $('#btn-reset').on('click', () => {
            allReset();
        });
        $('#interest-custom').on('click', () => {
            // TODO: popup with custom interes
            deleteTips();
            clearOutput();
        });
});