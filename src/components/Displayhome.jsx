import React from 'react';
import Navbar from './Navbar';
import { albumsData,songsData } from '../assets/assets';
import Albumitems from './Albumitems'; // Ensure this matches your file/component name
import Songitems from './Songitems';

function Displayhome() {
  return (
    <div>
      <Navbar />
      <div className="my-5 font-bold text-2xl">Albums</div>
      <div className="flex overflow-auto">
        {albumsData.map((item, index) => (
          <Albumitems
            key={index}
            name={item.name}
            desc={item.desc}
            id={item.id}
            image={item.image}
          />
        ))}
      </div>
      <div className="my-5 font-bold text-2xl">Recently Played</div>
      <div className="flex overflow-auto">
       {songsData.map((item, index) => (
          <Songitems
            key={index}
            name={item.name}
            desc={item.desc}
            id={item.id}
            image={item.image}
          />
        ))}
      </div>
    </div>
  );
}

export default Displayhome;
