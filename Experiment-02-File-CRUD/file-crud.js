
const fs = require('fs').promises;

async function performFileCRUD() {
    const fileName = 'notes.txt';

    try {
        // 1. Create file and write initial content
        await fs.writeFile(fileName, 'FSD Workshop-I');
        console.log('File created.');

        // 2. Read original content
        const originalContent = await fs.readFile(fileName, 'utf8');
        console.log('Original content:');
        console.log(originalContent);

        // 3. Append new content
        await fs.appendFile(
            fileName,
            '\nLearning Node.js file system module.'
        );

        // 4. Read updated content
        const updatedContent = await fs.readFile(fileName, 'utf8');
        console.log('\nUpdated content:');
        console.log(updatedContent);

        // 5. Delete the file
        await fs.unlink(fileName);
        console.log('\nFile deleted.');

        console.log(
            '\nVerification: notes.txt is no longer present after the program completes.'
        );

    } catch (error) {
        console.log('File operation error:', error.message);
    }
}

performFileCRUD();
