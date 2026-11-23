import { useState } from 'react';

export default function KolorowyPrzycisk() {
  const [clicks, setClicks] = useState(0);

  function getRandomLightColor() {
    let r = 150 + Math.round(100 * Math.random());
    let g = 150 + Math.round(100 * Math.random());
    let b = 150 + Math.round(100 * Math.random());
    return `rgb(${r}, ${g}, ${b})`;
  }

  function handleChangeColor() {
    let bodyStyle = document.body.style;
    bodyStyle.backgroundColor = getRandomLightColor();
  }

  return (
    <div style={{ width: '100%', height: '100%' }} onClick={handleChangeColor}>
      onChangeColor={
        <button>
            Change color
        </button>}
      <br />
      <br />
      <h2>Clicks on the page: {clicks}</h2>
    </div>
  );
}
