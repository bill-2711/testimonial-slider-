const img = document.querySelector(".first-testifier-img");
const leftBtn = document.getElementById("left");
const rightBtn = document.getElementById("right");
const sliderTest = document.querySelector(".slider-text");
const userRoles = document.querySelector(".user-role");
const testifierName = document.querySelector(".testifier-name");

const newArr = [
  {
    userName: "Tanya Sinclair",
    userRole: " UX Engineer",
    userTest:
      "I've been interested in coding for a while but never taken the jump, until now. I couldn't recommend this course enough. I'm now in the job of my dreams and so excited about the future",
    userImage: "./images/image-tanya.jpg",
  },
  {
    userName: "John Tarkpor ",
    userRole: "  Junior Front-end Developer",
    userTest:
      "If you want to lay the best foundation possible I’d recommend taking this course. The depth the instructors go into is incredible I now feel so confident about starting up as a professionaldeveloper.",
    userImage: "./images/image-john.jpg",
  },
];

let idx = 0;

function chageImage() {
  if (idx > newArr.length - 1) {
    idx = 0;
  } else if (idx < 0) {
    idx = newArr.length - 1;
  }

  const { userName, userRole, userTest, userImage } = newArr[idx];

  sliderTest.innerText = userTest;
  userRoles.innerText = userRole;
  testifierName.innerText = userName;
  img.src = userImage;
}

rightBtn.addEventListener("click", () => {
  idx++;
  chageImage();
});

leftBtn.addEventListener("click", () => {
  idx--;
  chageImage();
});
