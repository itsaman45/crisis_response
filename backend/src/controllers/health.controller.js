export const ping = (req, res) => {
  res.status(200).json({
    status: "Backend is running",
    time: new Date()
  });
};
