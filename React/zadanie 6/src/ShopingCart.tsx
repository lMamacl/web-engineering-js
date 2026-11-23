import { useState } from 'react';

interface Product {
  id: number;
  name: string;
  count: number;
}

const initialProducts: Product[] = [
{ 
    id: 0,
    name: 'Baklava',
    count: 1
},
{
    id: 1,
    name: 'Cheese',
    count: 5
},
{
    id: 2,
    name: 'Spaghetti',
    count: 2
},
];

export default function ShoppingCart() {
  const [
    products,
    setProducts] = useState<Product[]>(initialProducts);

  function handleIncreaseClick(productId: number) {
    setProducts(prevProducts =>
      prevProducts.map(product =>
        product.id === productId
          ? { ...product, count: product.count + 1 }
          : product
      )
    );
  }

  return (
    <ul>
      {products.map(product => (
        <li key={product.id}>
          {product.name}{' '}
          (<b>{product.count}</b>)
          <button
            type="button"
            onClick={() => handleIncreaseClick(product.id)}
          >
            +
          </button>
        </li>
      ))}
    </ul>
  );
}
