const axios = require('axios');
const cheerio = require('cheerio');
const {program} = require('commander');

program
    .name('web-pick')
    .description('A simple CLI to scrape text from a URL using a CSS selector')
    .version('1.0.0')
    .argument('<url>' ,'The website URL to fetch')
    .argument('<selector>', 'The CSS selector (e.g., "h1", "title", "#id)')
    .action(async (url, selector) => {
        try {
            const {data} = await axios.get(url);
            const $ = cheerio.load(data);

            const result = $(selector).text().trim();

            if (result) {
                console.log('\n--- Result ---');
                console.log(result);
            } else {
                console.log('Match failed: Selector not found on this page.');
            }
        } catch(error) {
            console.error(`Failed to scrape: ${error.response ? error.response.status : error.message}`);
        }
    });

program.parse();

// Grab arguments from the terminal (skipping the first two system paths)
// const url = process.argv[2];
// const selector = process.argv[3];

// // Simple validation
// if (!url || !selector) {
//   console.log('Usage: node index.js <url> <selector>');
//   process.exit(1);
// }

// async function scrapeData() {
//   try {
//     // 1. Fetch the HTML
//     const { data } = await axios.get(url);

//     // 2. Load it into Cheerio
//     const $ = cheerio.load(data);

//     // 3. Extract the text
//     const text = $(selector).text().trim();

//     if (text) {
//       console.log(`\nFound Content:\n--------------\n${text}`);
//     } else {
//       console.log('No element matched that selector.');
//     }
//   } catch (error) {
//     console.error(`Error: Could not fetch the URL. ${error.message}`);
//   }
// }

// scrapeData();
