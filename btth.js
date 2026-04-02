function upDate(img) {

    console.log("Hover vào ảnh");

    console.log("SRC:", img.src);
    console.log("ALT:", img.alt);

    let preview = document.getElementById("preview");

    // đổi background
    preview.style.backgroundImage = "url('" + img.src + "')";

    // đổi text
    preview.innerHTML = img.alt;
}

function undo() {

    console.log("Rời chuột");

    let preview = document.getElementById("preview");

    // reset background
    preview.style.backgroundImage = "url('')";

    // reset text
    preview.innerHTML = "Di chuột qua một hình ảnh bên dưới để hiển thị ở đây";
}