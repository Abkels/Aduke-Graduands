/* ==========================
   LOADER
========================== */

window.addEventListener("load", () => {
    const loader = document.getElementById("loader");

    setTimeout(() => {
        loader.style.transition="opacity .5s ease";
        loader.style.opacity="0";

        setTimeout(() => {
            loader.style.display = "none";
        }, 500);

    }, 1000);

});


/* ==========================
   STICKY NAVBAR
========================== */

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        navbar.style.background = "#4b2e83";
        navbar.style.padding = "15px 8%";
        navbar.style.boxShadow = "0 5px 20px rgba(0,0,0,.2)";

    } else {

        navbar.style.background = "rgba(0,0,0,.25)";
        navbar.style.padding = "20px 8%";
        navbar.style.boxShadow = "none";

    }

});


/* ==========================
   COUNTER ANIMATION
========================== */

const counters = document.querySelectorAll(".counter");

let counted = false;

function startCounter(){

if(counted) return;

const stats=document.querySelector(".stats");

const top=stats.getBoundingClientRect().top;

if(top<window.innerHeight-100){

counted=true;

counters.forEach(counter=>{

const target=+counter.dataset.target;

let current=0;

const increment=target/80;

const timer=setInterval(()=>{

current+=increment;

if(current>=target){

counter.innerText=target;

clearInterval(timer);

}else{

counter.innerText=Math.ceil(current);

}

},20);

});

}

}

window.addEventListener("scroll",startCounter);
startCounter();

/* ==========================
   SCROLL REVEAL
========================== */

const revealElements = document.querySelectorAll(
".about,.graduates,.principal,#gallery,#contact,.stat,.card"
);

function reveal() {

    revealElements.forEach(element => {

        const windowHeight = window.innerHeight;

        const revealTop = element.getBoundingClientRect().top;

        const revealPoint = 120;

        if (revealTop < windowHeight - revealPoint) {

            element.style.opacity = "1";
            element.style.transform = "translateY(0px)";

        }

    });

}

revealElements.forEach(item => {

    item.style.opacity = "0";
    item.style.transform = "translateY(60px)";
    item.style.transition = "all .8s ease";

});

window.addEventListener("scroll", reveal);


/* ==========================
   MOBILE MENU
========================== */

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("show");

});


/* ==========================
   GALLERY LIGHTBOX
========================== */

const gallery = document.querySelector(".gallery");
const imageInput = document.getElementById("imageInput");
const addImageBtn = document.getElementById("addImageBtn");
const videoInput = document.getElementById("videoInput");
const addVideoBtn = document.getElementById("addVideoBtn");
const videoList = document.querySelector(".video-list");
const GALLERY_STORAGE_KEY = "galleryImages";
const VIDEO_STORAGE_KEY = "galleryVideos";

const defaultGalleryImages = [
    { id: "default-1", src: "images/graduands.jpg", alt: "Graduation celebration photo 1" },
    { id: "default-2", src: "images/graduands.jpg", alt: "Graduation celebration photo 2" },
    { id: "default-3", src: "images/graduands.jpg", alt: "Graduation celebration photo 3" },
    { id: "default-4", src: "images/graduands.jpg", alt: "Graduation celebration photo 4" }
];

let galleryItems = [];
let videoItems = [];

function openLightbox(src) {
    const lightbox = document.createElement("div");

    lightbox.style.position = "fixed";
    lightbox.style.top = "0";
    lightbox.style.left = "0";
    lightbox.style.width = "100%";
    lightbox.style.height = "100%";
    lightbox.style.background = "rgba(0,0,0,.9)";
    lightbox.style.display = "flex";
    lightbox.style.justifyContent = "center";
    lightbox.style.alignItems = "center";
    lightbox.style.cursor = "pointer";
    lightbox.style.zIndex = "9999";

    const img = document.createElement("img");
    img.src = src;
    img.style.maxWidth = "90%";
    img.style.maxHeight = "90%";
    img.style.borderRadius = "15px";

    lightbox.appendChild(img);
    document.body.appendChild(lightbox);

    lightbox.addEventListener("click", () => {
        lightbox.remove();
    });
}

function renderGallery() {
    gallery.innerHTML = "";
    galleryItems.forEach(item => {
        const wrapper = document.createElement("div");
        wrapper.className = "gallery-item";

        const img = document.createElement("img");
        img.src = item.src;
        img.alt = item.alt;
        img.dataset.id = item.id;

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "delete-btn";
        deleteBtn.textContent = "Delete";
        deleteBtn.dataset.id = item.id;

        wrapper.appendChild(img);
        wrapper.appendChild(deleteBtn);
        gallery.appendChild(wrapper);
    });
}

function renderVideos() {
    videoList.innerHTML = "";
    videoItems.forEach(item => {
        const wrapper = document.createElement("div");
        wrapper.className = "video-item";

        const video = document.createElement("video");
        video.src = item.src;
        video.controls = true;

        const title = document.createElement("h4");
        title.textContent = item.name;

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "delete-btn";
        deleteBtn.textContent = "Delete";
        deleteBtn.dataset.id = item.id;

        wrapper.appendChild(video);
        wrapper.appendChild(title);
        wrapper.appendChild(deleteBtn);
        videoList.appendChild(wrapper);
    });
}

function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

function saveGallery() {
    localStorage.setItem(GALLERY_STORAGE_KEY, JSON.stringify(galleryItems));
}

