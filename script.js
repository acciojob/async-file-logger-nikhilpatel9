//your JS code here. If required.
const fileNames = [
  "file1.txt",
  "file2.txt",
  "file3.txt",
  "file4.txt",
  "file5.txt",
];

// do not change the code above
// add your code here


async function readAndLogFiles(paths) {
  try {
    // Read all 5 files from the local file system concurrently
    const contents = await Promise.all(
      paths.map(path => fs.readFile(path, 'utf8'))
    );

    // Log each file's content to the console
    contents.forEach((content, index) => {
      console.log(`--- Content of ${paths[index]} ---`);
      console.log(content);
    });
  } catch (error) {
    console.error('Error reading files:', error);
  }
}

readAndLogFiles(filePaths);

