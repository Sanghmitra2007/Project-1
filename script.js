let movies = [
    {id:1, title:"Naruto", genre:"Anime", rating:9.2, desc:"A ninja story", img:"images/placeholder.jpg"},
    {id:2, title:"Avengers", genre:"Action", rating:8.5, desc:"Superhero action", img:"images/placeholder.jpg"},
    {id:3, title:"Friends", genre:"Comedy", rating:8.9, desc:"Sitcom series", img:"images/placeholder.jpg"},
    {id:4, title:"Titanic", genre:"Drama", rating:9.0, desc:"Romantic drama", img:"images/placeholder.jpg"},
    {id:5, title:"One Piece", genre:"Anime", rating:9.5, desc:"Pirate adventure", img:"images/placeholder.jpg"},
    {id:6, title:"Inception", genre:"Action", rating:9.1, desc:"Mind-bending thriller", img:"images/placeholder.jpg"}
];

let currentPage = 1;
let itemsPerPage = 4;
let watchlist = [];

function displayMovies(){
    let container = document.getElementById('movies');
    container.innerHTML = '';

    let filtered = document.getElementById('genreFilter').value == 'all' ? movies : movies.filter(m=>m.genre==document.getElementById('genreFilter').value);
    let sortVal = document.getElementById('sortRating').value;
    if(sortVal=='asc') filtered.sort((a,b)=>a.rating-b.rating);
    if(sortVal=='desc') filtered.sort((a,b)=>b.rating-a.rating);

    let paginated = filtered.slice((currentPage-1)*itemsPerPage, currentPage*itemsPerPage);

    paginated.forEach(movie => {
        let div = document.createElement('div');
        div.className = 'movie-card';
        div.innerHTML = `<img src='${movie.img}'><h3>${movie.title}</h3><p>Rating: ${movie.rating}</p>`;
        div.onclick = ()=>openModal(movie);
        container.appendChild(div);
    });

    document.getElementById('pageNumber').innerText = currentPage;
}

document.getElementById('genreFilter').onchange = ()=>{currentPage=1; displayMovies();};
document.getElementById('sortRating').onchange = ()=>{currentPage=1; displayMovies();};
document.getElementById('prevPage').onclick = ()=>{if(currentPage>1){currentPage--;displayMovies();}};
document.getElementById('nextPage').onclick = ()=>{if(currentPage*itemsPerPage<movies.length){currentPage++;displayMovies();}};

const modal=document.getElementById('movieModal');
const modalImg=document.getElementById('modalImg');
const modalTitle=document.getElementById('modalTitle');
const modalGenre=document.getElementById('modalGenre');
const modalRating=document.getElementById('modalRating');
const modalDesc=document.getElementById('modalDesc');
const watchlistBtn=document.getElementById('watchlistBtn');
const closeBtn=document.querySelector('.close');

function openModal(movie){
    modal.style.display='block';
    modalImg.src=movie.img;
    modalTitle.innerText=movie.title;
    modalGenre.innerText="Genre: "+movie.genre;
    modalRating.innerText="Rating: "+movie.rating;
    modalDesc.innerText=movie.desc;
    watchlistBtn.innerText = watchlist.includes(movie.id) ? "Remove from Watchlist" : "Add to Watchlist";
    watchlistBtn.onclick = ()=>{
        if(watchlist.includes(movie.id)) watchlist = watchlist.filter(id=>id!==movie.id);
        else watchlist.push(movie.id);
        watchlistBtn.innerText = watchlist.includes(movie.id) ? "Remove from Watchlist" : "Add to Watchlist";
    };
}
closeBtn.onclick=()=>modal.style.display='none';
window.onclick=(e)=>{if(e.target==modal) modal.style.display='none';};

displayMovies();