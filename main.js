//////////////////  Slider start


   var images = [ // "https://www.instagram.com/p/DEeU-x4PFYf/?utm_source=ig_embed&ig_rid=336a382a-d9d1-40be-92fc-6e3d86751b1d",

 "https://restaurantindia.s3.ap-south-1.amazonaws.com/s3fs-public/2025-04/Starbucks%20Menu%20Delhi.jpg",


 "https://publish.purewow.net/wp-content/uploads/sites/2/2024/07/starbucks-secret-menu-drinks_uni.jpg?fit=1174%2C630",

 "https://fortune.com/img-assets/wp-content/uploads/2016/05/mini_frappuccino_2016.jpg?w=1440&q=75",
  "https://imgstaticcontent.lbb.in/lbbnew/wp-content/uploads/2017/10/26140428/Starbucks-i.jpg",
  "https://content-prod-live.cert.starbucks.com/binary/v2/asset/137-100122.jpg"
];



var currentImage = document.getElementById("sliderImage");
var currentIndex = 0;


function next() {
  console.log(currentImage);
  console.log(currentImage.src);
  currentImage.src = images[2]

  if (currentIndex === images.length - 1) {
    currentIndex = 0;
    currentImage.src = images[currentIndex]
  } else {

    currentIndex++;
    currentImage.src = images[currentIndex]

  }

}

function prev() {
  if (currentIndex === 0) {
    currentIndex = images.length - 1;
    currentImage.src = images[currentIndex]
  } else {

    currentIndex--;
    currentImage.src = images[currentIndex]

  }

}


///////////////////  Slider end


const slider = document.getElementById('slider');
    const leftBtn = document.querySelector('.arrow.left');
    const rightBtn = document.querySelector('.arrow.right');

    let scrollAmount = 0;
    const scrollStep = 270; // card width + margin

    leftBtn.addEventListener('click', () => {
      slider.scrollBy({
        left: -scrollStep,
        behavior: 'smooth'
      });
    });

    rightBtn.addEventListener('click', () => {
      slider.scrollBy({
        left: scrollStep,
        behavior: 'smooth'
      });
    });