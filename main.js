const API_KEY = import.meta.env.VITE_NEWS_API_KEY;
const newsContainer = document.getElementById('newsContainer');
const downloadBtn = document.getElementById('downloadBtn');

let topNews = [];

// Función para obtener noticias
async function fetchNews() {
    try {
        // Categorías: technology, science
        const url = `https://newsdata.io/api/1/news?apikey=${API_KEY}&category=technology,science&language=es`;
        const response = await fetch(url);
        const data = await response.json();
        
        if (data.results) {
            topNews = data.results.slice(0, 10); // Guardamos el Top 10
            renderNews(data.results);
        }
    } catch (error) {
        newsContainer.innerHTML = `<p class="text-danger">Error al cargar noticias: ${error.message}</p>`;
    }
}

// Función para renderizar tarjetas
function renderNews(articles) {
    newsContainer.innerHTML = '';
    const defaultImg = 'https://via.placeholder.com/400x200/1a1a1a/ffea00?text=Tech+News';

    articles.forEach(art => {
        const card = `
            <div class="col-md-6 col-lg-4">
                <div class="card text-light">
                    <img src="${art.image_url || defaultImg}" class="card-img-top" alt="News Image">
                    <div class="card-body d-flex flex-column">
                        <h5 class="card-title text-warning">${art.title}</h5>
                        <p class="news-date mb-2"><i class="fa-regular fa-calendar-days me-1"></i> ${art.pubDate}</p>
                        <p class="card-text small text-secondary mb-4">${art.description ? art.description.substring(0, 120) + '...' : 'Sin descripción disponible.'}</p>
                        <div class="mt-auto">
                            <p class="small fw-bold mb-2 text-info"><i class="fa-solid fa-tower-broadcast me-1"></i> ${art.source_id.toUpperCase()}</p>
                            <a href="${art.link}" target="_blank" class="btn btn-sm btn-warning w-100">Leer más 🚀</a>
                        </div>
                    </div>
                </div>
            </div>
        `;
        newsContainer.innerHTML += card;
    });
}

// Función para generar y descargar .txt
function downloadTop10() {
    let content = `TOP 10 NOTICIAS DE TECNOLOGÍA Y CIENCIA\n`;
    content += `Reporte generado por: Ana Patricia Montero\n`;
    content += `==========================================\n\n`;

    topNews.forEach((art, index) => {
        content += `[${index + 1}] ${art.title.toUpperCase()}\n`;
        content += `------------------------------------------\n`;
        content += `CONTEXTO: ${art.description ? art.description.split('. ')[0] : 'Información en desarrollo'}. Este suceso marca un punto relevante en la actualidad del sector.\n\n`;
        content += `CARACTERÍSTICAS: La noticia destaca por su impacto en la categoría de ${art.category[0]}. Fuente original: ${art.source_id}. Fecha: ${art.pubDate}.\n\n`;
        content += `VER MÁS: ${art.link}\n\n`;
    });

    const blob = new Blob([content], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Top10_Tech_AnaMontero.txt';
    a.click();
}

downloadBtn.addEventListener('click', downloadTop10);
fetchNews();