function saveVideos() {
    localStorage.setItem(VIDEO_STORAGE_KEY, JSON.stringify(videoItems));
}

function loadGallery() {
    const stored = localStorage.getItem(GALLERY_STORAGE_KEY);
    if (stored) {
        try {
            const images = JSON.parse(stored);
            if (Array.isArray(images)) {
                galleryItems = images;
                renderGallery();
                return;
            }
        } catch (error) {
            console.error("Could not load stored gallery images:", error);
        }
    }

    galleryItems = [...defaultGalleryImages];
    renderGallery();
}

function loadVideos() {
    const stored = localStorage.getItem(VIDEO_STORAGE_KEY);
    if (stored) {
        try {
            const videos = JSON.parse(stored);
            if (Array.isArray(videos)) {
                videoItems = videos;
                renderVideos();
                return;
            }
        } catch (error) {
            console.error("Could not load stored videos:", error);
        }
    }

    videoItems = [];
    renderVideos();
}

function addGalleryImage(src, alt) {
    galleryItems.push({ id: generateId(), src, alt });
    saveGallery();
    renderGallery();
}

function removeGalleryImage(id) {
    galleryItems = galleryItems.filter(item => item.id !== id);
    saveGallery();
    renderGallery();
}

function addVideoItem(src, name) {
    videoItems.push({ id: generateId(), src, name });
    saveVideos();
    renderVideos();
}

function removeVideoItem(id) {
    videoItems = videoItems.filter(item => item.id !== id);
    saveVideos();
    renderVideos();
}

function handleImageFiles(files) {
    Array.from(files).forEach(file => {
        if (!file.type.startsWith("image/")) return;

        const reader = new FileReader();
        reader.onload = () => {
            addGalleryImage(reader.result, file.name);
        };
        reader.readAsDataURL(file);
    });
}

function handleVideoFiles(files) {
    Array.from(files).forEach(file => {
        if (!file.type.startsWith("video/")) return;

        const reader = new FileReader();
        reader.onload = () => {
            addVideoItem(reader.result, file.name);
        };
        reader.readAsDataURL(file);
    });
}

loadGallery();
loadVideos();

gallery.addEventListener("click", event => {
    const imgTarget = event.target.closest("img");
    if (imgTarget && gallery.contains(imgTarget)) {
        openLightbox(imgTarget.src);
        return;
    }

    const deleteButton = event.target.closest(".delete-btn");
    if (deleteButton && gallery.contains(deleteButton)) {
        removeGalleryImage(deleteButton.dataset.id);
    }
});

videoList.addEventListener("click", event => {
    const deleteButton = event.target.closest(".delete-btn");
    if (deleteButton && videoList.contains(deleteButton)) {
        removeVideoItem(deleteButton.dataset.id);
    }
});

addImageBtn.addEventListener("click", () => {
    if (imageInput.files.length === 0) {
        imageInput.click();
        return;
    }
    handleImageFiles(imageInput.files);
    imageInput.value = "";
});

imageInput.addEventListener("change", () => {
    if (imageInput.files.length > 0) {
        handleImageFiles(imageInput.files);
        imageInput.value = "";
    }
});

addVideoBtn.addEventListener("click", () => {
    if (videoInput.files.length === 0) {
        videoInput.click();
        return;
    }
    handleVideoFiles(videoInput.files);
    videoInput.value = "";
});

videoInput.addEventListener("change", () => {
    if (videoInput.files.length > 0) {
        handleVideoFiles(videoInput.files);
        videoInput.value = "";
    }
});


/* ==========================
   BACK TO TOP BUTTON
========================== */

const topButton = document.createElement("button");

topButton.innerHTML = "⬆";

topButton.style.position = "fixed";
topButton.style.bottom = "30px";
topButton.style.right = "30px";
topButton.style.width = "50px";
topButton.style.height = "50px";
topButton.style.border = "none";
topButton.style.borderRadius = "50%";
topButton.style.background = "#d4af37";
topButton.style.color = "white";
topButton.style.fontSize = "20px";
topButton.style.cursor = "pointer";
topButton.style.display = "none";
topButton.style.zIndex = "999";

document.body.appendChild(topButton);

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topButton.style.display = "block";

    } else {

        topButton.style.display = "none";

    }

});

topButton.addEventListener("click", () => {

    window.scrollTo({

        top:0,
        behavior:"smooth"

    });

});


/* ==========================
   CONFETTI EFFECT
========================== */

function createConfetti(){

    const confetti = document.createElement("div");

    confetti.innerHTML="🎉";

    confetti.style.position="fixed";
    confetti.style.left=Math.random()*100+"vw";
    confetti.style.top="-30px";
    confetti.style.fontSize=Math.random()*20+15+"px";
    confetti.style.zIndex="9999";
    confetti.style.transition="4s linear";

    document.body.appendChild(confetti);

    setTimeout(()=>{

        confetti.style.transform="translateY(110vh) rotate(720deg)";
        confetti.style.opacity="0";

    },100);

    setTimeout(()=>{

        confetti.remove();

    },4500);

}

setInterval(createConfetti,400);


/* ==========================
   HERO TEXT ANIMATION
========================== */

const hero = document.querySelector(".hero-content");

hero.animate([

{
opacity:0,
transform:"translateY(50px)"
},

{
opacity:1,
transform:"translateY(0)"
}

],

{

duration:1500

});

const form=document.querySelector("form");

form.addEventListener("submit",(e)=>{

e.preventDefault();

alert("Thank you! Your message has been received.");

form.reset();

});