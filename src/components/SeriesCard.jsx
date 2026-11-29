function seriesCard({title,genre,startYear,creator,ended,nextyear,seasons}){


    return(
<article class="series-card">
  <div class="series-card__top">
    <h2 class="series-card__title">{title}</h2>
    <span class="badge badge--ended">{ended}</span>
  </div>
  <p class="series-card__meta">{genre},{startYear},{creator} </p>
  <p class="series-card__meta">{seasons.length}</p>
</article>





    );
}
export default seriesCard;