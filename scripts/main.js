// Get reference to the <h1> element 
const myHeading = document.querySelector('h1');

// Change its text
myHeading.textContent = 'HOUSE MUSIC';

const myButton = document.querySelector('button')

myButton.addEventListener('click', function(){
    alert('Button was clicked!');
});

const myImage = document.querySelector('img');
myImage.addEventListener('click', () => {
    const mySrc = myImage.getAttribute('src');

    if (mySrc === 'images/image1.jpg') {
        myImage.setAttribute('src', 'images/image2.jpg');
    } else 
     if (mySrc === 'images/image2.jpg') {
        myImage.setAttribute('src', 'images/image3.jpg');
    } else
      {
     myImage.setAttribute('src', 'images/image1.jpg'); 
    }
});
//