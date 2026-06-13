import type { ImageMetadata } from 'astro';
import stereo from '../assets/stereo.png';
import churn from '../assets/churn.png';
import social from '../assets/social.jpeg';
import imageSearch from '../assets/image.jpg';
import zillow from '../assets/zil.webp';
import stock from '../assets/stock.jpeg';

export interface Project {
  title: string;
  description: string;
  image: ImageMetadata;
  link?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    title: 'StereoVision',
    description:
      'Depth map data is used in a variety of applications, including object avoidance, 3D reconstruction, localization, and more.',
    image: stereo,
    link: 'https://github.com/AshwinUnnikrishnan/StereoVision',
    featured: true,
  },
  {
    title: 'Churn Prediction',
    description:
      'Performed exploratory data analysis on hotel reservation and bank customer data to identify root causes of customer churn (explainable) and built models to predict churn.',
    image: churn,
    link: 'https://github.com/AshwinUnnikrishnan/ChurnPrediction',
    featured: true,
  },
  {
    title: 'Connactify',
    description:
      'Built a recommender system to connect users through similar interests in activities.',
    image: social,
    link: 'https://github.com/AshwinUnnikrishnan/Connectify',
  },
  {
    title: 'Light Weight Image Search',
    description:
      'Built a lightweight image search in C++ using custom filters to extract features for matching.',
    image: imageSearch,
    link: 'https://github.com/AshwinUnnikrishnan/Pattern-Recognition-and-Computer-Vision-CS533-/tree/main/Project%203%20Real-time%20Object%202-D%20Recognition',
  },
  {
    title: 'ETL Pipeline Zillow API',
    description:
      'Built a pipeline to visualize daily changes in California housing prices using AWS services.',
    image: zillow,
  },
  {
    title: 'Stock Market Portfolio Management',
    description:
      'Designed a Java MVC application for managing stock portfolios, adding/deleting stocks, and real-time trading.',
    image: stock,
  },
];
