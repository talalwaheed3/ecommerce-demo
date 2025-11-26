// import fs from 'fs';

// // import your product array
// import {product_data} from './' // <-- adjust path if needed

// // Arrays to hold separated data
// const mainData: any = [];
// const reviewsData: any = [];
// const detailsData: any = [];

// // Loop through all products
// product_data.forEach(product => {
//   const { reviews, details, ...rest } = product; // destructure

//   // Store separated parts
//   mainData.push(rest);
//   reviewsData.push({
//     id: product.id,
//     reviews
//   });
//   detailsData.push({
//     id: product.id,
//     details
//   });
// });

// // Write to 3 separate text files
// fs.writeFileSync('products.txt', JSON.stringify(mainData, null, 2));
// fs.writeFileSync('reviews.txt', JSON.stringify(reviewsData, null, 2));
// fs.writeFileSync('details.txt', JSON.stringify(detailsData, null, 2));

// console.log('✅ Files created: products.txt, reviews.txt, details.txt');
