import SeasonList from "./SeasonList.jsx";
import { useState } from "react";

function SeriesCard({ title, genre, startYear, creator, ended, nextYear, seasons }){
// Button Functions
 const [isSaved, setIsSaved] = useState(false);

const [isShow, setShow] = useState(false);

  function handleSave() {
    setIsSaved(!isSaved);
  }
function handleShow(){
  setShow(!isShow)
}


  
// Main HTML
return (
<article className={isSaved ? "series-card series-card--saved" : "series-card"}>
  <div className="series-card__top">
    <h2 className="series-card__title">{title}</h2>
    {ended ? (<span className="badge badge--ended">הסתיימה</span>) : (<span className="badge badge--running" >משודרת</span>)}
  </div>
  <p className="series-card__meta">{genre} · {startYear} · {creator}</p>
  {seasons.length > 0 ? (<p className="series-card__meta"> עונות: {seasons.length}</p>) : (<p className="series-card__meta" > אין עוד עונות</p>)}
   {nextYear && (<p className="series-card__next">עונה חדשה ב־ {nextYear}</p>) }

<div className="series-card__actions">
  <button className="btn"onClick={handleSave}>{isSaved ? "★ שמורה" : "☆ לשמור" }</button>
  <button className="btn"onClick={handleShow}>{isShow ? "הסתר פרקים" : "הצג פרקים"}</button>
</div>
{isShow && (<SeasonList seasons={seasons} />)}



</article>
)
}

export default SeriesCard