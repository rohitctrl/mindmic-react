const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const inputDir = path.join(__dirname, '../public/img');
const outputDir = path.join(__dirname, '../public/img');

if (!fs.existsSync(inputDir)) {
    console.error('Input directory does not exist:', inputDir);
    process.exit(1);
}

fs.readdir(inputDir, (err, files) => {
    if (err) {
        console.error('Error reading directory:', err);
        return;
    }

    files.forEach(file => {
        if (path.extname(file).toLowerCase() === '.png') {
            const inputFile = path.join(inputDir, file);
            const outputFile = path.join(outputDir, path.basename(file, '.png') + '.webp');

            sharp(inputFile)
                .webp({ quality: 80 })
                .toFile(outputFile)
                .then(info => {
                    console.log(`Optimized ${file}: ${info.size} bytes`);
                })
                .catch(err => {
                    console.error(`Error optimizing ${file}:`, err);
                });
        }
    });
});
