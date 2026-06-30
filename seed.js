import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Event from './models/Event.js';
import Registration from './models/Registration.js';
import connectDB from './config/db.js';

dotenv.config();
connectDB();

const seedEvents = [
  {
    title: 'CodeQuest Hackathon 2026',
    description: 'A 24-hour coding challenge for students to build innovative solutions to real-world problems. Tracks include AI/ML, FinTech, and Web3.',
    category: 'Technical',
    date: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000), // 15 days from now
    time: '09:00 AM',
    venue: 'Main Auditorium & Seminar Hall A',
    organiser: 'Computer Science Department',
    totalSeats: 120,
    registeredCount: 0,
    deadline: new Date(Date.now() + 12 * 24 * 60 * 60 * 1000), // 12 days from now
  },
  {
    title: 'Rhythm & Vibes Dance Fest',
    description: 'The annual inter-college solo and group dance showcase. Express your passion on stage and win exciting cash prizes.',
    category: 'Cultural',
    date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
    time: '05:00 PM',
    venue: 'Open Air Theater, Campus Center',
    organiser: 'Vibes Cultural Club',
    totalSeats: 250,
    registeredCount: 0,
    deadline: new Date(Date.now() + 25 * 24 * 60 * 60 * 1000), // 25 days from now
  },
  {
    title: 'Robotics Combat Challenge',
    description: 'Build, program, and fight! Watch custom student-built robo-warriors battle in the cage. Strict regulations apply.',
    category: 'Technical',
    date: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000), // 20 days from now
    time: '10:00 AM',
    venue: 'Indoor Sports Arena',
    organiser: 'Robotics & Automation Society',
    totalSeats: 80,
    registeredCount: 0,
    deadline: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000), // 15 days from now
  },
  {
    title: 'Next-Gen Web Dev with React',
    description: 'A comprehensive 4-hour hands-on workshop covering Vite, React hooks, state management, and deploying to Netlify/Vercel.',
    category: 'Workshop',
    date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
    time: '02:00 PM',
    venue: 'Lab 5, Mechanical Block',
    organiser: 'Web Developers Guild',
    totalSeats: 50,
    registeredCount: 0,
    deadline: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000), // 4 days from now
  },
  {
    title: 'Inter-Department Cricket Tournament',
    description: 'Eight departments, one cup. Come and support your department as they battle it out in the T20 group league stages.',
    category: 'Sports',
    date: new Date(Date.now() + 8 * 24 * 60 * 60 * 1000), // 8 days from now
    time: '08:00 AM',
    venue: 'Sports Ground B',
    organiser: 'Sports Committee',
    totalSeats: 60,
    registeredCount: 0,
    deadline: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000), // 6 days from now
  },
];

const importData = async () => {
  try {
    // Clear existing data
    await Registration.deleteMany();
    await Event.deleteMany();

    // Insert new events
    await Event.insertMany(seedEvents);

    console.log('Database seeded with sample events successfully!');
    process.exit(0);
  } catch (error) {
    console.error(`Error with data seeding: ${error.message}`);
    process.exit(1);
  }
};

importData();
