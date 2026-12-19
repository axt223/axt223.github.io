let menu_icon = document.querySelector('svg.menu')
let navigation = document.querySelector('nav')
let header =  document.querySelector('header')

function toggleNav() {
  navigation.classList.toggle('expand');
  header.classList.toggle('expand');
}

menu_icon.addEventListener('click', toggleNav);