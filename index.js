let stress = 20;

function addStress(amount) {

    stress = stress + amount;

    if (stress > 100) {
        stress = 100;
    }
    if (stress < 0) {
        stress = 0;
    }


    $("#stressNumber").text(stress + "%");
    $("#stressBar").css("width", stress + "%");

 if (stress >= 80) {
        $("#stressBar").css("background-color", "red");
    } else if (stress >= 50) {
        $("#stressBar").css("background-color", "orange");
    } else {
        $("#stressBar").css("background-color", "lightgreen");
    }

}

let events = [
    "A banana slug crawls onto your shoe.",
    "Your phone battery drops to 1%.",
    "You accidentally step into a giant puddle.",
    "Your socks are completely soaked.",
    "You realize you forgot your student ID."
];


function randomEvent() {

    let number = Math.floor(Math.random() * events.length);

    $("#randomEvent").text(events[number]);

    addStress(5);

}

$("#awake").click( function(){

    $("#home").hide();
    $("#wakeUp").fadeIn(400);
    $("#stressBox").show();

});


$("#yes").click( function(){

    $("#wakeUp").hide();
    $("#yesResult").fadeIn(400);

    addStress(-5);

});


$("#no").click( function(){

    $("#wakeUp").hide();
    $("#noResult").fadeIn(400);

    addStress(10);

});


$("#fine").click( function(){

    $("#noResult").hide();
    $("#getReady").fadeIn(400);
});


$("#go").click( function(){

    $("#yesResult").hide();
    $("#getReady").fadeIn(400);

});


$("#leaveApartment").click( function(){

    $("#getReady").hide();
    $("#busStop").fadeIn(400);
    addStress(10);
});


$("#eyes").click( function(){

    $("#busStop").hide();
    $("#bus").fadeIn(400);
addStress(-10);

});


$("#eyess").click( function(){

    $("#bus").hide();
    $("#oakes").fadeIn(400);

    addStress(20);

});





$("#excuse").click( function(){

    $("#oakes").hide();
    $("#again").fadeIn(400);



    randomEvent();

});


$("#getout").click( function(){



    $("#oakes").hide();
    $("#again").fadeIn(400);
    addStress(10);
    randomEvent();

});




$("#wait").click( function(){

    $("#again").hide();
    $("#waitResult").fadeIn(400);
    addStress(15);

});


$("#leave").click( function(){

    $("#again").hide();
    $("#leaveResult").fadeIn(400);



    addStress(10);

});





$("#waitagain").click( function(){

    $("#waitResult").hide();
    $("#classroom").fadeIn(400);

});


$("#leave2").click( function(){

    $("#waitResult").hide();
    $("#leaveResult").fadeIn(400);

    addStress(5);

});






$("#waitagain2").click( function(){



    $("#leaveResult").hide();
    $("#waitResult").fadeIn(400);

    addStress(5);

});


$("#getoff").click( function(){

    $("#leaveResult").hide();
    $("#classroom").fadeIn(400);

});


$("#classroom2").click( function(){

    $("#classroom").hide();
    $("#empty").fadeIn(400);
     addStress(15);

});


$("#contemplate").click( function(){

    $("#empty").hide();
    $("#contemplateResult").fadeIn(400);
    addStress(-5);

});


$("#lockin").click( function(){



    $("#empty").hide();
    $("#lockinResult").fadeIn(400);


    addStress(20);
});





$("#email").click( function(){

    $("#lockinResult").hide();
    $("#emailResult").fadeIn(400);


    addStress(25);

});


$("#email2").click( function(){

    $("#contemplateResult").hide();
    $("#emailResult").fadeIn(400);
    addStress(25);

});


$("#GoHome").click( function(){

    $("#emailResult").hide();
    $("#finalA").fadeIn(400);

    addStress(-100);

});





$("#continue").click( function(){



    $("#finalA").hide();
    $("#stressBox").hide();
    $("#finalB").fadeIn(400);

});


$("#endingText").click( function(){

    location.reload();

});
