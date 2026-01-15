import * as SQLite from "expo-sqlite";

// Ouvrir la base de données
export const db = SQLite.openDatabaseSync("tmdb_app.db");

// Créer les tables si elles n'existent pas
export const initDatabase = () => {
  try {
    db.execSync(`
      CREATE TABLE IF NOT EXISTS favorites (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        media_id INTEGER NOT NULL,
        title TEXT NOT NULL,
        poster TEXT,
        media_type TEXT NOT NULL
      );
    `);
    
    db.execSync(`
      CREATE TABLE IF NOT EXISTS watchlist (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        media_id INTEGER NOT NULL,
        title TEXT NOT NULL,
        poster TEXT,
        media_type TEXT NOT NULL
      );
    `);
    
    console.log("Database initialized successfully");
  } catch (error) {
    console.error("Error initializing database:", error);
  }
};

// Initialiser la base de données au démarrage
initDatabase();