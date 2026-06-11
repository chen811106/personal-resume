window.addEventListener("scroll",()=>{

    const sections =
    document.querySelectorAll("section");

    sections.forEach(section=>{

        const top =
        section.getBoundingClientRect().top;

        if(top < window.innerHeight*0.8){
            section.classList.add("show");
        }

    });

});