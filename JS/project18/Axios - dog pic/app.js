let url = "https://dog.ceo/api/breeds/image/random"

// Render a dog pic when the button was clicked 
let btn = document.querySelector('button');
btn.addEventListener("click", async () => {
    let res = await getImage();
    // set the src of image 
    let img = document.querySelector("#image")
    img.src = res.data.message;
})

async function getImage() {
    try {
        let obj = await axios.get(url);
        return obj;
    } catch(err) {
        return err;
    }    
}