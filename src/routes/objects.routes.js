import express from "express";
import ObjectsController from "../controllers/objects.controller.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export default function objectRoutes({ DBService }) {
  const router = express.Router({ mergeParams: true });
  const controller = new ObjectsController({ DBService });

  router.get("/", asyncHandler(controller.list));
  router.post("/", asyncHandler(controller.create));
  router.delete("/:id", asyncHandler(controller.remove));

  return router;
}