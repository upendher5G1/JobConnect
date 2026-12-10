export const getMyProfile = async (req, res) => {
  res.status(200).json({
    success: true,
    message: "Profile retrieved successfully",
    user: req.user
  });
};
