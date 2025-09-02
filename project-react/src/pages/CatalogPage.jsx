import React from "react";
import { Features } from "../components/Features/Features";
import PageTitle from "../components/PageTitle/PageTitle";
import CatalogFilters from "../components/CatalogFilters/CatalogFilters";
import { Featured } from "../components/Featured/Featured";
import Pagination from "../components/Pagination/Pagination";
import "./CatalogPage.css";

const catalogItems = [
  {
    id: 1,
    imageSrc: 'assets/images/card_1.png',
    imageAlt: 'Product 1',
    name: 'ELLERY X M\'O CAPSULE',
    description: 'Known for her sculptural takes on traditional tailoring, Australian arbiter of cool Kym Ellery teams up with Moda Operandi.',
    price: '$52.00'
  },
  {
    id: 2,
    imageSrc: 'assets/images/card_catalog_6.png',
    imageAlt: 'Product 2',
    name: 'ELLERY X M\'O CAPSULE',
    description: 'Known for her sculptural takes on traditional tailoring, Australian arbiter of cool Kym Ellery teams up with Moda Operandi.',
    price: '$52.00'
  },
  {
    id: 3,
    imageSrc: 'assets/images/card_3.png',
    imageAlt: 'Product 3',
    name: 'ELLERY X M\'O CAPSULE',
    description: 'Known for her sculptural takes on traditional tailoring, Australian arbiter of cool Kym Ellery teams up with Moda Operandi.',
    price: '$52.00'
  },
  {
    id: 4,
    imageSrc: 'assets/images/card_catalog_7.png',
    imageAlt: 'Product 4',
    name: 'ELLERY X M\'O CAPSULE',
    description: 'Known for her sculptural takes on traditional tailoring, Australian arbiter of cool Kym Ellery teams up with Moda Operandi.',
    price: '$52.00'
  },
  {
    id: 5,
    imageSrc: 'assets/images/card_catalog_1.png',
    imageAlt: 'Product 5',
    name: 'ELLERY X M\'O CAPSULE',
    description: 'Known for her sculptural takes on traditional tailoring, Australian arbiter of cool Kym Ellery teams up with Moda Operandi.',
    price: '$52.00'
  },
  {
    id: 6,
    imageSrc: 'assets/images/card_catalog_2.png',
    imageAlt: 'Product 6',
    name: 'ELLERY X M\'O CAPSULE',
    description: 'Known for her sculptural takes on traditional tailoring, Australian arbiter of cool Kym Ellery teams up with Moda Operandi.',
    price: '$52.00'
  },
   {
    id: 7,
    imageSrc: 'assets/images/card_catalog_3.png',
    imageAlt: 'Product 6',
    name: 'ELLERY X M\'O CAPSULE',
    description: 'Known for her sculptural takes on traditional tailoring, Australian arbiter of cool Kym Ellery teams up with Moda Operandi.',
    price: '$52.00'
  },
      {
      id: 8,
      imageSrc: 'assets/images/card_catalog_4.png',
      imageAlt: 'Product 6',
      name: 'ELLERY X M\'O CAPSULE',
      description: 'Known for her sculptural takes on traditional tailoring, Australian arbiter of cool Kym Ellery teams up with Moda Operandi.',
      price: '$52.00'
    },
    {
      id: 9,
      imageSrc: 'assets/images/card_catalog_5.png',
      imageAlt: 'Product 6',
      name: 'ELLERY X M\'O CAPSULE',
      description: 'Known for her sculptural takes on traditional tailoring, Australian arbiter of cool Kym Ellery teams up with Moda Operandi.',
      price: '$52.00'
    },
];

export function CatalogPage() {
  return (
    <>
      <PageTitle />
      <section className="catalog-section">
        <div className="container catalog-section__container">
          <CatalogFilters />
          <div className="catalog-products">
            <Featured
              items={catalogItems}
              showTitle={false}
              showSubtitle={false}
              showButton={false}
              showContainer={false}
            />
          </div>
          <Pagination />
        </div>
      </section>
      <Features />
    </>
  );
}
