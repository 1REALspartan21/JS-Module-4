// // GET https://api.rawg.io/api/platforms?key=b6c5f1ca3a384690bf14de68c3abd23c
// // GET https://api.rawg.io/api/games?key=b6c5f1ca3a384690bf14de68c3abd23c&dates=2019-09-01,2019-09-30&platforms=18,1,7

// // API key  b6c5f1ca3a384690bf14de68c3abd23c

// async function main () {
//     console.log(await (await fetch("https://api.rawg.io/api/platforms?key=b6c5f1ca3a384690bf14de68c3abd23c").json));

// }

// 1st - First Obtain API and "key" from desires site.

// 2nd - SECOND - Fetching the API using the async funtion and await properties (should return a PROMISE in the console log of the live server) to get an array full of "objects"

// async function main () {
//     const users = await fetch (`https://api.rawg.io/api/platforms?key=b6c5f1ca3a384690bf14de68c3abd23c`)
//     const usersData = await users.json();
//     //  <<<<----this starts the convert from backend to frontend
//     console.log(usersData)
// }
// main ();

// 3rd Need to obtain an array full of "ELEMENTS" not objects, go to html and retireive (copy) the info needed/wanted (User's Name, Email, email@email.com, Phone, Website, etc....) More than Likely getting the entire "CARD" using template strings (``) <<<<----watch placement of the TEMPLATE STRINGS
//  need to convert objects into "HTML" by using the .map method which will only work on ARRAYS. (Caution to when an OBJECT is filled with ARRAYS VS ARRAYS filled with OBJECTS)

// async function main() {
//   const users = await fetch(`https://api.rawg.io/api/platforms?key=b6c5f1ca3a384690bf14de68c3abd23c`);
//   const usersData = await users.json();

//   const htmlArray = usersData.results.map((platform) => {
//     return `
//       <div>
//         <h3>${platform.name}</h3>
//         <p>ID: ${platform.id}</p>
//         <p>Slug: ${platform.slug}</p>
//       </div>
//     `;
//   })
//   .join("");

//   console.log(htmlArray);}
// main();

// 4TH - FOURTH , setting the html array to the DOM to make it """"""""".

async function main() {
  const users = await fetch(`https://api.rawg.io/api/platforms?key=b6c5f1ca3a384690bf14de68c3abd23c`);
  const usersData = await users.json();

  const userListEl = document.querySelector('.user-list')

  userListEl.innerHTML = usersData.results.map((platform) => {
    return `
      <div>
        <h3>namE: ${platform.name}</h3>
        <p>ID: ${platform.id}</p>
        <p>Slug: ${platform.slug}</p>
        <p>Image Background: ${platform.image_background}</p>
      </div>
    `;
  })
  .join("");

  console.log(htmlArray);}
main();




