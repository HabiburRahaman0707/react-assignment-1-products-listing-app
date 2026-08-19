import React from 'react';

const Product = ({ product }) => {
  const { title, price, description, category, image, rating } = product;

  return (
    <article className="product">
      <img src={image} alt={title} className="product__img" />
      <div className="product__details">
        <span className="product__category">{category}</span>
        <h4 className="product__title">{title}</h4>
        <p className="product__price">Price: ${price}</p>
        <p className="product__rating">Rating: {rating.rate}/5 ({rating.count})</p>
        <p className="product__desc">Description: {description}</p>
        <button className="product__btn btn">Add to cart</button>
      </div>
    </article>
  );
};

export default Product;
