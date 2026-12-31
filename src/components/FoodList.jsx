import FoodCard from './FoodCard.jsx';

// featureFirst: item pertama tampil tanpa thumbnail, seperti di wireframe.
export default function FoodList({ places, featureFirst = false, onSelect }) {
  return (
    <div>
      {places.map((place, index) => (
        <FoodCard key={place.id} place={place} onSelect={onSelect}
          showThumbnail={!(featureFirst && index === 0)} />
      ))}
    </div>
  );
}
