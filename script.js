const latestMovies = [
    {
        title: "Broad Trip",
        img: "https://9jarocks.net/wp-content/uploads/2026/05/Broad-Trip_Poster.jpg",
        link: "https://loadedfiles.org/abef689790bd5702"
    },

    {
        title: "No Tears for the Dead (2014) – Korean",
        img: "https://9jarocks.net/wp-content/uploads/2026/05/No-Tears-for-the-Dead_Poster.jpg",
        link: "https://loadedfiles.org/eec19a853b27665b/No.Tears.For.The.Dead.2014.540p.x265.AAC.[9jaRocks.Com].mkv"
    },

    {
        title: "Where in the Hell (2024)",
        img: "https://9jarocks.net/wp-content/uploads/2026/05/Where-in-the-Hell_Poster.jpg",
        link: "https://loadedfiles.org/ed2a639c4807095b/Where.In.The.Hell.2024.540p.X265.AAC.[9jaRocks.Com].mkv"
    },

    {
        title: "No Place to Be Single (2026) – Italian",
        img: "https://9jarocks.net/wp-content/uploads/2026/05/No-Place-to-Be-Single_Poster.jpg",
        link: "https://loadedfiles.org/38c0d335631caafb/Non.E.Un.Paese.Per.Single.2026.540p.X265.AAC.[9jaRocks.Com].mkv"
    },

    {
        title: "Cuba Coocuyo Remix (2026) – Spanish",
        img: "https://9jarocks.net/wp-content/uploads/2026/05/CUBA-COOCUYO-REMIX_Poster.jpg",
        link: "https://loadedfiles.org/04a324861921846c/Cuba.Coocuyo.Remix.2025.540p.X265.AAC.[9jaRocks.Com].mkv"
    },

    {
        title: "The Legend of Hei 2 (2025) – Chinese",
        img: "https://9jarocks.net/wp-content/uploads/2026/05/The-Legend-of-Hei-2_Poster.jpg",
        link: "https://loadedfiles.org/50ed5a833cddc663/Luo.Xiaohei.Zhan.Ji.2.2025.540p.X265.AAC.[9jaRocks.Com].mkv"
    },

    {
        title: "Bad Girl Sunday School (2025)",
        img: "https://9jarocks.net/wp-content/uploads/2026/05/Bad-Girl-Sunday-School_Poster.jpg",
        link: "https://loadedfiles.org/95deeffbbdc2478c/Bad.Girl.Sunday.School.2025.540p.X265.AAC.[9jaRocks.Com].mkv"
    },

    {
        title: "Beast (2026)",
        img: "https://9jarocks.net/wp-content/uploads/2026/05/Beast_Poster.jpg",
        link: "https://loadedfiles.org/81bf261f94dc04be"
    },
    {
    title: "The Super Mario Galaxy Movie (2026)",
    img: "https://9jarocks.net/wp-content/uploads/2026/05/The-Super-Mario-Galaxy-Movie_Poster.jpg",
    link: "https://loadedfiles.org/ef2317c80271c7a9/The.Super.Mario.Galaxy.Movie.2026.540p.X265.AAC.[9jaRocks.Com].mkv"
},
    {
        title: "Blade Warrior of Blade Action (2026)",
        img: "https://9jarocks.net/wp-content/uploads/2026/05/Blade-Warrior-of-Blade-Action_Poster.jpg",
        link: "https://loadedfiles.org/3b49b3038610051a/Blade.Warrior.Of.Blade.Action.2026.540p.x265.AAC.[9jaRocks.Com].mkv"
    }
];

function loadMovies() {
    const container = document.getElementById("latestGrid");

    container.innerHTML = "";

    latestMovies.forEach(movie => {
        container.innerHTML += `
            <div class="movie-card">
                <img src="${movie.img}" alt="${movie.title}">
                <h3>${movie.title}</h3>
                <a href="${movie.link}" target="_blank">
                    <button>Download</button>
                </a>
            </div>
        `;
    });
}

window.onload = loadMovies;