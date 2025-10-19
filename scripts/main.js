import { arr_benefits } from './benefits.js';


console.log(arr_benefits);

  const tmp__plant = document.getElementById('benefits_template');
  const container_plant = document.getElementById('benefit__container');


function AddPlant(data)
{
  const plant_first = tmp__plant.content.cloneNode('true');  
  plant_first.querySelector('.benefits__info-title').innerHTML  = data.title;
  plant_first.querySelector('.benefits__info-text').innerHTML  = data.text;
  plant_first.querySelector('.benefits__picture').src  = data.src;
  container_plant.appendChild(plant_first);
}

AddPlant(arr_benefits[0]);
AddPlant(arr_benefits[1]);
AddPlant(arr_benefits[2]);
AddPlant(arr_benefits[3]);
AddPlant(arr_benefits[4]);
AddPlant(arr_benefits[5]);


//работает код сверху
const formSend = document.querySelector('.hero__form');
const inputName = document.getElementsByName('hero__name')[0];
const inputEmail = document.getElementById('hero__email');

function clearForm()
{
  document.getElementById('hero__button').classList.remove('hero__button_checked');
  inputName.value = '';
  inputEmail.value = '';
}

formSend.addEventListener('submit', function(e){
  e.preventDefault();
  const name = inputName.value;
  const mail = inputEmail.value;
  console.log(`Hello, ${name}! Your email is ${mail}`);

  document.getElementById('hero__button').classList.remove('hero__button_checked');
  

  setTimeout(clearForm, 2000);

  console.log('End of function');
});

console.log(inputEmail);


