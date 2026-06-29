// Image Gallery
function showImage(image){
    document.getElementById("largeImage").src = image.src;
}

// Slideshow
const images=[
"https://picsum.photos/id/1015/600/350",
"https://picsum.photos/id/1016/600/350",
"https://picsum.photos/id/1018/600/350",
"https://picsum.photos/id/1020/600/350"
];

let index=0;

setInterval(function(){

index++;

if(index>=images.length){
index=0;
}

document.getElementById("slide").src=images[index];

},2000);