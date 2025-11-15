import React from 'react';
import Header from './Header';
import CardPizza from './CardPizza';

// 1. Importa las pizzas desde el archivo pizzas.js
import { pizzas } from '../pizzas.js'; // Asegúrate que la ruta '../pizzas.js' sea correcta

const Home = () => {
  return (
    <div>
      <Header />

      <div className="container my-4">
        {/* 2. Recorremos el array importado usando .map() */}
        <div className="row row-cols-1 row-cols-md-3 g-4">
          {pizzas.map((pizza) => (
            <div className="col" key={pizza.id}>
              {/* 3. Pasamos las props (propiedades) a CardPizza */}
              <CardPizza
                id={pizza.id}
                name={pizza.name}
                price={pizza.price}
                ingredients={pizza.ingredients}
                img={pizza.img}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;