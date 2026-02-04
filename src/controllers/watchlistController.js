import { prisma } from "../config/db.js";

const addToWatchlist = async (req, res) => {
  // id, status, rating, notes
  const { movieId, status, rating, notes } = req.body;
  // we can get the userId with JWT token.
  const movie = await prisma.movie.findUnique({ where: { id: movieId } });
  if (!movie) {
    return res.status(404).json({ error: "Movie not found" });
  }

  const existingWatchlistItem = await prisma.watchlistItem.findUnique({
    where: {
      userId_movieId: {
        userId: req.user.id,
        movieId: movieId,
      },
    },
  });
  if (existingWatchlistItem) {
    return res.status(400).json({ error: "Movie already in watchlist" });
  }
  const watchlistItem = await prisma.watchlistItem.create({
    data: {
      userId: req.user.id,
      movieId,
      status: status || "PLANNED",
      rating,
      notes,
    },
  });
  res.status(201).json({
    status: "success",
    data: { watchlistItem },
  });
};

export { addToWatchlist };
