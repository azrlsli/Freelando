import { createBrowserRouter } from "react-router-dom";

 const router = createBrowserRouter([
    {
        path: "/",
        element: <h1>Freelando</h1>,
        children: [],
    },
]);

export default router;