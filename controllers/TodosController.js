const express = require("express");

const prisma = require("../client/index");

// Create Todos
exports.createTodos = async (req, res) => {
  try {
    const { title, description, status } = req.body;

    if (!title) {
      return res.status(400).json({
        success: false,
        message: "Title is required",
      });
    }

    if (!status) {
      return res.status(400).json({
        success: false,
        message: "Status is required",
      });
    }

    const validStatuses = ["TODO", "IN_PROGRESS", "DONE"];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status. Allowed values are: TODO, IN_PROGRESS, DONE",
      });
    }

    const todos = await prisma.todos.create({
      data: {
        title: req.body.title,
        description: req.body.description,
        status: req.body.status,
      },
    });

    return res.status(201).json({
      success: true,
      message: "Todos created successfully",
      data: todos,
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: err,
    });
  }
};

// Get All Todos
exports.getAllTodos = async (req, res) => {
  try {
    const todos = await prisma.todos.findMany();

    return res.status(200).json({
      success: true,
      message: "Get all todos successfully",
      data: todos,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: err,
    });
  }
};
