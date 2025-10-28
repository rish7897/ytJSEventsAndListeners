// add event listener
// optimal
let id = document.getElementById('firstPara');
function changeText(event){
    console.log(event)
    id.textContent = 'this is after event listener';
}
id.addEventListener('click', changeText);

// non optimal
// id.addEventListener('click', function (){
//     id.textContent = 'this is after event listener';
// });

// remove event listener
// optimal
// id.removeEventListener('click', changeText);

// non optimal
// will not work
// because for remove event listener to work both objects / references should be same which is only possible in function call
// id.removeEventListener('click', function changeText(){
//     id.textContent = 'this is after event listener';
// });

// default and how to prevent
let googleid = document.getElementById('google');
function changeText2(event){
    event.preventDefault();
    googleid.textContent = "this is microsoft";
}

googleid.addEventListener('click', changeText2);

function alertFuction(event){
    // alert("this is alert of id " + event.target.id + " whose text content is " + event.target.textContent);
    if(event.target.nodeName === 'p'){
        alert("this is alert of id " + event.target.id + " whose text content is " + event.target.textContent);
    }
}

// let paras = document.getElementsByClassName('para');
let paras = document.querySelectorAll('.para');
console.log(typeof paras);

// add event listener in every para
// for(let i = 0; i < paras.length; i++){
//     let para = paras[i];
//     para.addEventListener('click', alertFuction);
// }

// add event listener in wrapper
let wrapper = document.querySelector('#wrapper');
wrapper.addEventListener('click', alertFuction);