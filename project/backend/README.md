# Backend - Item Manager Lab Test

## Setup
1. Open a terminal inside the backend folder.
2. Run:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env`mongodb://newansa:newansa@ac-vqmrlso-shard-00-00.ni9nked.mongodb.net:27017,ac-vqmrlso-shard-00-01.ni9nked.mongodb.net:27017,ac-vqmrlso-shard-00-02.ni9nked.mongodb.net:27017/?ssl=true&replicaSet=atlas-14oahn-shard-0&authSource=admin&appName=Cluster0
4. Update `MONGO_URI` if needed.
5. Start the server:
   ```bash
   npm run dev
   ```

## API Endpoints
- `GET /api/items`
- `GET /api/items/:id`
- `POST /api/items`
- `PUT /api/items/:id`
- `DELETE /api/items/:id`
