
import db from "#db/client";
import { createFolder } from "#db/queries/folders";
import { createFile } from "#db/queries/files";
await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
  // TODO
  await db.query("DELETE FROM files");
  await db.query("DELETE FROM folders");

const folders = [
  {
    name: "Documents",
    files: [
      { name: "resume.pdf", size: 1200 },
      { name: "cover_letter.docx", size: 800 },
      { name: "notes.txt", size: 300 },
      { name: "invoice.pdf", size: 2200 },
      { name: "outline.md", size: 150 },
    ],
  },
  {
    name: "Images",
    files: [
      { name: "photo1.jpg", size: 3400 },
      { name: "photo2.png", size: 4100 },
      { name: "logo.svg", size: 500 },
      { name: "banner.jpg", size: 5200 },
      { name: "thumbnail.png", size: 900 },
    ],
  },
  {
    name: "Music",
    files: [
      { name: "song1.mp3", size: 7000 },
      { name: "song2.mp3", size: 6800 },
      { name: "track.wav", size: 15000 },
      { name: "intro.mp3", size: 1200 },
      { name: "outro.mp3", size: 1400 },
    ],
  },
];

for (const folder of folders) {
    const createdFolder = await createFolder(folder.name);

    for (const file of folder.files) {
      await createFile({
        ...file,
        folder_id: createdFolder.id,
      })};


    }};
