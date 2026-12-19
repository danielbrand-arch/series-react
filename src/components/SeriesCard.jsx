


function SeriesCard({ title, genre, startYear, creator, ended, nextYear, seasons }){
return (
<article class="series-card">
  <div class="series-card__top">
    <h2 class="series-card__title">{title}</h2>
    {ended ? (<span class="badge badge--ended">הסתיימה</span>) : (<span className="badge badge--active" style={{color: "green"}}>משודרת</span>)}
  </div>
  <p class="series-card__meta">{genre} · {startYear} · {creator}</p>
  {seasons ? (<p class="series-card__meta"> עונות: {seasons}</p>) : (<p class="series-card__meta" > אין עוד עונות</p>)}
   {nextYear && (<p className="series-card__next">עונה חדשה ב־ {nextYear}</p>) }
</article>
)
}

export default SeriesCard