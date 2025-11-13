$(document).ready(function() {
    console.log("pronto!");

    $(".price, .qnt").on('input', function() {
        var $linha = $(this).parents("tr"); 
        var price = parseFloat($linha.find(".price").val()) || 0;
        var qnt = parseFloat($linha.find(".qtd").val()) || 0;
        
        var totalLinha = price * qnt;
        
        $linha.find(".total").val(totalLinha.toFixed(2)); 
        calcular(); 
    });
});

function calcular() {
    var totalGeral = 0;
    $(".total").each(function () {
        totalGeral += isNaN(parseFloat($(this).val())) ? 0 : parseFloat($(this).val());
    });
    $("#total-geral").text(totalGeral.toFixed(2));
}

function totalLinhas(){

    var totalLinhas = $("tr" ).length; 
    var mensagem = "Temos " + totalLinhas + " linhas.";
    
    $( "#info-linhas" ).text(mensagem); 
    alert(mensagem);
}