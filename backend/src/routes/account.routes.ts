import { Router } from "express";
import { requireSession } from "../middleware/requireSession.js";
import { deleteAccount } from "../services/account.service.js";

export const accountRouter = Router();

accountRouter.use(requireSession);

accountRouter.delete("/", async (req, res) => {
  try {
    const result = await deleteAccount(
      req.sessionAuth!.authUserId,
    );

    res.status(200).json({
      success: true,
      googleAccessRevoked: result.googleAccessRevoked,
    });
  } catch (error) {
    if (
      error instanceof Error &&
      error.message === "ACCOUNT_BUSY"
    ) {
      res.status(409).json({
        success: false,
        error: "Account is busy. Please try again later.",
      });
      return;
    }

    console.error(
  "Account deletion failed:",
  error instanceof Error ? error.message : "Unknown error",
);

    res.status(500).json({
      success: false,
      error: "Account deletion could not be completed. Please retry.",
    });
  }
});