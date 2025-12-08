const express = require("express");

const prisma = require("../client/index");

const getAllUser = async (req, res) => {
  try {
    const user = await prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
      },
      orderBy: {
        id: "asc",
      },
    });

    return res.status(200).send({
      success: true,
      message: "Get all user successfully",
      data: user,
    });
  } catch (error) {
    return res.status(500).send({
      success: false,
      message: "Internal server error",
    });
  }
};

const getProfile = async (req, res) => {
  const userId = req.user && req.user.id;

  if (!userId) {
    return res.status(401).send({
      success: false,
      message: "Unauthorized",
    });
  }

  try {
    // Get profile user by id
    const user = await prisma.user.findUnique({
      where: {
        id: Number(userId),
      },
      select: {
        id: true,
        name: true,
        email: true,
      },
    });

    if (!user) {
      return res
        .status(404)
        .send({ success: false, message: "User not found" });
    }

    return res.status(200).send({
      success: true,
      message: `Get profile id: ${userId} successfully`,
      data: user,
    });
  } catch (error) {
    console.error(error)
    return res.status(500).send({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = { getProfile, getAllUser };
