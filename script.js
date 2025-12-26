$(document).ready(function() 
{
    $('#name').blur(function() {
        if ($(this).val().trim() === '') {
            $(this).addClass('error'); 
        } else {
            $(this).removeClass('error'); 
        }
    });

    $('#submitBtn').click(function() {
        const nameVal = $('#name').val().trim();
        if (nameVal === '') {
            $('#name').addClass('error');
            $('#greeting').text('');
        } else {
            $('#name').removeClass('error');
            $('#greeting').text(`Привет, ${nameVal}!`);
        }
    });

});
