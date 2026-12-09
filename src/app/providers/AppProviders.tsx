import { RouterProvider } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { router } from "../router";

export const AppProviders = () => (
  <MotionConfig reducedMotion="user">
    <RouterProvider router={router} />
  </MotionConfig>
);
