// Grab elements
const input = document.getElementById("imageURL");
const button = document.getElementById("addImageBtn");
const gallery = document.getElementById("gallery");

// Add event listener for button click
button.addEventListener("click", function() {
  const url = input.value.trim(); // Get the input value

  if (url) {
    // Create a new img element
    const img = document.createElement("img");
    img.src = url;
    img.alt = "User added image";

    // Append image to gallery
    gallery.appendChild(img);

    // Clear input
    input.value = "";
  } else {
    alert("Please enter a valid image URL!");
  }
});
