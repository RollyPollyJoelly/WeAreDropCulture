document.addEventListener("DOMContentLoaded", (event) => {
    gsap.registerPlugin(DrawSVGPlugin)
    // gsap code here!

    gsap.set("#Drop, #rainDrop, #filler, #Culture", { visibility: "visible" });

    gsap.set("#Drop path, #Culture path", {

        stroke: "gray",
        fill: "none"
    })
    gsap.set("#filler path", {

        stroke: "gray",
        fill: "none"
    })

    //raindrop
    let tl = gsap.timeline();


    tl.from("#rainDrop path", .5, { drawSVG: 0, y: -100 })
    tl.to("#dropshine ", 1, { fill: "#000000" })
    tl.to("#outterdrop", 1, { fill: "#FFFFFF" })



    // drop


    tl.from("#Drop path", 2, { drawSVG: 0, y: -100 })
    tl.to("#outerDrop, #innerD, #innerR, #innerO, #innerP ", 1, { fill: "#000000" })
    tl.to("#outerD, #outerR, #outerO, #outerP, #star", 1, { fill: "#FFFFFF" })





    // culture
    tl.from("#Culture path", 2, { drawSVG: 0, y: 100 })
    tl.to("#outerculture, #innerbotR", 1, { fill: "#000000" })
    tl.to("#outerC, #outerU, #outerL, #outerT, #outerU1, #outerR1, #outerE", 1, { fill: "#FFFFFF" })


    //filler
    tl.from("#filler path", .5, { drawSVG: 0, y: -100 })
    tl.to("#leftFill, #rightFill", 1, { fill: "#FFFFFF" })
});