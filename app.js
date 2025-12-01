var buttonnext = document.querySelector("#but1")
var buttonprevios = document.querySelector("#but2")
var fullname = document.querySelector("#name")
var passion = document.querySelector("#passion")
var review = document.querySelector("#review")
var imagee = document.querySelector("#imagee")

var clientreviews = [
    {
      img : "https://avatars.githubusercontent.com/u/215820609?v=4",
      name : "Muhammad Uzair",
      skill : "Student",
      description : `Lorem ipsum dolor sit amet consectetur adipisicing elit. Expedita soluta dolores natus, culpa modi ab, ipsum architecto dicta eligendi, numquam ratione. Facilis dolores iure, sunt non tempora quibusdam eos temporibus!`

    },
        {
      img : "https://img.freepik.com/premium-vector/cute-boy-smiling-cartoon-kawaii-boy-illustration-boy-avatar-happy-kid_1001605-3445.jpg",
      name : "muhammad safeer",
      skill : "Mern Stack Developer",
      description : `Lorem ipsum dolor sit amet consectetur adipisicing elit. Expedita soluta dolores natus, culpa modi ab, ipsum architecto dicta eligendi, numquam ratione. Facilis dolores iure, sunt non tempora quibusdam eos temporibus!`

    },
        {
      img : "https://img.freepik.com/premium-vector/boy-with-hoodie-that-says-hes-boy_1230457-43316.jpg?semt=ais_hybrid&w=740&q=80",
      name : "drew",
      skill : "Digital Marketer",
      description : `Lorem ipsum dolor sit amet consectetur adipisicing elit. Expedita soluta dolores natus, culpa modi ab, ipsum architecto dicta eligendi, numquam ratione. Facilis dolores iure, sunt non tempora quibusdam eos temporibus!`

    },
        {
      img : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_EeAx74t9jSMQEpfLcpKTMDa81Q-YTEh8Fw&s",
      name : "beast",
      skill : "Content Creator",
      description : `Lorem ipsum dolor sit amet consectetur adipisicing elit. Expedita soluta dolores natus, culpa modi ab, ipsum architecto dicta eligendi, numquam ratione. Facilis dolores iure, sunt non tempora quibusdam eos temporibus!`

    }
]



var index = 0;


function counter(){
   imagee.src = clientreviews[index].img
    fullname.innerHTML = clientreviews[index].name
    passion.innerHTML = clientreviews[index].skill
    review.innerHTML = clientreviews[index].description
} 


function next() {
    if (index == clientreviews.length -1) {
        index = 0;
    }else{
        index++
    }

    counter()
}
function prev() {
    if (index == 0) {
        index = clientreviews.length -1;
    }else{
        index--
    }
    counter()
}





