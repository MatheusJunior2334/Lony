'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import pinkBianka from '../../../public/assets/images/shop/categories/Vestidos - Image.png'

import styles from '../../styles/shop/mainCategoriesShop.module.scss';
import { ArrowCarouselIcon } from '../../../public/assets/icons/arrowCarouselIcon';

interface MainCategoriesShopProps {
  icon: string;
  text: string;
  colour: string;
  pageLink?: string;
}

const categoriesItems: MainCategoriesShopProps[] = [
  { icon: '/assets/images/shop/categories/dressImage.png', text: 'Vestidos', colour: '242, 87, 116' },
  { icon: '/assets/images/shop/categories/hatImage.png', text: 'Chapéus', colour: '23, 113, 191' },
  { icon: '/assets/images/shop/categories/trouserImage.png', text: 'Calças', colour: '153, 119, 48' },
  { icon: '/assets/images/shop/categories/skirtImage.png', text: 'Saias', colour: '140, 3, 3' },
  { icon: '/assets/images/shop/categories/blouseImage.png', text: 'Blusas', colour: '5, 89, 2' },
  { icon: '/assets/images/shop/categories/shirtImage.png', text: 'Camisas', colour: '105, 174, 203' },
];

export const MainCategoriesShop: React.FC = () => {
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);

  return (
    <>
      <h2 className={styles.h2Title}>"DESCUBRA O SEU EU INTERIOR"</h2>

      <div className={styles.carouselContainer}>
        <button ref={prevRef} className={styles.leftBtn}>
          <ArrowCarouselIcon />
        </button>

        <button ref={nextRef} className={styles.rightBtn}>
          <ArrowCarouselIcon />
        </button>

        <div
          className={styles.carouselSwiper}
        >
          {categoriesItems.map((category, index) => (
            <div key={index} className={styles.carouselSlide}>
              <div
                className={styles.categoryBtn}
                style={{ background: `linear-gradient(270deg, rgba(${category.colour}, 1) 0%, rgba(${category.colour}, 0.5) 100%)` }}
              >
                <Image
                  src={category.icon}
                  alt={`${category.text} Icon`}
                  width={240}
                  height={240}
                  priority
                />
                <span>{category.text}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.carouselContainer2}>
        <div className={styles.leftSide}>
          <Image
            src={pinkBianka}
            alt=''
          />
          <div className={styles.categoryText}>
            <h3>Vestidos</h3>
          </div>
        </div>

        <div className={styles.rightSide}>
        </div>
      </div>
    </>
  );
};
