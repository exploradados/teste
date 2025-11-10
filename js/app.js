$(function(){

    $(window).scroll(function (event) {
        var percentBar = (($(document).scrollTop() * 100) / ($(document).innerHeight() - $(window).innerHeight()));
        $('.progress').css({width:percentBar + "%"});

        if ($(window).scrollTop() >= 100){
        	$('.bar-2').css({'transform':'translateY(0)'});
        	$('.bar-2 a').addClass('animated fadeInUp');
        } else{
        	$('.bar-2').css({'transform':'translateY(-75px)'});	
        	$('.bar-2 a').removeClass('animated fadeInUp');
        }
    });


    $('.btns-legenda').on('click',function(){

        var attrId = $(this).attr('data-id');
        var attrDiv = $('#' + attrId + ' .highcharts-series-group g path[stroke="' + $(this).attr('data-value') + '"]');
        
        if($(this).attr('data-value') != '#ed1b24' && $(this).attr('data-value') != '#f9a61a'){
            if(attrDiv.attr('style') == 'display: block;' || attrDiv.attr('style') == null){
                attrDiv.css({'display':'none'});
                $(this).addClass('ativo');
                $(this).find('.radioButton').addClass('ativo');
            }else{
                attrDiv.css({'display':'block'});
                $(this).removeClass('ativo');
                $(this).find('.radioButton').removeClass('ativo');
            }
        }
       
    });

   
});