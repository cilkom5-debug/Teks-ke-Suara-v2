import fs from 'fs';

try {
  // 1. Rename 'Src' folder to 'src' if it is capitalized
  if (fs.existsSync('Src') && !fs.existsSync('src')) {
    console.log("Renaming directory 'Src' to 'src'...");
    fs.renameSync('Src', 'src');
  } else if (fs.existsSync('Src') && fs.existsSync('src')) {
    // If both exist (rare), rename files from Src into src or merge
    console.log("Both 'Src' and 'src' folders found. Merging...");
    const files = fs.readdirSync('Src');
    for (const file of files) {
      fs.renameSync(`Src/${file}`, `src/${file}`);
    }
    fs.rmdirSync('Src');
  }

  // 2. Ensure 'src/main.tsx' exists and is lowercase
  if (fs.existsSync('src/Main.tsx')) {
    console.log("Renaming 'src/Main.tsx' to 'src/main.tsx'...");
    fs.renameSync('src/Main.tsx', 'src/main.tsx');
  }

  // 3. Ensure 'src/index.css' exists and is lowercase
  if (fs.existsSync('src/Index.css')) {
    console.log("Renaming 'src/Index.css' to 'src/index.css'...");
    fs.renameSync('src/Index.css', 'src/index.css');
  }

  console.log("File casing fix completed successfully.");
} catch (error) {
  console.error("Error fixing casing:", error);
}
