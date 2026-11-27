
require("dotenv").config();

const mongoose = require("mongoose");
const Video = require("./models/Video");

const videos = [
  {
    title: "Learn React JS From Scratch",
    channel: "Code Academy",
    views: 125000,
    uploaded: "2 days ago",
    thumbnail:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=640",
    duration: "18:45",
    videoUrl:
      "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    category: "Education",
    description:
      "Learn the fundamentals of React JS and build modern user interfaces with reusable components.",
  },
  {
    title: "JavaScript Projects for Beginners",
    channel: "Dev World",
    views: 89000,
    uploaded: "5 days ago",
    thumbnail:
      "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=640",
    duration: "24:30",
    videoUrl:
      "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    category: "Education",
    description:
      "Build practical JavaScript projects and strengthen your programming fundamentals.",
  },
  {
    title: "How Does the Internet Work?",
    channel: "Tech Explained",
    views: 210000,
    uploaded: "1 week ago",
    thumbnail:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=640",
    duration: "12:15",
    videoUrl:
      "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    category: "Technology",
    description:
      "Understand how the internet works, including servers, clients, networks, and data transfer.",
  },
  {
    title: "Build Your First Website",
    channel: "Web School",
    views: 56000,
    uploaded: "3 days ago",
    thumbnail:
      "https://images.unsplash.com/photo-1547658719-da2b51169166?w=640",
    duration: "32:10",
    videoUrl:
      "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    category: "Education",
    description:
      "Learn the basics of HTML, CSS, and JavaScript by building your first website.",
  },
  {
    title: "Python Programming Basics",
    channel: "Code Academy",
    views: 178000,
    uploaded: "4 days ago",
    thumbnail:
      "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=640",
    duration: "20:40",
    videoUrl:
      "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    category: "Education",
    description:
      "Learn Python fundamentals including variables, conditions, loops, functions, and more.",
  },
  {
    title: "Git and GitHub Complete Guide",
    channel: "Developer Hub",
    views: 94000,
    uploaded: "1 week ago",
    thumbnail:
      "https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=640",
    duration: "15:50",
    videoUrl:
      "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    category: "Technology",
    description:
      "Learn Git and GitHub concepts and understand how developers manage and collaborate on code.",
  },
];

async function seedDatabase() {
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error("MONGODB_URI is missing from the .env file");
    }

    await mongoose.connect(process.env.MONGODB_URI);

    console.log("MongoDB connected for seeding");

    // Update existing seed videos or insert new ones.
    // This avoids deleting unrelated videos from your database.
    const operations = videos.map((video) => ({
      updateOne: {
        filter: { title: video.title },
        update: { $set: video },
        upsert: true,
      },
    }));

    const result = await Video.bulkWrite(operations);

    console.log("Database seeded successfully");
    console.log(`Videos processed: ${videos.length}`);
    console.log(`Inserted: ${result.upsertedCount}`);
    console.log(`Updated: ${result.modifiedCount}`);

  } catch (error) {
    console.error("Database seeding failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
}

seedDatabase();
