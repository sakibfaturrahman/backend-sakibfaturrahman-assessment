const permit =
  (...allowedRoles) =>
  (req, res, next) => {
    const role = req.user && req.user.role;
    if (!role) return res.status(403).json({ message: "Forbidden" });
    if (allowedRoles.includes(role)) return next();
    return res.status(403).json({ message: "Forbidden" });
  };

module.exports = { permit };
