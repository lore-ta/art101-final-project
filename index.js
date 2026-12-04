$("#awake").click( function(){
  
   $("#wakeUp").show();
   $("#home").hide();


});


$("#yes").click( function(){


   $("#yesResult").show();
   $("#wakeUp").hide();


});


$("#no").click( function(){


   $("#noResult").show();
   $("#wakeUp").hide();


});


$("#fine").click( function(){


   $("#noResult").hide();
   $("#getReady").show();


});


$("#go").click( function(){


   $("#yesResult").hide();
   $("#getReady").show();

});

$("#leaveApartment").click( function(){

    $("#getReady").hide();
    $("#busStop").show();

});

<<<<<<< HEAD
=======

>>>>>>> 7219ed16ba8546c2ba8faf6dcb9c36a5970c7336
$("#eyes").click( function(){

    $("#busStop").hide();
    $("#oakes").show();

});

$("#eyess").click( function(){

    $("#bus").hide();
    $("#oakes").show();
});

$("#excuse").click( function(){

    $("#oakes").hide();
    $("#again").show();
});

$("#getout").click( function(){

    $("#oakes").hide();
    $("#again").show();
});

$("#wait").click( function(){

    $("#again").hide();
    $("#classroom").show();
});

$("#leave").click( function(){

    $("#again").hide();
    $("#classroom").show();
});

$("#classroom2").click( function(){

    $("#classroom").hide();
    $("#empty").show();
});


  document.getElementById("endingText").addEventListener("click", function() {
    location.reload();
  });
  