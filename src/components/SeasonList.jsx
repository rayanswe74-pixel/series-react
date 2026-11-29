import SeriesCard from "./SeriesCard.jsx";

function SeriesList({ series, savedSeries, onToggleSaved }) {
  return (
    <section className="series-list">
      {series.map((item) => (
        <SeriesCard
          key={item.id}
          title={item.title}
          genre={item.genre}
          startYear={item.startYear}
          creator={item.creator.name}
          ended={item.ended}
          nextYear={item.nextSeason?.year}
          seasons={item.seasons}
          saved={savedSeries.includes(item.id)}
          onToggleSaved={() => onToggleSaved(item.id)}
        />
      ))}
    </section>
  );
}

export default SeriesList;