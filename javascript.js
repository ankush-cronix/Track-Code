const navs=document.querySelector('.navbar');
const menu=document.querySelector('#menus');
menu.addEventListener('click',() =>
{
   navs.classList.toggle('active');
   menu.classList.toggle('bx-x')

});