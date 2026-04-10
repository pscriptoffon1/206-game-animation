let rotateX = 0;
let rotateY = 0;

let cubes = $(".cube");

$("#rotateY").click(function () {

    // 1. СБЛИЖЕНИЕ
    $(cubes[0]).css("transform", "translateX(50px)");
    $(cubes[1]).css("transform", "translateX(-50px)");

    setTimeout(() => {

        // 2. РАЗЛЁТ + вращение
        rotateX += 720;
        rotateY += 920;

        $(cubes[0]).css("transform",
            `translate(-160px, -80px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`
        );

        $(cubes[1]).css("transform",
            `translate(260px, -190px) rotateX(${rotateX}deg) rotateY(${-rotateY}deg)`
        );

    }, 600);

});