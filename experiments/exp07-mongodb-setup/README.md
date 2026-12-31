# Experiment 7: MongoDB Setup (`studentDB.students`)

## Option A: Local MongoDB
1. Install **MongoDB Community Server** and **MongoDB Shell (`mongosh`)** from mongodb.com.
2. Start the MongoDB service (`mongod`).
3. Run the shell commands in `mongosh_commands.js` or run the Node.js script:
   ```bash
   npm install
   npm start
   ```

## Option B: MongoDB Atlas
1. Create a free M0 cluster on MongoDB Atlas and copy your SRV connection string.
2. Set `MONGODB_URI` before running:
   ```bash
   MONGODB_URI="mongodb+srv://<user>:<password>@<cluster>.mongodb.net/" npm start
   ```
