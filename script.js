{
var navbar = document.querySelector('.navbar-row');
var newButton = document.createElement('button');
newButton.innerText = 'Copy all daily data';
newButton.className = 'btn btn-primary';
newButton.style.marginLeft = '10px';

newButton.addEventListener('click', function() {
    const a = localStorage.getItem("enclose_submissions")
    const dict = JSON.parse(a);
    const keys = Object.keys(dict);
    for(let i=0;i<keys.length;i++){
        delete dict[keys[i]]['walls']
        delete dict[keys[i]]['isEasy']        
    }
    navigator.clipboard.writeText(JSON.stringify(dict))
    alert('Copied data to clipboard!');
});

if (navbar) {
    navbar.appendChild(newButton);
} else {
    console.error('Navbar element not found');
}
}